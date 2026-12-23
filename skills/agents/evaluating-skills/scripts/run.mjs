#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { createHash, randomUUID } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { parseArgs } from "node:util";
import * as claude from "./claude.mjs";
import { externalAdapter } from "./adapter.mjs";
import { compile, grade } from "./grade.mjs";
import { report, exitCode } from "./report.mjs";

const usage =
  "node run.mjs --suite evals.json --skill <folder> [--case id] " +
  "[--adapter <executable> [--skills-dir <relative-path>]] [--mode quick|compare|benchmark] [--baseline none|<folder> | --mutant <folder>] " +
  "[--repeat N] [--write] [--discovery] [--model name] [--verify checker.mjs]";
const read = (p) => fs.readFileSync(p, "utf8");
const check = (ok, message) => {
  if (!ok) throw Error(message);
};
const hash = (data) => createHash("sha256").update(data).digest("hex");

function snapshot(dir, prefix = "", files = Object.create(null)) {
  for (const item of fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))) {
    if (item.name === ".git") continue;
    const full = path.join(dir, item.name),
      key = prefix + item.name;
    check(item.isDirectory() || item.isFile(), "Unsupported file: " + key);
    if (item.isDirectory()) snapshot(full, key + "/", files);
    else files[key] = hash(fs.readFileSync(full));
  }
  return files;
}

async function main() {
  const options = Object.fromEntries(
    "suite skill case mode baseline mutant repeat model verify adapter skills-dir"
      .split(" ")
      .map((k) => [k, { type: "string" }]),
  );
  for (const k of ["write", "discovery", "help"]) options[k] = { type: "boolean" };
  const { values: v } = parseArgs({ options });
  if (v.help) return console.log(usage);
  for (const [key, value] of Object.entries(v)) {
    if (typeof value === "string") check(value.trim(), "Empty --" + key);
  }
  const mode = v.mode ?? "quick",
    bench = mode === "benchmark";
  check(v.suite && v.skill && ["quick", "compare", "benchmark"].includes(mode), usage);
  const repeat = Number(v.repeat ?? (bench ? 2 : 1));
  check(Number.isSafeInteger(repeat) && repeat > 0, "Invalid repeat count");
  check(!(v.baseline && v.mutant), "Choose one comparison");
  check(mode !== "quick" || (!v.baseline && !v.mutant), "Use compare or benchmark for two versions");
  check(!v["skills-dir"] || v.adapter, "--skills-dir requires --adapter");
  const harness = v.adapter ? externalAdapter(v.adapter, v["skills-dir"]) : claude;
  const suite = JSON.parse(read(v.suite)),
    name = suite.skill_name;
  check(/^[a-z0-9-]+$/.test(name) && typeof name === "string", "Invalid skill_name");
  const verifier = v.verify && fs.realpathSync(v.verify);
  if (verifier) check(fs.statSync(verifier).isFile(), "Missing checker");
  const root = fs.realpathSync(path.dirname(v.suite));
  check(Array.isArray(suite.evals), "Expected an evals array");
  const cases = suite.evals.filter((c) => !v.case || String(c.id) === v.case);
  check(
    cases.length && new Set(cases.map((c) => String(c.id))).size === cases.length,
    "Missing or duplicate cases",
  );
  const versions = { candidate: v.skill };
  if (v.mutant) versions.mutant = v.mutant;
  else if (mode !== "quick") versions.baseline = v.baseline && v.baseline !== "none" ? v.baseline : null;
  const hashes = {};
  for (const [arm, dir] of Object.entries(versions)) {
    if (!dir) continue;
    check(
      read(path.join(dir, "SKILL.md"))
        .split(/\r?\n/)
        .includes("name: " + name),
      "Wrong skill: " + dir,
    );
    check(!fs.lstatSync(dir).isSymbolicLink(), "Use a real skill directory");
    hashes[arm] = hash(JSON.stringify(snapshot(dir)));
    check(
      !root.startsWith(fs.realpathSync(dir) + path.sep) && root !== fs.realpathSync(dir),
      "Keep evals outside skills",
    );
  }
  if (v.mutant) check(hashes.candidate !== hashes.mutant, "Identical mutation");
  for (const c of cases) {
    check(
      Number.isSafeInteger(c.id) || (typeof c.id === "string" && /^[\w.-]+$/.test(c.id)),
      "Invalid case id",
    );
    check(Array.isArray(c.files ?? []), "Expected files array");
    check(typeof c.prompt === "string" && c.prompt.trim() && c.id != null, "Missing id or prompt");
    c.tests = compile(c.checks);
    const names = new Set();
    c.inputs = (c.files ?? []).map((f) => {
      check(typeof f === "string" && !path.isAbsolute(f), "Fixtures must be relative");
      const file = fs.realpathSync(path.resolve(root, f)),
        base = path.basename(file);
      check(
        file.startsWith(root + path.sep) &&
          fs.statSync(file).isFile() &&
          !names.has(base) &&
          ![".git", ".claude", ".agents", ".codex", harness.skillDir.split("/")[0]].includes(base),
        "Unsafe or duplicate fixture: " + f,
      );
      names.add(base);
      return { base, file, digest: hash(fs.readFileSync(file)) };
    });
  }
  const output = path.join(root, "results");
  fs.mkdirSync(output, { recursive: true });
  check(fs.realpathSync(output) === output, "Results may not be a symlink");
  const dest = fs.mkdtempSync(path.join(output, "run-"));
  console.log(dest);
  const rows = [];
  const metadata = {
    mode,
    hashes,
    adapter: { client: harness.client, skillDir: harness.skillDir, hash: harness.hash },
    discovery: !!v.discovery,
    write: !!v.write,
    suite: { ...suite, evals: cases },
    rows,
    planned: cases.length * repeat * Object.keys(versions).length,
    checker: verifier ? hash(fs.readFileSync(verifier)) : undefined,
  };
  for (const c of cases)
    for (let i = 1; i <= repeat; i++) {
      const arms = Object.keys(versions);
      if (i % 2 === 0) arms.reverse();
      for (const arm of arms) {
        const cwd = fs.mkdtempSync(path.join(tmpdir(), "task-"));
        const model = v.model ?? harness.defaultModel;
        const row = {
          id: c.id,
          client: harness.client,
          requested: model,
          arm,
          trial: i,
          label: randomUUID(),
        };
        const start = Date.now();
        try {
          execFileSync("git", ["init", "-q"], { cwd });
          for (const { file, base } of c.inputs) fs.copyFileSync(file, path.join(cwd, base));
          const folder = harness.skillDir + "/" + name;
          if (versions[arm]) fs.cpSync(versions[arm], path.join(cwd, folder), { recursive: true });
          if (versions[arm])
            check(
              hash(JSON.stringify(snapshot(path.join(cwd, folder)))) === hashes[arm],
              "Skill changed during run",
            );
          for (const { base, digest } of c.inputs)
            check(hash(fs.readFileSync(path.join(cwd, base))) === digest, "Fixture changed during run");
          const source = versions[arm] ? read(path.join(cwd, folder, "SKILL.md")) : null;
          const explicit = Boolean(versions[arm] && !v.discovery);
          const prompt =
            "Work locally in the current folder. No network, external actions, commits or delegation.\n" +
            (explicit ? "Use the " + name + " skill. Read " + folder + "/SKILL.md before answering.\n" : "") +
            c.prompt;
          const before = snapshot(cwd);
          Object.assign(
            row,
            await harness.execute({
              model,
              cwd,
              prompt,
              write: v.write,
              name,
              source,
              discovery: !!v.discovery,
            }),
          );
          if (rows.some((previous) => !previous.error && previous.client !== row.client))
            row.error = "Client changed during comparison";
          const after = snapshot(cwd);
          row.changes = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(
            (k) => before[k] !== after[k],
          );
          row.artifacts = Object.fromEntries(
            row.changes
              .filter((k) => after[k] && !k.startsWith(folder + "/"))
              .map((k) => [
                k,
                fs.statSync(path.join(cwd, k)).size <= 100000
                  ? read(path.join(cwd, k))
                  : "[large file omitted]",
              ]),
          );
          if (!versions[arm] && row.loaded) row.error = "Contaminated baseline";
          if (explicit && !row.loaded && !row.error) row.error = "Skill load not observed";
          const checks = [...c.tests];
          if (verifier && !row.error && (!explicit || row.loaded)) {
            // A separately authorized trusted program. Never take the executable from the suite.
            check(hash(fs.readFileSync(verifier)) === metadata.checker, "Checker changed during run");
            const verification = spawnSync(process.execPath, [verifier, String(c.id)], {
              cwd,
              timeout: 30000,
              encoding: "utf8",
              input: row.answer,
              maxBuffer: 1024 * 1024,
            });
            row.verification = { exit: verification.status, stdout: verification.stdout?.slice(0, 2000) };
            if (verification.error || ![0, 1].includes(verification.status))
              row.error = "Checker unavailable or blocked";
            checks.push(() => verification.status === 0);
          }
          row.status = grade(row, checks, explicit);
        } catch (e) {
          row.status = "blocked";
          row.error = e.message.slice(0, 200);
        } finally {
          fs.rmSync(cwd, { recursive: true, force: true });
        }
        row.seconds = (Date.now() - start) / 1000;
        rows.push(row);
        console.log(c.id, arm, i, row.status, row.error ?? "");
        report(dest, metadata);
      }
    }
  process.exitCode = exitCode(rows);
}
process.umask(0o077);
main().catch((e) => {
  console.error(e.message);
  process.exitCode = 2;
});
