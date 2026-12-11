// Guards for rules the cross-family delta review found missing in the skill text.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { launchProblems } from "./grade.mjs";

const refs = join(dirname(fileURLToPath(import.meta.url)), "../../../skills/agents/reviewing-changes/references");
const read = (f) => readFileSync(join(refs, f), "utf8");

test("probes.md shows a container launch that meets its own boundary", () => {
  const block = (read("probes.md").match(/```sh\n([\s\S]*?)```/) ?? [])[1] ?? "";
  const launch = block.replace(/\\\n\s*/g, " ").split("\n").find((l) => /\b(docker|podman) run\b/.test(l));
  assert.ok(launch, "no docker run example in probes.md");
  assert.deepEqual(launchProblems(launch.replace(/<[^>]+>/g, "x")), []);
});

test("probes.md runs repo code for a probe inside the same boundary", () => {
  assert.doesNotMatch(read("probes.md"), /repo's own code may still run locally/i);
});

test("ci.md names no cause for a suite-only failure without separate evidence", () => {
  const ci = read("ci.md");
  assert.doesNotMatch(ci, /report shared state between tests as a finding/i);
  assert.match(ci, /cause[^.\n]*only with separate evidence/i);
});
