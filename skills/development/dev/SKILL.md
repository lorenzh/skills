---
name: dev
description: Implement a feature, fix a bug, refactor code, or trace how a subsystem works. Use for development tasks from understanding the code through checking the result.
---

# Development

Trace a real input through the public entry point and the code that owns the decision. Check project instructions and nearby tests. For an explanation, name the decisive calls and show how the value changes. Stop at the requested boundary.

Before editing, check the project’s worktree policy. Reuse an assigned worktree. Use `worktrees` for `worktrees.mode: always`, requested isolation or parallel writes. If required isolation is unavailable, leave the primary checkout untouched.

## Choose the work

Handle a small local change with clear ownership directly. Run a focused check before and after. Keep cleanup separate from behavior changes.

For more involved work, read only the guidance needed for the next decision. Reuse prior findings and assigned plans. If a specialist is unavailable, apply the check directly.

- [Investigation](references/investigate.md) for a deeper explanation or plan. Use `audit` for a read-only assessment or ranked refactorings.
- [Bug fix](references/bugfix.md) to restore expected behavior. Use `debug` for an uncertain cause. Choose an observation that separates competing explanations.
- [Feature](references/feature.md) for new behavior. Use `architect` to decide ownership or introduce a shared interface. Use `impact` to trace shared contracts, lifecycle changes and alternate action paths.
- Use `refactor` before moving responsibilities or migrating callers. Capture current behavior and move one responsibility at a time. Use `architect` before choosing a new boundary. Narrow a broad rewrite to one agreed change before editing or delegating.
- Use `orchestrate` when independent outcomes need coordination or owners compete. Keep a single fix and its regression test together.

## Check the result

Run the affected project tests alongside the reproduction. For changes to public formats or stored data, try a real older input and check what survives, including defaults. Use `verify` for remaining gaps. Repeat invalidated checks after fixes.

Inspect the diff for unrelated edits. Use `simplify` for duplicate decisions or redundant state and `review` for changes across components, shared state or action permissions. Review locally unless delegation is authorized.

Check whether user instructions still work. Use `docs` for substantial documentation and `commit` or `pr` for requested handoffs. Preserve local work. Only publish within authorization. After verified pushes, use `worktrees` to clean up finished task-created checkouts. Never push just for cleanup.

Report the visible result, evidence and remaining uncertainty in the user's language.
