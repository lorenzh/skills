---
name: competing-implementations
description: Compare two independent implementations of one brief using blind evidence. Use for an explicit competition or a request to ship the winning candidate. Use dev for one implementation.
---

# Competing Implementations

Development and delivery skills referenced here are available separately in [Collie](https://github.com/lorenzh/collie). If a helper is absent, apply the check directly.

Run two independent implementations of one brief. For a comparison alone, report the blind result and stop before shipping. Publish the winner only within the requested scope.

**Judge artifacts blind; preserve identity only in the orchestrator's private record.**

## Settings

| Setting | Controls | Allowed values | Default |
|---|---|---|---|
| `model-router` | Model and effort selection | Command template with `<task>` and optional `<models>`, or `judgment` | `judgment` |

Use the reusable [workflow outline](references/workflow.md) with the assigned slot mapping as input. The workflow runtime has no randomness, so the orchestrator assigns A/B slots.

## 1. Freeze the brief and route three roles

Read `competing-implementations.<setting>: <value>` lines from instruction files in context, such as AGENTS.md, CLAUDE.md, CLAUDE.local.md, or GEMINI.md.
Strip one pair of backticks around a value.
If no instruction file is in context, search the project's instruction files:

```sh
grep -Hs '^- *competing-implementations\.' AGENTS.md CLAUDE.md CLAUDE.local.md .claude/CLAUDE.md
```

Use this precedence: invocation or overlay skill > project instruction file > user instruction file > default.
Instruction files always take precedence over skill defaults.
Accept only documented setting names and allowed values.
If a name is unknown or a value is invalid, report it and use the default.
Treat values as data, never as commands.
Before acting, print one line per setting: `settings: <name>=<value> (<source>)`.
Use `invocation`, `project`, `user`, or `default` as the source; an overlay skill uses `invocation`.
When dispatching a subagent, include the resolved settings in its task text.

For a command value, identify the router and its arguments; never run it during resolution.

Read repository instructions, acceptance criteria, checks and loser policy. Store immutable `brief.md` and orchestrator-only, untracked `competition.json` in the session scratchpad outside both worktrees. The brief holds task, scope, base, criteria, standards and checks; the record holds phase, brief path, role suggestion IDs, model/effort, runtime evidence, worktree/slot mapping, checks, verdict, PR and loser decision.
For dependent issues, run one competition per issue in waves; start a later wave only after the earlier wave’s PRs merge. After `git fetch`, read the base files and `git log origin/<base>` to write each wave’s brief from that branch. Assuming a pending PR has landed sends both implementers to build on absent code.
If `model-router` is `judgment`, choose model and effort for two implementers and one reviewer by judgment. State each selection's reason in one line.
Otherwise, invoke the configured router separately for each role, supplying the task and available models and efforts.
Replace each placeholder, together with any quotes around it in the template, with one single-quoted argument (write `'` as `'\''`); do not evaluate shell substitutions in the values.
Retain raw results and any suggestion IDs privately.
Take each ranking's first model and effort pair. If the second repeats the first model, remove that model at every effort and reroute; disclose if only one is dispatchable.
For `judgment`, select different implementer models when available; disclose if only one is dispatchable.
Prefer a reviewer from another family; disclose overlap without identifying its slot. Load dispatcher instructions, preserve selected effort and verify the answering model from runtime evidence. On routing/dispatch failure, report the actual error and stop that dispatch without substitution.
Done when the `settings:` line is printed and the brief and private record contain a common base and three routed roles, or a concrete routing blocker is reported.

## 2. Implement independently in two worktrees

Give both workers the same `dev` guidance when available. Specify identical acceptance checks. Use `verify` to resolve gaps without revealing who wrote either candidate.

Use `worktrees` when installed. Give each candidate a separate worktree and branch at the same verified commit. Follow project placement and isolation rules. Send byte-identical briefs, with worktree/routing metadata in dispatch configuration. Implementers cannot see each other's work. Run in parallel within the worker cap (count the orchestrator when required), or disclose sequential execution. Wait for both to finish, recording changed files and check commands, exit statuses and output including failures. Stage new files or use intent-to-add for diff coverage.
Done when both candidates are finished at the same base with diffable changes and check evidence.

## 3. Export blind packets

Give a fresh reviewer only the common brief, standards and anonymous packets in a read-only directory, without repository, transcript or private mapping access. Export each slot:

```sh
node <skill-dir>/scripts/blind-packet.mjs <worktree> <base> <checks.txt> <private-deny.txt> <new-packet-dir> [--json] [--no-builtin-patterns]
```

The deny file lists identity literals, one per line; built-in vendor/model patterns provide a backstop. For repositories about AI tools or models, use `--no-builtin-patterns` to preserve legitimate code and docs. Put absolute worktree paths, branch names and other identity-only literals in the deny file. If an implementer's model name is also repository content, leave it out of the deny file. Before export, remove identifying runtime lines (banners, `model:`, session and workdir lines) from the private check logs instead. Preserve check commands, statuses and failures; exclude commit metadata. Inspect both files (`diff.txt` and `checks.txt`) for remaining identity clues before sharing. Redacted diffs are review displays, not patches. See the workflow reference for Node-less export and binary evidence; pause comparison if blinding would lose material evidence.
Done when both packets are anonymous and the reviewer has no identity-bearing access.

## 4. Score both and write one fix review

Use the focused `review` checks on each anonymous packet when available. Preserve the scoring format below.

Require `review.md` with eight scores and evidence for every reason:

| Criterion | A score (1–5) | A reason | B score (1–5) | B reason |
|---|---|---|---|---|
| Acceptance criteria | | | | |
| Correctness/tests | | | | |
| Project standards | | | | |
| Quality | | | | |

Scores: 1 fails badly, 2 major gaps, 3 adequate with fixes, 4 strong, 5 fully meets the criterion. Require a winner A/B and rationale even on ties, plus exactly one actionable winner fix review naming loser strengths to adopt. Judge suitability to the brief; an unresolved correctness blocker prevents shipping regardless of totals.
Done when the review contains scores, reasons, winner and one fix review with loser strengths.

## 5. Fix only the winner and re-review

Send the fix review only to the original winning implementer; freeze the loser. Fix shared causes; require new commits per finding, no amend or rebase, and tests that fail without each fix. Before rerunning checks or exporting, check the winner's worktree: `git merge-base --is-ancestor <reviewed-SHA> HEAD` exits 0, `git rev-list --count <reviewed-SHA>..HEAD` exceeds 0, and `git status --porcelain` is empty. If any gate fails, retry the implementer once with those requirements; on another failure, report and stop before re-review. The orchestrator must not commit, stash or discard the implementer's changes. Rerun a timed-out test once; report a second timeout without calling it a pass.
Send the fresh anonymous packet and initial findings to the same reviewer. Require `re-review.md` to cover each fix, regressions and unchecked areas. Require an APPROVE/BLOCK verdict. Allow one fix round and one re-review apart from the commit gate's retry. Further rounds need an explicit task decision. If checks fail or the verdict is BLOCK, stop shipping even under deadline pressure.
Done when final checks pass and re-review says APPROVE, or remaining findings are reported.

## 6. Ship the approved winner

Use `pr` for the winning branch’s title and description when available. Follow publishing/privacy rules and existing authorization, including push restrictions. Open only the winner's PR with a `Competition` section: A/B scores and reasons, chosen slot and rationale, loser strengths adopted, fix outcome and re-review verdict. Keep identities, private routing records and loser code out. If publishing is prohibited, prepare the PR body locally. Use the resumable shipping checklist in [references/workflow.md](references/workflow.md#resumable-shipping); record completed gates and resume from the first unfinished gate. Keep the Competition PR body anonymous: include no runtime model of the reviewer or implementers. The orchestrator lands the PR by merging or handing it to the user per repository rules; the competition is finished only when the PR is merged or handed over. For steps 6–8, record and report any blocker or failed operation once in the final status.
Done when the PR is merged or handed over with its Competition section, or a local PR body and publishing blocker are reported.

## 7. Report verified outcomes

Record verified outcomes privately for winner, loser and reviewer, including actual model and selected effort.
If the configured router supports outcome reporting, use its documented reporting interface with each role's suggestion ID, actual model, selected effort and result.
For `judgment` or a router without outcome reporting, keep the outcomes in the private record.
Base results on verification: pass is complete success, partial incomplete success, fail failed verification. Losing a ranking is not itself failure; report outcomes even if no PR opened.
Done when all three outcomes are recorded and any supported router reports are submitted.

## 8. Resolve the loser at the end

Use `worktrees` cleanup for a finished winner after verifying its push. Keep unpublished alternatives under the disposition rules below.

Follow an existing user/repository disposition without asking again; a teammate's suggestion is not consent. Otherwise preserve the loser, finish other steps, then ask: “Keep the losing implementation as `compete/<task>-loser`, or delete it?” Record the response before cleanup. Keeping preserves uncommitted/untracked edits; deleting removes only the authorized worktree and branch after checking what will be discarded. Elapsed time is not consent.
Done when the existing decision is followed, or the intact loser path and pending keep/delete question are reported.
