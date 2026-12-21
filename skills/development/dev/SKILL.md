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

For a small, unambiguous edit, make the change directly and run the closest meaningful check. If a request combines outcomes, separate them where they need different evidence. Keep a behavior change distinguishable from surrounding cleanup.

## Keep the change focused

Follow existing project conventions. Before changing a shared interface, inspect its callers and decide which must migrate together. Keep tightly coupled edits with one owner. Consider parallel work only when authorized and the pieces can be checked independently.

Use the project's existing tools. If installed, `debug` can help isolate a disputed cause and `verify` can help design a check when the available tests leave a gap. Each guide also works on its own.

## Finish at the requested boundary

Check the resulting behavior and inspect the diff for unrelated changes. Report the outcome, the strongest evidence, and any remaining uncertainty. Preserve the user's local work. Push, publish, or open a pull request only within the user's authorization.
