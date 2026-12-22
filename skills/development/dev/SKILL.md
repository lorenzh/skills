---
name: dev
description: Implement a feature, fix a bug, refactor code, or trace how a subsystem works. Use for development tasks from understanding the code through checking the result.
---

# Development

Start at the behavior the user cares about. Find the entry point, follow it to the code that owns the decision, and check nearby tests and project instructions. Identify one observation that would distinguish success from the current state.

## Choose the work

Follow the user's requested outcome. Read the relevant guide when you need its procedure.

- [Investigation](references/investigate.md) for an explanation, impact assessment, or plan. Stop at the requested answer.
- [Feature](references/feature.md) for a new capability or an intentional change in behavior.
- [Bug fix](references/bugfix.md) to restore expected behavior. Use the existing contract to distinguish a defect from a new requirement.
- [Refactoring](references/refactor.md) to change structure while preserving behavior.

For a small, unambiguous local edit, change it directly and run the closest meaningful check. Keep behavior changes separate from cleanup.

For multiple independently checkable outcomes or competing owners, use `orchestrate` if available. Reuse an existing breakdown. Keep a single local fix direct.

## Choose specialists by risk

Read the matching installed skill when its condition arises. More than one can apply. If a skill is missing, use the questions below with the project's own tools.

Before editing, trace a real caller.

- Use `debug` when the cause is uncertain. Which observation distinguishes competing explanations?
- Use `architect` when introducing a shared interface or deciding who owns state. What is the smallest design that handles both the normal case and a handoff?
- Use `impact` when changing a shared contract, lifecycle or available action across components. Which callers must move together? Follow both the visible choice and alternate ways to execute it.

Reassess the actual diff before finishing.

- Use `simplify` if the change leaves duplicate decisions, redundant state or unnecessary indirection.
- Use `review` for changes spanning components or affecting shared state or action permissions. Look for a failure the happy path hides. Check the diff locally unless a separate reviewer is authorized.
- Use `verify` when tests leave an acceptance claim open. Exercise the affected interface and a contrasting case. After fixes, repeat the affected checks.

## Finish at the requested boundary

When behavior changes, check whether existing user instructions still work. Use `docs` for substantial documentation work. Use `commit` or `pr` for requested handoffs when available. A request for text alone ends at the draft.

Check the resulting behavior and inspect the diff for unrelated changes. Explain the visible result in everyday words, with the strongest evidence and any remaining uncertainty. If a choice remains, recommend one option and give its main benefit and drawback. Preserve the user's local work. Push, publish, or open a pull request only within the user's authorization.
