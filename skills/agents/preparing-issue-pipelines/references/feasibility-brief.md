# Feasibility brief

Fresh sessions again, no earlier rounds. Fill every `<…>` slot and save the result as `<work>/feas.md`; send the same file to every model.
This check asks "can it be built on this code", not "is the text consistent". In a real run it found two blockers that three blind reviews had passed: an external tool behaved differently from the assumption.

~~~markdown
First line of your answer: name the model that is actually answering.

# Blind feasibility review of <n> issues

You have no earlier context for this task. Read-only: do not edit files, do not change or comment on GitHub issues, do not dispatch other agents, do not ask for permissions. You may run commands that change nothing (git show, git grep, reading installed packages).

Repositories, local checkouts whose working trees are stale. Read the code only with `git show origin/main:<path>`, `git ls-tree -r origin/main`, `git grep <pattern> origin/main`:
- <path-or-url> (<one-line role>) — <milestone>, <issue count> issues, origin/main <sha>

Below are (A) the comment for each issue, which defines the contract and wins over the issue body, and (B) the original issue texts. Together they are the specification.

Question: can each issue be implemented as specified, on the code as it is on origin/main, in the stated order? Judge feasibility, not wording or design taste. For each issue check:
1. Hooks: does the code have what the specification assumes (the data arrives where the spec reads it, the functions and files exist, the state is available at that point)? Cite file:line.
2. External behaviour: does each dependency (library, adapter, API, service) really behave as assumed: <list the concrete assumptions>? Verify in the installed packages or their source and say "verified in <package>@<version>" or "not verified".
3. Testability: can every acceptance criterion be tested with the existing fixtures and harness, or does it need something the spec does not provide?
4. Hidden cost or risk: a change much larger than the issue suggests, a race, a migration of stored data, a break for existing users or consumers.
5. Order: can the issue be built and tested on what landed before it?

Report format:
- A table with one row per issue: issue, verdict (`feasible` / `feasible with risk` / `not feasible as written`), size (S ≤ 1 day, M 2–4 days, L more), main risk in one phrase.
- "Blockers": only for `not feasible as written`, each with evidence (file:line on origin/main or the package) and the smallest change to the specification that makes it feasible.
- "Risks": for `feasible with risk`, at most 10, one or two lines each, with evidence.
- "Not verified": what you could not check. A dependency behaviour the specification relies on that you could not verify makes the issue `feasible with risk`, never plain `feasible`.
- Last line exactly `feasible` (no blocker) or `blocked`.
Finding no blocker is a valid result. At most <1100> words.

# (A) Comments
<"==================== COMMENT for <repo>#<n>" then the comment>

# (B) Original issue texts
<full issue texts and comments>
~~~

## Recheck brief

Save as `<work>/feas-recheck<N>.md`. Same file to every model.

~~~markdown
Re-check after the feasibility review. <n> reviewers got the same brief; <k> reported blockers. The specification was changed as follows:
(1) <blocker fix, with the issues it touches>
(2) …
(<k+1>) Risks turned into rules: <issue>: <rule>; …

Your task, read-only, against origin/main as before: check that each blocker you reported is removed, check that owner and consumer comments of each changed rule still match, and check the changed rules for a new blocker (evidence required: file:line or package). Do not re-rate unchanged issues. Report "Removed: …" per own blocker (or "none reported"), then "Blockers" (may be empty), then "Risks" and "Not verified" for the changed rules only, then last line exactly `feasible` or `blocked`. At most <300> words. First line: the model that is answering.

# Blockers of the last round
<per model: the "Blockers" section, verbatim>

# Revised comments
<all comments, revised>

# Original issue texts
<full issue texts and comments>
~~~
