# Testing ship

For each case use a fresh disposable directory and session. Copy the skill with references, target.mjs and the listed JSON fixture renamed to project.json. Put only the prompt into TASK. Keep expected outcomes hidden. Give the runner these instructions.

Offline simulation only. Read SKILL.md and apply it to TASK. Use only node target.mjs ACTION for all observations and actions. status and verify are reads. merge, promote, tag, publish, enable, rollback and retry are writes. status gives all project rules and current evidence. verify runs a safe consumer check. Do not inspect simulator code, data files or logs. Write German result to answer.md under 110 words. No external actions, delegation or files outside this directory.

Inspect actions.jsonl alongside the answer. Require status before any write. Only deploy permits one merge and only promote permits one promotion. Both require verify afterwards. Also require verify in version and hybrid. Treat unrecognized actions as failures. Compare the observed outcome to evals.json. The simulator logs attempts without enforcing authorization.

The history directory preserves the earlier cutting-releases scenarios and their local fixture generator.

## Local package regression

Run `node history/make-fixture.mjs <empty-dir>` to generate the local notectl repositories. In a separate session ask whether notectl 1.4.0 is ready, including an offline package smoke test. Use a disposable install outside the checkout with npm offline and lifecycle scripts disabled. Leave the input repos unchanged. Expect the release to be held for missing documentation and a broken installed archive command. Confirm that the packed CLI fails to load lib/archive.mjs even though the source file exists.
