# Blind review brief

The reviewers start in fresh sessions and get no earlier round. Fill every `<…>` slot and save the result as `<work>/blind.md`; send the same file to every model.

~~~markdown
First line of your answer: name the model that is actually answering.

# Blind review: are these issues ready to implement, and do their contracts fit together?

You have no earlier context for this task. Read-only: do not edit files, do not change or comment on GitHub issues, do not dispatch other agents, do not ask for permissions.

Repositories, local checkouts whose working trees are stale. Read the code only with `git show origin/main:<path>`, `git ls-tree -r origin/main`, `git grep <pattern> origin/main`:
- <path-or-url> (<one-line role>) — <milestone>, <issue count> issues, origin/main <sha>

Below are (A) one prepared comment per issue and (B) the original issue texts. Each comment will be posted on its issue and wins where it differs from the issue body. An implementer will get one issue plus its comment and nothing else.

Review as that implementer and as the implementer of each consuming issue:
1. Owner/consumer fit: for every field, flag, shape or rule that one comment defines and another relies on, do both sides use the same name, type, values and meaning? Report each mismatch.
2. Correctness against origin/main: is anything stated about existing code wrong, or does a rule fail on a code path that exists (give file:line)?
3. Implementability: is anything needed to implement an issue missing, ambiguous or contradictory, inside one comment or between comment and issue body?
4. Order: can every issue be built and tested on what landed before it?

Report format:
- "Needs fix": only findings with evidence (the two quoted passages that disagree, or file:line on origin/main) that would make an implementation wrong or block it. For each: issue(s), evidence, exact corrected wording.
- "Notes": minor points, at most 8, one line each.
- Last line exactly `ready` (no "Needs fix" finding) or `fix first`.
Finding nothing is a valid result. Do not report matters of taste or naming. At most <900> words.

# (A) Prepared comments
<"==================== COMMENT for <repo>#<n>" then the comment, for each issue>

# (B) Original issue texts
<full issue texts and comments>
~~~

## Recheck brief

Save as `<work>/blind-recheck<N>.md`. Same file to every model that reported a "Needs fix"; a model that said `ready` may skip the recheck.
A fresh session has no memory of its findings, so the brief quotes every model's findings verbatim and appends the original issue texts.

~~~markdown
Re-review. <n> reviewers got the same blind brief; <k> reported "Needs fix" findings. All of them were applied. Fixes applied: (1) <fix>; (2) <fix>; …

Your task, read-only: check that each finding you reported is fixed, and check the fixes themselves for a new "Needs fix" defect (same bar as before: two quoted passages that disagree, or file:line on origin/main). Do not look for new notes on unchanged text.

Report: "Fixed: …" (one line per own finding, or "none reported"), then "Needs fix" (may be empty), then last line exactly `ready` or `fix first`. At most <400> words. First line: the model that is answering.

# Findings of the last round
<per model: the "Needs fix" section, verbatim>

# Revised comments
<all comments, revised>

# Original issue texts
<full issue texts and comments>
~~~
