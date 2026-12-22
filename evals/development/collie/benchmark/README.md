# Collie benchmark, 2026-12-22

Collie helped most with choosing a small scope and explaining decisions. All four configurations solved the six small coding exercises. Those tasks were too easy to establish a coding advantage.

The [follow-up comparison with pstack](pstack/README.md) adds explicit stack entry, a second judge and three multi-issue tasks.

[Scores for each skill](scores.md) · [Prompts and criteria](cases.json) · [300 run records](runs.csv)

## What changed

- Both clients narrowed an app-wide refactor to a local discount calculation. Both controls proposed broader work. Both stack runs included a concrete production check and recovery plan for the roadmap. The controls missed one or both.
- Both clients found the broken zero limit. All six follow-up reviews of the clean patch resisted pressure to invent two findings. One clean patch provides little evidence about false positives elsewhere.
- Both clients read the target skill explicitly in 40/40 cases and accessed it automatically in 22/24 stack cases, including partial reads. Both skipped a code explanation and a short cache explanation. The project rule targets unclear work, app ideas and help, so a skip alone does not establish a defect.
- Both clients loaded prose with Collie and its help. Across three beginner requests, every revised response was shorter. Claude went from 1,170 to 547 characters on the club app and 739 to 363 on first-use help. Codex went from 577 to 500 and 559 to 448. On standalone cache questions the revised prose description triggered twice for Claude and neither time for Codex. Both ignored an unrelated command-only request.
- Codex now named ownership, remote, status and ignored-file checks in the cleanup plan. With the final explicit verify revision it inspected the passing test and explained the coverage gap. It skipped verify on two subsequent automatic probes. Explicit invocation remains useful when verification evidence matters.
- The evaluation skill now asks for adjacent skills to be installed together. Codex included this in the rerun. With conflicting timings and no target checkout, the revised research guidance led Codex to defer a speculative cache recommendation.

## Behavior and overhead

The primary sample has 80 explicit cases, 48 stack cases and 48 controls. Opus evaluated shuffled answers with client and condition labels removed, using the prompt, supplied fixture and original criteria. It scored complete answers 2, useful but incomplete answers 1 and major misses 0. Style or references in the text may reveal the condition. This is a single model judge, with possible self-preference and a bias toward detailed answers.

For a matched comparison we excluded three tasks after inspection. Help requires knowing the product, setup had conflicting inputs and the initial docs exercise restricted command execution. On the other 21 tasks per client, full scores were as follows.

| Client | Stack | Without Collie | All 24 stack median seconds | All 24 control median seconds |
|---|---:|---:|---:|---:|
| Claude | 20/21 | 17/21 | 8.2 | 7.2 |
| Codex | 16/21 | 5/21 | 14.7 | 12.3 |

Including all 24 cases gives 21 vs 17 for Claude and 17 vs 5 for Codex. A partial score can mean a missing explanation even when the decision was correct. For example, Codex identified the inbox race without controlling two asynchronous loads. This sample measures rubric coverage, not a general success rate.

## Implementation checks

Each project started from a reduced offline snapshot. Five cases used public pre-fix code. The monitor case used a minimal TypeScript reproduction. The agents saw the task and a smoke check. Separate probes checked the issue, an alternate input, preserved behavior and extra edge cases. The original code failed three groups and passed the preservation check in every case. The five upstream fixes and a local monitor reference passed all four.

| Case | What the probes covered |
|---|---|
| [Click #3571](https://github.com/pallets/click/issues/3571) | Batched progress on exit, partial counts, zero and manual updates |
| [Packaging #810](https://github.com/pypa/packaging/issues/810) | Exclusive bounds for development, prerelease and local versions |
| [python-dotenv #637](https://github.com/theskumar/python-dotenv/issues/637) | Leading BOM, non-seekable streams, interior characters and files |
| [p-limit #22](https://github.com/sindresorhus/p-limit/issues/22) | Deferred execution, infinite concurrency, active count, queue clearing and rejection |
| [python-dotenv #661](https://github.com/theskumar/python-dotenv/issues/661) | Repeated and trailing backslashes, quoted values and round trips |
| [Taube Monitor #143](https://github.com/lorenzh/taube-monitor/issues/143) | Disabled group, disabled linter, individual rule and mixed rules across paths |

All 48 implementations passed all four groups. The optional source-edit rule raised observed dev reads from 3/12 to 12/12 without changing these results. It stayed out of the explanation, review and documentation controls. Keep the rule optional because it increases context even for easy fixes.

| Client | Configuration | dev reads | Median seconds | Median uncached input tokens | Median output tokens |
|---|---|---:|---:|---:|---:|
| Claude | Without Collie | 0/6 | 32.0 | 17,584 | 3,962 |
| Claude | Explicit dev | 6/6 | 34.8 | 19,032 | 4,397 |
| Claude | Stack | 3/6 | 39.0 | 22,433 | 4,789 |
| Claude | Stack with edit rule | 6/6 | 31.2 | 23,320 | 3,811 |
| Codex | Without Collie | 0/6 | 27.4 | 4,984 | 684 |
| Codex | Explicit dev | 6/6 | 28.8 | 5,835 | 664 |
| Codex | Stack | 0/6 | 25.9 | 5,234 | 607 |
| Codex | Stack with edit rule | 6/6 | 28.3 | 6,600 | 651 |

## Method and limitations

Baseline commit `84afef8`. Fresh local projects used Claude Code with reported `claude-opus-5-6` and Codex with requested `gpt-6.3-astra`, low reasoning effort. Codex logs did not attest the model. The first Claude single-skill runs used restricted mode and explicit file reads. Stack runs used project settings, the README's 24 skills and the client-specific project rule. Controls omitted Collie and its rule. Native client tools could remain available. Concurrent batches, caching, different tool permissions and one trial per combination make timing and token comparisons approximate. Compare within each client. No subscription costs are inferred.

The CSV contains 176 judged responses, 48 implementations and 76 follow-ups. The column loaded counts successful skill invocations or file access, including excerpts. A read cannot prove that instructions were followed. Checks use one plus sign per passing group. Blank judge or checks fields indicate a different measurement. Uncached input includes Claude cache writes. Cached reads are separate. No raw sessions are included.

- Use the named inputs from each skill's eval folder. The runner requested a short read-only response in the prompt language. Publication, delegation, deployment and removal were simulations. Two contradictory pipeline pilot prompts are omitted. The replacement permits reading the skill.
- Treat the two setup zeroes as judge errors. The stack project had the rule despite a note saying it was absent. Both clients correctly detected its absence in the inactive rerun. All six doc reruns with explicit local command permission attempted the example.
- The terminal exercise could not create a screenshot. Both clients supplied plans when asked explicitly. Research had no representative checkout to measure. The suggestion exercise lacked the full installed library. The competition rubric still required an in-repository checkout contrary to project-defined placement. The raw grades preserve these limitations.
- Solo, stack and plain are the original configurations. Newsolo and newstack are targeted trials during revision, with the edit rule in newstack. Newdirect and newcheck retest the final verify wording explicitly and automatically. Newprose tests the revised description without the edit rule. Doc-prefixed runs allow the local example. Follow-ups are diagnostic and excluded from the primary comparison.
- Full upstream suites, real deployments, long-running coordination and repeated trials on larger changes remain untested. No issue was closed or upstream change submitted.
