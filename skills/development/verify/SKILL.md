---
name: verify
description: Check whether an implementation actually meets a requirement, reproduce a claimed result, or identify gaps in test evidence. Use for acceptance checks on a specific change or artifact.
---

# Verify behavior

State the claim in terms of an input, an action, and a result a user or caller can observe. Keep verification-only tasks read-only with respect to the implementation. Use disposable data for checks that change state.

## Choose evidence that could disprove the claim

When acceptance criteria specify a command, input or observable result, check that exact case. If you can only exercise a substitute, report the gap.

For state transitions, test the event that should trigger the effect, a repeated update, and a nearby transition that should stay silent.

Identify the revision or artifact under test. If the reported checks pass but your reproduction fails, inspect the passing test and state which behavior it actually covers alongside the failed result. If you cannot inspect it, leave the discrepancy open. A green run on a different commit, a stale build, or a mock that supplies the expected result can leave the claim untested.

| Claim | Useful observation |
|---|---|
| A preference persists | Change it, restart with the same profile, and read it back. |
| A CLI rejects bad input | Check the exit status, diagnostic, and absence of partial output. |
| An API isolates users | With isolated test accounts, compare allowed and denied reads of the same fixture. |
| A regression is fixed | Replay the original trigger on the affected surface and compare with the failing baseline when available. |

Run the affected project tests. For a failure, compare the same check on the unchanged revision when possible. Distinguish a pre-existing failure, an expectation explicitly superseded by the request and a regression. Keep unexplained failures open.

For persisted data or public formats, use an older fixture or generate one with the previous version. Load it with the candidate and exercise a downstream operation that depends on the preserved values. A round trip using only the new code can hide incompatibility.

Use a contrasting input or known failing version when a check might pass regardless of behavior. If a live action exceeds authorization, use an isolated substitute and state which part it cannot prove.

## Report what happened

Open with a plain answer about what works, what fails or what remains unknown. Tie each material conclusion to the observed result and a reproducible check. If a prerequisite failed, identify it and leave dependent claims open. After edits, rerun checks whose evidence the changes invalidate.
