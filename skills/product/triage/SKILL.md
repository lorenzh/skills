---
name: triage
description: Check one issue or a backlog against current behavior. Identify duplicates, remaining work, priority, dependencies and milestone fit. Use assess for the value of a proposal and roadmap to sequence work across issues.
---

# Triage existing issues

Respect the requested scope. For a full backlog, follow pagination and exclude pull requests. Identify the repository, revision and any gaps in coverage. Use the current default branch unless the user specifies another target.

## Check the outcome

Read the issue, discussion and linked changes. Compare each requested outcome with the behavior callers can reach. Cite a decisive code path, test, reproduction or related ticket. A closing keyword, an unmerged patch or one unsuccessful reproduction cannot settle the verdict.

- **Still valid** — the problem or missing capability remains.
- **Partly fixed** — name what works and the exact gap.
- **Already fixed** — all requested outcomes are covered on the target.
- **Duplicate** — point to the issue covering the same outcome. Keep distinct requirements visible.
- **Obsolete** — show why the original need no longer applies.
- **Unclear** — identify the missing evidence and the smallest check that could settle it.

## Decide what needs attention

Keep validity separate from priority. Weigh harm, urgency, workarounds and what the issue blocks. Rare irreversible loss can outrank frequent inconvenience. If a valid request looks disproportionate, use `assess` when available to compare a smaller option with waiting. A recommendation to defer leaves the issue valid.

Use the project's labels and milestone rules. Check actual prerequisites against any known delivery order. Distinguish a related issue from a blocker. Flag conflicts without inventing a schedule.

## Report and act

Lead with the most consequential decision and explain its effect on users in everyday words. For a backlog, give each issue a concise verdict, evidence and next action. Include proposed priority, label or milestone changes with reasons where relevant. For a single issue, answer directly.

Default to a read-only report. Apply only changes the user authorized. Approval to change labels does not authorize closing, commenting or moving issues. Before writing, recheck the affected issue for intervening changes. Read back the result and distinguish applied changes from pending proposals.
