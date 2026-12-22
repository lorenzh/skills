---
name: orchestrate
description: Break a complex implementation into focused steps, coordinate independent work or decide whether delegation will save time. Use for execution across several outcomes, dependencies or owners. Use roadmap for backlog ordering and dev for a single change.
---

# Coordinate implementation

Keep the user's goal, constraints and acceptance checks in one place. Respect requests for a plan only. Use existing context before collecting more.

## Choose the lightest approach

- **Direct.** One local outcome with a clear check needs no task list. Make the change and check it.
- **Focused.** For connected outcomes, keep one agent and a short working list. Describe each step by its result and a check. Combine steps that share most context or can only be verified together. Keep implementation and its regression test together.
- **Parallel.** Delegate only when permitted and independent work can finish sooner or an independent check meaningfully reduces risk. Estimate what can overlap after setup, handoff and integration. Prefer focused execution if the benefit is unclear.

Use a native task list when helpful. Avoid creating tracking files or tickets unless requested. Plan only far enough to expose dependencies and start useful work.

## Coordinate only as needed

Resolve shared contracts and blocking decisions first. Give each writable area one owner. For parallel execution, start the minimum number of independent workers. Send each worker only its outcome, owned paths, shared interface, constraints, check and stopping point. Leave stack selection and project-wide context with the coordinator. Pass along applicable project rules and any specialist guidance the worker needs. Use `worktrees` for parallel Git edits. Give each independent writer a distinct worktree and branch, including competing implementations from the same commit. Read-only reviewers may share a stable checkout. If isolation fails, never run concurrent writers there. Workers should report changes, evidence and blockers without further delegation.

Keep one useful workstream locally when possible. Avoid duplicating an active investigation. If a dependency emerges, bring the affected work back together. Reuse valid checks and repeat those invalidated by changes. Check returned edits against ownership before combining them. Resolve overlaps with the owners instead of overwriting work.

## Integrate

Summarize the result in plain language. Explain the cost of splitting work only when the user needs to decide. Inspect the combined diff and exercise the user-visible path across boundaries. Resolve inconsistencies before claiming completion. Report evidence and remaining uncertainty. Preserve the user's work and original authorization boundaries throughout.

After integration and the requested pushes, use `worktrees` to retire each finished checkout separately. Keep unpublished candidates.
