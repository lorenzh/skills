---
name: ship
description: Prepare, execute, resume or verify a deployment, package publication or release. Use for shipping a specific change, promoting a build, cutting a version or checking what reached users. Use roadmap to decide which work goes next.
---

# Ship a change

Identify the requested component, candidate revision or immutable artifact, destination and intended user-visible result. For planning or verification alone, stay read-only.

## Trace the actual path

Read project rules, release docs, automation triggers and environment protections. Check live state for existing runs, tags, artifacts and deployments. Trace what each action triggers, including automatic publication. A milestone groups work and a green build proves only its checks. If the route is unknown or contradictory, finish safe checks and flag the missing decision before changing shared state.

## Establish readiness

Match the candidate against the requested scope. Check the project's requirements, including reviews, tests, documentation and compatibility. Use the [release checklist](references/checklist.md) for multi-step releases and the [Changesets checks](references/changesets.md) for generated version PRs. Record evidence for each applicable gate. Missing, stale, failed or pending required checks block promotion.

Identify the previous working artifact and recovery path. Flag irreversible migrations or incompatible rollback before proceeding.

## Execute only the authorized steps

Respect explicit approval already given for the exact target and its consequences. A general request to ship does not authorize every merge, tag, publication or production change. Obtain missing authorization before acting. Recheck the candidate and gates immediately before each write. Stop on drift. Prefer conditional updates. Never bypass protections or duplicate an automatic action.

- **Continuous deployment** — verify the merged revision and follow its rollout.
- **Continuous delivery** — promote the tested artifact after the required approval. Verify its digest at the destination.
- **Versioned releases** — check package contents outside the checkout, tag target, registry channel, clean installation and any required branch synchronization.
- **Release trains** — honor cutoffs and verify the approved manifest. Hold ineligible work.
- **Hybrid** — treat deployment, feature exposure and publication as distinct actions with independent permissions.

## Verify the outcome

Match runs to the event, revision and target. Use `waiting-for-ci` when available. Bound waits and report unresolved state on timeout. Verify a representative user operation on the delivered version. On failure, halt dependent actions, inspect evidence and check for partial success before retrying. Recover only within authorization.

Say what users can access now and what still needs approval in plain language. Give the observed result and destination. Distinguish built, deployed, enabled and published.
