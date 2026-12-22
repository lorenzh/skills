# Recovery and limits

Read the section you need; the happy path in SKILL.md does not need this file.

## Effort caps, floors and fixed levels

- Omitted implementer effort or `auto` selects by complexity. A role level sets the starting effort. `min-<level>` sets an implementer floor.
- Plain-language effort instructions from the invocation or instruction files apply at the same source precedence as the settings. A fixed level or cap constrains the selection at launch and on follow-ups.
- Example: "cap implementation at medium and keep review fixed at medium" allows low implementation effort for a small correction. A difficult fix and delta review can use at most medium.
- Raise effort only within policy, up to the target's supported high, respecting explicit floors and fixed levels. A cap also limits an escalation to that level.
- If an increase is unavailable in-session, keep the session and effort, record the limitation and report it.

## Branch behind its base

The orchestrator runs `gh api -X PUT repos/<owner>/<repo>/pulls/<pr>/update-branch`. Agent policies may deny updates, and older clients lack `gh pr update-branch`.
Confirm the PR head changed, then run the merge script again for the new head.

## Rebase after another PR merged

Fetch the base and rebase the branch in its worktree. Save the old tip and fork point first.
Inspect `git range-diff <old-fork>..<old-tip> <new-base>..HEAD` for lost or unintended changes before an authorized push with `--force-with-lease`.

## Dispatch tool misbehaves

If the dispatch tool itself misbehaves (a rejected flag, a lost result, a wrong model), search its issue tracker for the symptom.
If no issue exists, report the tool problem locally. File a ticket or schedule work in that project only when the user requested those actions.

## CI waits

For CI waits and failed-check diagnosis beyond the merge script, use a CI-waiting skill if one is available, such as `waiting-for-ci`.
