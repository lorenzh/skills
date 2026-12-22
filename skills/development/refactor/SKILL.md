---
name: refactor
description: Restructure existing code while preserving observable behavior. Use when moving responsibilities, splitting a tangled module or migrating callers to a different internal interface. Use simplify for local cleanup and architect for design alone.
---

# Refactor for the next change

Name a concrete change that is hard today. Trace it from a caller to the code that owns the decision. Read project conventions and nearby tests. If the proposed split only adds navigation or forwarding, explain why and leave the code alone.

## Limit the scope

For a sweeping request such as “refactor the whole app”, inspect without editing. Recommend one small, independently testable change. Name the benefit, what stays untouched and how to verify it. Ask for agreement on that scope before editing.

For a focused request, proceed directly. Follow one responsibility through only the callers and tests that must change with it. If the work expands into a separate concern, stop at the last verified step and flag the follow-up. Avoid unrelated cleanup.

## Choose a boundary

If you need to decide who owns a rule, state or an interface, load the installed `architect` skill before choosing. Read its SKILL.md directly if needed. Reuse an existing design.

Keep rules that change together in one place. Give each piece a clear job, a name from the project and the smallest interface its callers need. Separate decisions from input and output where that makes the rule easier to test. Prefer a local function when it keeps the flow readable.

Compare the proposed boundary with the smallest local change. For shared contracts, use `impact` if needed to find callers that must move together. For a plan alone, stop here.

## Move one responsibility at a time

1. Capture current behavior with the same checks you will run afterward. Cover a normal case and a boundary or failure. Check which inputs the original accepts before replacing an operation with one that requires a narrower type. Include ordering, side effects and late events when relevant. Add a focused test if the baseline is missing. Separate existing failures from regressions.
2. Move the rule and its state together. Migrate callers in small steps that still run. Check each step. Remove the old path once no callers need it. Preserve public entry points and account for consumers outside the repository.
3. Replay the baseline. Investigate differences before changing expectations. Keep bug fixes and feature changes separate. If a check fails, isolate the failing step and correct it before continuing.

Trace the original change again. Can a reader find the rule, understand its inputs and test it without following extra layers? Drop unnecessary indirection. Report what is now easier to change, what you checked and any remaining uncertainty.
