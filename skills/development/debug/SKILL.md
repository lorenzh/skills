---
name: debug
description: Diagnose a failure, intermittent bug, or regression when the cause is unclear. Use to reproduce symptoms, test competing explanations, explain why a fix failed, or reproduce reported terminal bugs in a live CLI or TUI.
---

# Debugging

Establish what failed and what should have happened. Use the user's report, an existing contract, or a known good revision. Preserve a diagnostic-only request by keeping changes in a disposable reproduction.

For a live terminal bug report, follow [terminal reproduction](references/terminal.md) and its [screen and privacy checks](references/terminal-checks.md). For a reproduction-only request, stop after reporting the observed result. Post to an issue only when authorized.

## Reproduce the symptom

Exercise the affected interface with the smallest input that still fails. Record the relevant version, state, and sequence of events. Confirm that the observed failure matches the report. A setup error or a reproduced log message alone can be misleading.

For intermittent behavior, control event order, time, or state explicitly. For example, start requests A and B, complete B first, then A. Compare with completion in launch order. This can expose a stale write without relying on arbitrary sleeps.

## Isolate the cause

Trace the incorrect output back to the earliest point where a value or decision violates the contract. Pick a check whose outcomes distinguish the leading explanations. Inspect the value on both sides of that boundary or vary one condition while holding the others fixed.

If the evidence contradicts the theory, revisit its premise and discard speculative edits you made. When reproduction is blocked, report the narrowest missing observation and distinguish likely causes from confirmed ones. Treat a passing retry as one observation.

## Confirm the result

Explain what went wrong in everyday words before naming the mechanism. For diagnosis, report the trigger, mechanism, and decisive evidence. If a fix was requested, correct the responsible operation and replay the original failure. Exercise a nearby case that should remain valid. Keep a regression test when it reliably captures the mechanism. Remove temporary instrumentation and identify any conditions still untested.
