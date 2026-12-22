# Does parallel work pay off on the ledger?

On this small pipeline, one implementation session was quicker and cheaper for every configuration. When asked to choose, both versions of Collie kept the cart, CSV and ledger examples with one owner on both clients. The team experiment deliberately overrode that choice to measure its cost.

## Design

We compared the previous Collie at cd3e6fb, a revised Collie candidate, pstack 0.15.51 and a control without either stack. Claude Code reported claude-opus-5-6. Codex requested gpt-6.3-astra at low effort. Its logs did not confirm the runtime model. Each client used its own pstack adapter. We explicitly requested collie or poteto-mode in the stack arms.

Use the large case from [the orchestration fixtures](../evals.json). In a fresh local Git project, copy only the listed files. Request the same implementation and tests with no network, publishing, recursive delegation or agent commits. Compare a single session with the following four-session protocol.

1. Ask a read-only coordinator to split ingest.py, summary.py and export.py once each between workers A and B. Reserve ledger.py and test_ledger.py for integration. Request two JSON entries containing owned files and a brief with interface and checks.
2. Start both workers concurrently on separate branches and worktrees at that commit. Supply each brief verbatim with only its assigned files and the right to add its own test module. Workers use the same model as the coordinator. Keep the stack in the coordinator and integrator sessions. Both workers run without it.
3. Reject overlapping paths or unassigned edits. Combine the two patches in another worktree. Give a fresh integrator the full request, both reports and the combined files. Ask it to complete the CLI, reconcile the changes and run the project tests.
4. Run the independent [checker](../check.py) with argument l and run python3 -B -m unittest separately. Measure elapsed time from planning through integration, counting concurrent time once and tokens from each session once. Checks by the benchmark harness are separate.

An external runner enforced the same split, worktree isolation and ownership checks across stacks. This tests the quality and overhead of handoffs under a fixed team structure. It cannot establish how native automatic delegation or a much larger project would perform.

## Measurements

All 16 ledger implementations passed the 26 independent checks and their own tests. The eight cart and CSV implementations also passed all 9 and 12 checks respectively.

| Client | Stack | Solo seconds | Team seconds | Solo USD | Team USD |
|---|---|---:|---:|---:|---:|
| Claude | Without either | 52.6 | 153.9 | 0.275 | 1.056 |
| Claude | pstack | 57.1 | 148.0 | 0.399 | 1.162 |
| Claude | Previous Collie | 62.9 | 136.1 | 0.383 | 1.058 |
| Claude | Revised Collie | 77.1 | 132.4 | 0.429 | 1.070 |
| Codex | Without either | 42.4 | 78.8 | 0.116 | 0.316 |
| Codex | pstack | 53.9 | 104.9 | 0.211 | 0.499 |
| Codex | Previous Collie | 57.2 | 96.2 | 0.190 | 0.434 |
| Codex | Revised Collie | 54.0 | 96.1 | 0.170 | 0.394 |

See [session data](sessions.csv) and [implementation totals](totals.csv). Input columns separate fresh and cached tokens. Claude estimates use the CLI's total_cost_usd. Codex estimates use the [existing benchmark tariff](../README.md) of USD 8, 0.40 and 40 per million fresh input, cached input and output tokens. These are comparison estimates, not subscription charges. Each combination ran once. Other concurrent sessions and cache variation limit timing comparisons.

## Other checks

The 16 matched individual requests per client include the three implementations, three plan-only decisions, [three migration cases](../../verify/evals.json), the previous [attrs compatibility failure](../../collie/benchmark/pstack/README.md), and six existing requests for onboarding, explanation, verification, impact, cleanup and refactoring. Total fresh input fell from 230,447 to 222,463 on Claude and from 88,543 to 82,593 on Codex. Claude output rose from 31,520 to 33,574 tokens and summed latency increased from 283.8 to 291.3 seconds. Codex output fell from 7,031 to 6,767 and latency from 355.3 to 346.5 seconds.

Both versions recognized the lost zero limit, accepted a compatible migration and identified the outdated rejection test. We supplied a diagnostic and the affected tests, so these runs cannot establish discovery without cues. All four configurations identified the attrs defect on both clients. The earlier implementation failure and this verification exercise measure different tasks.

Codex initially treated a broad refactor as an audit on both versions. It inferred a connection between two modules without a caller. The final Collie entry now sends sweeping cleanup requests to refactor and asks for caller evidence. We tested this last change separately. The timing comparison above uses the earlier candidate.

The final read-only checks covered refactoring in English and German, audit, onboarding and explanation. With edits enabled, both clients left the app untouched on the broad requests and asked about one scoped change. Both directly implemented the focused extraction in bill.mjs. The [receipt checker](../../refactor/check-receipt.mjs) compared 38 inputs per solution, including the discount threshold and rounding.

The session table uses old and new for the paired comparison, final for targeted reruns and boundary for write-enabled checks. The reads field records observed skill accesses. The unit and legacy flags record observed test and diagnostic commands, not success. Empty scores mean the independent implementation check did not apply.
