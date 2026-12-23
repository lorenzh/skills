import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";

function validate(result) {
  const { client, answer, model, loaded = null, commands = null } = result;
  if (typeof client !== "string" || !/^[a-z0-9._-]+$/i.test(client)) throw Error("Invalid adapter client");
  if (typeof answer !== "string" || !answer.trim() || result.error)
    throw Error("Incomplete adapter response");
  if (model != null && typeof model !== "string") throw Error("Invalid adapter model");
  if (loaded !== null && typeof loaded !== "boolean") throw Error("Invalid activation evidence");
  if (commands !== null && !(Array.isArray(commands) && commands.every((c) => typeof c === "string")))
    throw Error("Invalid command evidence");

  // Allowlist observations. A client cannot supply verdicts, diffs or labels.
  const row = { client, answer, model, loaded, commands };
  for (const key of ["fresh", "cached", "output", "cost"]) {
    const n = result[key];
    if (n == null) continue;
    if (n < 0 || !(key === "cost" ? Number.isFinite(n) : Number.isSafeInteger(n)))
      throw Error("Invalid adapter metric: " + key);
    row[key] = n;
  }
  return row;
}

export function externalAdapter(file, skillDir = ".agents/skills") {
  const executable = fs.realpathSync(file);
  if (!fs.statSync(executable).isFile()) throw Error("Expected an adapter executable");
  fs.accessSync(executable, fs.constants.X_OK);
  const parts = skillDir.split("/");
  if (parts.some((p) => !/^[a-z0-9_.-]+$/i.test(p) || [".", "..", ".git"].includes(p.toLowerCase())))
    throw Error("Use a workspace-relative skills directory");
  const digest = () => createHash("sha256").update(fs.readFileSync(executable)).digest("hex");
  const hash = digest();
  return {
    client: "external",
    defaultModel: null,
    skillDir,
    hash,
    execute({ cwd, prompt, model, write, name, source, discovery }) {
      if (digest() !== hash) throw Error("Adapter changed during run");
      const skill = source ? skillDir + "/" + name + "/SKILL.md" : null;
      const request = { version: 1, prompt, model, write: !!write, discovery, skill };
      const response = spawnSync(executable, [], {
        cwd,
        encoding: "utf8",
        input: JSON.stringify(request) + "\n",
        timeout: 300000,
        killSignal: "SIGKILL",
        maxBuffer: 16 * 1024 * 1024,
      });
      if (response.error || response.status !== 0)
        throw Error("Adapter failed: " + (response.error?.code ?? response.signal ?? response.status));
      let data;
      try {
        data = JSON.parse(response.stdout);
      } catch {
        throw Error("Expected one JSON object from the adapter");
      }
      if (!data || typeof data !== "object") throw Error("Missing adapter response");
      return validate(data);
    },
  };
}
