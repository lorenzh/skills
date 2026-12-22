---
name: impact
description: Trace the consequences of a proposed change or diff across callers, data, and user workflows. Use to assess blast radius, compatibility risks, or what needs retesting.
---

# Assess impact

Anchor the analysis in the contract that changes. For a diff, compare the affected behavior to its base. For a proposal, state the assumption you are evaluating. Keep an assessment read-only unless changes are requested.

## Follow consequences

Start with direct consumers. Follow the value through re-exports, transformations, stored representations and alternate entry points until the difference becomes observable or a boundary absorbs it. Check runtime registration and configuration when a text search cannot reveal callers.

When ownership changes, follow existing references, pending operations and cached state across the handoff. Check whether an old owner can still publish a result or invalidate its successor.

Trace the reverse path too. Which inputs or older producers can still reach this code? For a changed capability, check both where the UI offers it and where the operation actually executes. A hidden button may still have a keyboard shortcut or a batch path.

## Prioritize checks

For each material risk, connect the changed assumption to an affected consumer, a consequence and the smallest check that could reveal it. Include a nearby unaffected case when a broad change could break it.

Start with who will notice the change and how. Keep technical evidence close to the effect it supports. Distinguish confirmed effects from plausible risks and unknown external usage. Cite decisive files or tests and identify what must move together. Skip unrelated search hits. If implementing, revisit the actual diff for paths the initial assessment missed.
