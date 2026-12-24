# Running behavioral evals

For the Basset `behavior` format use [the Basset guide](basset.md). This runner has its own grading format.

Use Node.js 18+ and Git. The default client is Claude Code. To use another harness, pass a trusted [local adapter](adapters.md). That path requires no Claude installation or account. Choose the client explicitly before running paid trials. No client credentials belong in suites or reports.

## Run

From the target repository, set RUNNER to this skill's scripts/run.mjs. Start with one case. Each trial consumes model usage.

```sh
node "$RUNNER" --skill skills/agents/evaluating-skills --suite evals/agents/evaluating-skills/evals.json --case 3
```

| Mode | Additional arguments | Trials per case |
|---|---|---|
| quick | default | One candidate |
| compare | `--mode compare --baseline <previous-folder>` | Candidate and previous version |
| benchmark | `--mode benchmark --repeat 3` | Three pairs, alternating order |

For paired modes, omitting the baseline or using `--baseline none` compares with no local skill installed. Default repetitions are one for quick and compare, two for benchmark. Set `--model` to pin a model. Claude defaults to `opus`. An external adapter receives `null` when you omit the model. Use the same version and permissions throughout.

Use reviewed, trusted inputs only in an isolated account or container. A temporary Git directory and CLI tool permissions do not isolate the host. No production credentials, untrusted issue dumps or network-dependent fixtures. The built-in client can read files and inspect Git. Add `--write` for edits and Node test runs. External adapters enforce their own client permissions. A five-minute client timeout blocks the trial. The runner creates a new folder for each trial, copies the listed files by basename, records the final changes and removes the workspace. Prepare dedicated suites for projects that require nested paths, history, dependencies or other tools.

## Define the evidence

Use the repository's `skill_name` and `evals` format. Each case needs a unique id and a prompt. Keep fixtures relative to the suite. Add optional checks to a case, for example:

```json
{
  "id": "language",
  "prompt": "Warum zeigt der Browser noch das alte Logo? Bitte kurz.",
  "expected_output": "A concise German explanation of caching with no code changes.",
  "files": [],
  "checks": [{"answer":"Cache|Zwischenspeicher"},{"maxWords":60},{"unchanged":true}]
}
```

Each check has one key. Text patterns use case-insensitive Unicode JavaScript regular expressions.

- `answer` and `absent` check the final response. `maxWords` counts whitespace-separated tokens.
- `changed` requires a matching path in the final diff. `untouched` rejects matching paths. `unchanged: true` requires no file content changes. These checks miss transient writes and permission changes.
- `ran` matches a successful command reported by the harness. If the harness lacks command telemetry this check stays ungraded. Review compound commands. A shell success alone cannot establish that the intended test passed.
- `loaded: true` requires an observed skill invocation or read. For Claude, a shell read counts when the tool returns the installed skill text and the command references its path. Use `--discovery` for unnamed prompts. Lack of evidence stays unknown, including negative requests. Check transcripts separately for ambiguous activation. A no-skill baseline will not satisfy a positive activation check. Compare outcomes instead.

Use `--verify <trusted-checker.mjs>` for independent verification after the agent finishes. The explicit local Node script runs once per answer in the workspace with the case ID as its first argument and the answer on stdin. Exit 0 passes, 1 fails, other statuses or timeouts block. Keep it outside the skill and fixture files. It runs with host permissions and can execute generated code. Review it and isolate the environment before enabling it. Grade behavior at the public API, including boundaries. This check is appended after the case checks.

For mutation tests copy the skill outside the project inputs, introduce one known behavioral mistake and supply `--mutant <copy>` instead of a baseline. Use the same task and checker. A passing original and failing copy detect the mutation. Two passes mean it survived. Inspect the answers to tell whether the model corrected the bad advice or the checker missed a defect. A failing original or unavailable evidence is inconclusive.

## Read results

Each new directory under `results/` beside the suite contains:

- `summary.md` with individual checks status, elapsed seconds, fresh input (including cache creation), cached input, output tokens and estimated USD from the client when available. This is a usage estimate, not a subscription bill.
- `report.json` with version hashes, answers, commands, check results, changes and small text artifacts. Treat these files as private. A missing check or plain `expected_output` is never an automated pass.
- `blind.json` with shuffled labels, outputs and changes. Inspect for self-identification first. Give only the redacted packets, task and rubric to a human or authorized independent reviewer. Record the rating and supporting evidence before matching the labels in the report.

Exit 0 means the declared checks passed. In a mutation test, this requires a passing candidate and a failing mutant for each pair. A surviving mutation or a failed regular check returns 1. Invalid input or a blocked run returns 2, and missing evidence returns 3. Blocked runs take precedence. Check the per-trial results and confirm the intended failure caused the difference. Interrupted runs have no final verdict.
