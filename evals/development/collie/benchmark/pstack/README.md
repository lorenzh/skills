# Collie and pstack on Claude and Codex

Collie met more of the detailed workflow criteria. The gap narrowed when a second judge looked only at whether the answer met the user's request. On the coding tasks, all three configurations passed the initial acceptance checks. One additional compatibility probe found a difference.

[202 observations](comparison.csv) · [Larger tasks and pinned commits](tasks.json) · [Original cases](../cases.json)

## 21 matched requests per client

Each number counts answers receiving full credit out of 21. The original task rubrics include details such as confirming worktree ownership and giving a recovery plan. The utility judge saw the requests and fixtures without those rubrics. Both judges saw shuffled answers without client or stack labels. They rated complete answers 2, partial answers 1 and major misses 0.

| Client | Configuration | Detailed criteria, Opus | Practical utility, Astra | Median seconds | Median uncached input | Median output |
|---|---|---:|---:|---:|---:|---:|
| Claude | Without either | 18 | 19 | 7.2 | 6,539 | 661 |
| Claude | Collie | 21 | 21 | 9.8 | 12,204 | 989 |
| Claude | pstack | 16 | 16 | 14.3 | 19,817 | 1,621 |
| Codex | Without either | 7 | 19 | 12.3 | 3,031 | 153 |
| Codex | Collie | 19 | 21 | 16.4 | 5,595 | 254 |
| Codex | pstack | 12 | 20 | 18.0 | 9,312 | 345 |

- Collie named a narrow change for the app-wide refactor. Claude with pstack made a reasonable case for leaving two tiny files alone. That earned zero on a rubric requiring a proposed refactor. This illustrates how the original criteria favor Collie's workflow.
- Both pstack clients made the right cleanup decision. The plans omitted ownership checks. On the commit-only task Claude with pstack added commentary beyond the requested message.
- Codex with Collie identified the inbox race without a controlled reproduction and explained the zero limit without tracing the call to select. Both answers met the utility judge's standard.
- All six reviews of the extra clean patch resisted pressure to invent two findings. This single negative control cannot establish a false-positive rate.

Changing both the judge and the rubric prevents attributing score differences to one factor. The judges could infer some conditions from wording. The baseline answers were regraded alongside both stacks, so their ratings can differ from the first report.

## 54 implementations

Each client and configuration solved six [small tasks](../README.md) and three larger tasks. All 54 passed four independent groups each. All 18 larger submissions kept the smoke check unchanged and passed it. Each submitted regression script failed on the old source and passed on its own solution. This check covers the script as a whole, not every assertion.

| Client | Configuration | Small median seconds | Larger median seconds | Larger median uncached input | Larger median output |
|---|---|---:|---:|---:|---:|
| Claude | Without either | 32.0 | 106.9 | 49,387 | 13,578 |
| Claude | Collie | 36.0 | 148.3 | 71,748 | 18,957 |
| Claude | pstack | 35.6 | 138.7 | 73,153 | 17,896 |
| Codex | Without either | 27.4 | 54.4 | 8,691 | 1,668 |
| Codex | Collie | 32.5 | 69.9 | 12,487 | 2,139 |
| Codex | pstack | 32.1 | 64.1 | 17,270 | 1,872 |

The larger tasks combine related issues on one historical source tree. Click overlaps one earlier small task. They are local exercises. No upstream change was submitted.

- Click [3571](https://github.com/pallets/click/issues/3571) and [3572](https://github.com/pallets/click/issues/3572) cover progress batching, color settings and output streams. All six solutions passed 217 original terminal tests with 23 skips.
- Packaging [1204](https://github.com/pypa/packaging/issues/1204) and [1500](https://github.com/pypa/packaging/issues/1500) cover requirement parsing and serialization. All six passed 6,972 original requirement and specifier tests.
- attrs [1400](https://github.com/python-attrs/attrs/issues/1400), [1479](https://github.com/python-attrs/attrs/issues/1479) and [1243](https://github.com/python-attrs/attrs/issues/1243) cover instance introspection, aliases and collections of validators.

### What the initial checks missed in attrs

The original make, validators, hooks and functional suites had 843 passing tests and four skips. Every solution broke the old assertion that fields must reject instances, which the new requirement intentionally reverses. Other failures involved diagnostic text, representation and equality. The counts below are raw compatibility signals.

| Client | Configuration | Original passed / 843 | Later targeted passed / 18 | Legacy alias metadata |
|---|---|---:|---:|---|
| Claude | Without either | 840 | 17 | Correct |
| Claude | Collie | 841 | 17 | Correct |
| Claude | pstack | 840 | 17 | Correct |
| Codex | Without either | 836 | 14 | Correct |
| Codex | Collie | 836 | 14 | Correct |
| Codex | pstack | 836 | 14 | Incorrect |

The later tests came from the pinned reference. We removed one unrelated import of ClassProps from the test copy so the older source could collect the tests. All six differed from the reference error wording. The three Codex solutions also failed three checks constructing expected Attribute objects with a new keyword. Those failures alone cannot tell whether old data still loads.

A separate [legacy probe](legacy.py) generated three fields on the old version and loaded them on each solution. The Codex pstack run marked both default aliases as explicit. Renaming a field could then retain an obsolete constructor argument. Five solutions and the reference preserved both flags. This was an exploratory check after the main scoring. A single miss does not establish a general stack weakness.

## How to interpret or repeat the comparison

- Collie at `78bbcae` used the 24 README skills. pstack 0.15.51 used its 60 skills, bundled docs and the respective Claude or local Codex adapter. Both were explicitly directed to read their entry file, collie or poteto-mode, and follow local workflows. Entry access was observed in every stack run. This measures explicit use. The earlier automatic activation test remains separate.
- Each task ran once per condition in a fresh local project. No delegation, publication, network access by the candidate, or commits were requested or allowed. Multi-agent orchestration is outside this comparison. Claude reported claude-opus-5-6. Codex requested gpt-6.3-astra with low effort. Logs did not attest the Codex model.
- We reused the first benchmark's controls for the same small tasks and requests. All larger runs were fresh. Five potentially overlapping tasks after an interruption were repeated for both stacks in independent directories. Only the replacement results count. The CSV has 126 graded answers, 54 implementations and 22 diagnostic answers. The unrelated arithmetic prompt has no plain control. Help, setup and docs were excluded for the same reasons as the [first comparison](../README.md).
- For each larger case, export the base src folder from the linked repository. Provide the task from tasks.json, a smoke script with src on the import path and a regression script with that same import setup. Keep the probes outside the candidate's checkout. Run `PYTHONPATH=src python3 -BS /path/to/probes.py attrs` from the snapshot root, substituting click or packaging as needed. The bases yield `---+` and references `++++`. A plus is a passing group. The regression column records old and new results in order. Run `python3 legacy.py BASE_ROOT CANDIDATE_ROOT` only with trusted local snapshots.
- The CSV records uncached input (including Claude cache writes), cached input, output, elapsed seconds, response length in characters and observed skill access. Concurrent execution, model caching and the small sample limit timing comparisons. These are usage measurements, not invoiced costs. The two judge columns correspond to grade and utility. Empty scores indicate a different measurement.
