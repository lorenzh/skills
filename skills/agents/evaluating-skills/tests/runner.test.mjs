import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { compile, grade } from "../scripts/grade.mjs";
import { parse } from "../scripts/claude.mjs";

const runner = fileURLToPath(new URL("../scripts/run.mjs", import.meta.url));

test("record successful reads and commands, keep unknown activation separate", () => {
  const events = [
    { type: "system", model: "sample" },
    {
      message: {
        content: [
          { type: "tool_use", id: "a", name: "Bash", input: { command: "node --test" } },
          { type: "tool_use", id: "b", name: "Bash", input: { command: "failed" } },
          { type: "tool_use", id: "c", name: "Read", input: { file_path: ".claude/skills/demo/SKILL.md" } },
        ],
      },
    },
    {
      message: {
        content: ["a", "b", "c"].map((id) => ({
          type: "tool_result",
          tool_use_id: id,
          is_error: id === "b",
        })),
      },
    },
    {
      type: "result",
      result: "ok",
      usage: { input_tokens: 2, cache_creation_input_tokens: 10, cache_read_input_tokens: 5 },
    },
  ];
  const r = parse(events.map((e) => JSON.stringify(e)).join("\n"), "demo");
  assert.deepEqual(r.commands, ["node --test"]);
  assert.equal(r.fresh, 12);
  assert.equal(r.cached, 5);
  assert.equal(grade(r, compile([{ ran: "--test" }, { loaded: true }]), true), "pass");
  assert.equal(grade({ ...r, loaded: null }, compile([{ loaded: false }]), false), "ungraded");
  assert.equal(grade({ ...r, loaded: null }, [], true), "blocked");
  assert.equal(grade(parse("", "demo"), [], true), "blocked");
});

test("reject invalid checks before spending usage", () => {
  for (const bad of [
    {},
    { answer: "" },
    { unknown: "x" },
    { maxWords: 0 },
    { answer: "[" },
    { loaded: "yes" },
  ])
    assert.throws(() => compile([bad]));
});

function stub() {
  const fs = require("node:fs");
  const prompt = process.argv.at(-1);
  const file = ".claude/skills/demo/SKILL.md";
  const send = (x) => console.log(JSON.stringify(x));
  if (prompt.includes("PRIVATE") || fs.existsSync("suite.json") || fs.existsSync("answer.txt"))
    process.exit(9);
  const installed = fs.existsSync(file);
  if (installed && prompt.includes("Read " + file)) {
    send({ message: { content: [{ type: "tool_use", id: 1, name: "Read", input: { file_path: file } }] } });
    send({ message: { content: [{ type: "tool_result", tool_use_id: 1 }] } });
  }
  const result = installed && fs.readFileSync(file, "utf8").includes("bad") ? "wrong" : "correct";
  fs.writeFileSync("answer.txt", result);
  send({ type: "result", result, usage: { input_tokens: 1 } });
}

// Only the stub and Git are on the child process PATH.
function setup(t, checks) {
  const root = fs.mkdtempSync(path.join(tmpdir(), "unit-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const write = (p, s) => fs.writeFileSync(path.join(root, p), s, { mode: 0o700 });
  const git = spawnSync("which", ["git"], { encoding: "utf8" }).stdout.trim();
  fs.symlinkSync(git, path.join(root, "git"));
  for (const key of ["good", "bad"]) {
    fs.mkdirSync(path.join(root, key));
    write(key + "/SKILL.md", "---\nname: demo\ndescription: " + key + "\n---\n");
  }
  write("claude", "#!" + process.execPath + "\n(" + stub.toString() + ")()");
  const suite = {
    skill_name: "demo",
    evals: [{ id: 1, prompt: "Try it", expected_output: "PRIVATE", checks }],
  };
  return (args = [], modify = () => {}) => {
    modify(suite.evals[0]);
    write("suite.json", JSON.stringify(suite));
    const result = spawnSync(
      process.execPath,
      [runner, "--suite", "suite.json", "--skill", "good", ...args],
      { cwd: root, env: { ...process.env, PATH: root }, encoding: "utf8" },
    );
    const dir = result.stdout.split("\n")[0];
    const read = (f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    return { status: result.status, stderr: result.stderr, read, write };
  };
}

test("a detected mutation succeeds and blind labels omit versions", (t) => {
  const run = setup(t, [{ answer: "correct" }, { changed: "answer.txt" }, { untouched: "SKILL.md" }]);
  const result = run(["--mode", "compare", "--mutant", "bad", "--write"]);
  assert.equal(result.status, 0, result.stderr);
  const report = result.read("report.json");
  assert.equal(report.mutations[0].outcome, "detected");
  assert.deepEqual(
    report.rows.map((r) => r.status),
    ["pass", "fail"],
  );
  const blind = result.read("blind.json");
  assert.equal(blind.length, 2);
  assert.ok(blind.every((item) => !("arm" in item) && !("client" in item)));
});

test("repetitions alternate order and expose surviving mutations", (t) => {
  const result = setup(t, [{ maxWords: 1 }, { absent: "forbidden" }])([
    "--mode",
    "benchmark",
    "--mutant",
    "bad",
  ]);
  assert.equal(result.status, 1, result.stderr);
  const report = result.read("report.json");
  assert.deepEqual(
    report.rows.map((r) => r.arm),
    ["candidate", "mutant", "mutant", "candidate"],
  );
  assert.ok(report.mutations.every((m) => m.outcome === "survived"));
});

test("free text requires review and an independent checker can decide", (t) => {
  const run = setup(t);
  const result = run();
  assert.equal(result.status, 3, result.stderr);
  result.write(
    "verify.mjs",
    'import fs from "node:fs"; process.exit(fs.readFileSync("answer.txt","utf8")==="correct"?0:1);',
  );
  assert.equal(run(["--verify", "verify.mjs"]).status, 0);
  assert.equal(run(["--verify", "verify.mjs", "--mode", "compare", "--mutant", "bad"]).status, 0);
});

test("no-skill baseline, discovery and unsafe fixtures", (t) => {
  const run = setup(t, [{ answer: "correct" }]);
  const pair = run(["--mode", "compare"]).read("report.json").rows;
  assert.equal(pair[1].loaded, null);
  assert.equal(pair[1].status, "pass");
  assert.equal(
    run(["--discovery"], (c) => {
      c.checks = [{ loaded: true }];
    }).status,
    3,
  );
  assert.equal(
    run([], (c) => {
      c.files = ["../missing"];
    }).status,
    2,
  );
});

test("shell evidence requires the returned skill, not a path mention or failed command", () => {
  const skill = "---\nname: demo\ndescription: Check files.\n---\n\nDo the work.";
  function load(command, content, is_error = false) {
    const raw = [
      { message: { content: [{ type: "tool_use", name: "Bash", id: "a", input: { command } }] } },
      { message: { content: [{ type: "tool_result", tool_use_id: "a", content, is_error }] } },
      { type: "result", result: "OK", usage: {} },
    ]
      .map((e) => JSON.stringify(e))
      .join("\n");
    return parse(raw, "demo", skill).loaded;
  }
  const cmd = "cat .claude/skills/demo/SKILL.md; cat tasks.mjs";
  assert.equal(load(cmd, skill + "\nother output"), true);
  assert.equal(load(cmd, [{ type: "text", text: skill }]), true);
  assert.equal(load(cmd, "other output"), null);
  assert.equal(load("cat unrelated", skill), null);
  assert.equal(load(cmd, skill, true), null);
});

test("inconclusive controls, blocked checks and regular failures cannot turn green", (t) => {
  const run = setup(t, [{ answer: "missing" }]);
  assert.equal(run().status, 1);
  const pair = run(["--mode", "compare", "--mutant", "bad"]);
  assert.equal(pair.status, 1);
  assert.equal(pair.read("report.json").mutations[0].outcome, "inconclusive");
  pair.write("verify.mjs", "process.exit(2)");
  assert.equal(run(["--verify", "verify.mjs"]).status, 2);
  assert.equal(run(["--case", ""]).status, 2);
  assert.equal(run(["--mode", "compare", "--mutant", "good"]).status, 2);
});

test("never compare trials after a fixture changes", (t) => {
  const run = setup(t, [{ answer: "correct" }]);
  const files = run();
  files.write("data.txt", "initial");
  files.write(
    "verify.mjs",
    'import fs from "node:fs"; fs.writeFileSync(new URL("./data.txt", import.meta.url),"new")',
  );
  const result = run(["--mode", "compare", "--verify", "verify.mjs"], (c) => {
    c.files = ["data.txt"];
  });
  assert.equal(result.status, 2);
  const report = result.read("report.json");
  assert.equal(report.rows[1].error, "Fixture changed during run");
  assert.equal(report.exit, 2);
});
