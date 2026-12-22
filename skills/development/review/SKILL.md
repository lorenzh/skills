---
name: review
description: Review a code change for concrete defects, regressions and missed requirements before merge. Use for a focused code review of a diff, branch or patch. Also use for formal merge decisions, CI evidence and re-reviews after fixes.
---

# Review a change

Identify the intended behavior, project rules and comparison base. Inspect the full change, including new files and tests. Keep the implementation untouched unless the user asks for fixes. Keep the review local unless asked to publish it.

For a merge verdict, formal report or formal re-review, follow the [formal review procedure](references/formal.md) before selecting checks. Use its [settings](references/settings.md), [CI rules](references/ci.md) and [evidence requirements](references/evidence.md). Consult the [architecture](references/lens-architecture.md) and [security](references/lens-security.md) guides only when relevant. Use the short review below for ordinary feedback.

## Try to break an assumption

Follow a changed decision through its callers to an observable result. Start where the cost of being wrong is highest. Read what the tests actually assert. Look for an input or sequence that would still pass them while violating the contract.

For stateful changes, try replacement under the same key and failure during cleanup. Check who still receives events. Follow unavailable operations through to what the user sees. A disabled request can leave a screen waiting forever.

## Challenge each finding

Show a reachable trigger, the wrong outcome and the changed line responsible. Use a focused reproduction or a decisive code path. Check a contrasting case, the base revision or a guard that could disprove the finding. Read available check results for this revision and trace failures to the diff. For new files, look for repository-wide checks on registration or documentation. Run relevant checks when evidence is missing.

Separate pre-existing failures, environment problems and unspecified behavior from introduced defects. Group symptoms with one cause. Omit style preferences and speculative risks.

## Report

Lead with findings ordered by consequence. Explain the effect in everyday terms, then give the trigger, file and line, evidence and a focused correction. State any important checks you could not complete. If nothing actionable remains, say so and summarize what you checked. A requested finding count never substitutes for evidence.
