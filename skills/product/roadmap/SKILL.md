---
name: roadmap
description: Plan what to work on next across issues, sequence dependencies, or group work into releases or milestones. Use for backlog sequencing across delivery strategies. Use triage for individual issue status or milestone fit and ship for delivery and publication.
---

# Plan the next work

Start with the user's goal and scope. Use fresh findings from `triage` when available or check outstanding work against the target revision. Keep unresolved questions visible. Exclude completed, obsolete and duplicate work from delivery. If value is uncertain, schedule the smallest useful investigation and say what result would justify implementation.

## Identify how changes reach users

Respect the requested scenario. Otherwise check project instructions, release documentation, workflow triggers, approval gates and recent deployments or tags. Identify the path per component when they differ. Passing CI alone proves no deployment. Existing milestones may track goals independently of releases.

State the evidence and any conflict that affects the plan. If the strategy is unclear, give an ordered queue and flag the missing decision. Ask only when it changes the next step.

## Sequence the work

Open with the next action in plain language. Explain what it unlocks and what must wait. Weigh user impact, urgency, risk and what each change unlocks. Separate hard prerequisites from related work. Shared files suggest coordination. Group changes only when they must ship together or the project calls for it.

Show what can proceed in parallel, what waits and what would unblock it. Split large items into independently useful, verifiable steps. Keep intermediate states compatible or describe how to isolate unfinished behavior. Respect stated capacity and deadlines. Leave estimates, dates and version numbers open when unsupported.

## Match the delivery path

- **Continuous deployment** — order independently safe merges. For a risky change, name an observable production result and how to recover if it fails.
- **Continuous delivery** — separate deployable increments from the manual promotion decision. Identify the gate and evidence needed.
- **Versioned releases** — use the project's compatibility rules to group eligible changes. Flag breaking changes.
- **Release trains** — respect cutoffs and readiness. Roll unfinished work forward.
- **Milestones** — check goals, capacity and dependency order. Show proposed moves and reasons.
- **Hybrid** — combine applicable rules. Distinguish deployment, user exposure and package publication.

Keep the plan proportional to the request. Account for each in-scope issue once, including deferrals. Planning grants no permission to ship. For explicitly authorized tracker updates, recheck current assignments, apply only agreed changes, verify by reading back and report any discrepancies.
