# Implementer brief

Fill every `<placeholder>`, drop lines that do not apply, and save the result as `<scratch>/pipeline/impl-<n>.md`. Take the build, check and test commands and the commit rules from the repo's AGENTS.md, CLAUDE.md or CONTRIBUTING.md.

```markdown
First line of your answer: name the model that is actually answering.

# Implement <owner>/<repo>#<n>

When the relevant Collie skills are installed, apply them within this brief. Use `dev` for this change and `verify` for acceptance criteria the tests leave open. Use `commit` for the requested local commit.

Work only in the git worktree <worktree> (branch `<branch>`, based on origin/<base>; dependencies are installed). Do not touch any other checkout.

The specification is the issue text plus its comments, in <spec file>. Comments that record decisions add to the issue body and win where they differ; a later decision wins over an earlier one. Implement exactly this issue: the contract it owns, its decisions and all acceptance criteria. Do not implement what the comments assign to other issues.

Rules (from the repo's instruction files; read them first):
- Before you finish, run <build command>, <check command> and <test command>; all must pass.
- Add or change tests so that every acceptance criterion is covered.
- <Repo rules that apply, for example: do not edit versions or the changelog; update user docs when behaviour changes.>
- Commit once on branch `<branch>` with a conventional message (`type(scope): description`). <No AI attribution lines, if the repo forbids them.> Do not push and do not open a pull request.

Report (at most 300 words; no code excerpts, the diff is in the commit):
- the files you changed;
- a table: acceptance criterion -> test that covers it;
- the exact commands you ran, each with pass or fail;
- any deviation from the specification, with the reason;
- open points.

Context: <issues already merged that this builds on, issues that land later and build on this one, and any ordering rule from the comments.>
```

## Follow-up for a fix round

After reassessing effort in step 4, send this into the original implementer conversation using its latest handle:

```markdown
The review found these Needs-fix findings: <findings with their proof>.
Fix each one with a new commit and a test that fails on the old code. Do not amend or rebase.
Run <build command>, <check command> and <test command> again.
Report in at most 120 words: the new commit SHAs, the test per finding and the command results.
```

## Handover to a stronger model

Use this when step 4 escalates. Start a new session with the `escalation` model at high effort in the same worktree. Pass only what it must work on in full; name the rest.

```markdown
First line of your answer: name the model that is actually answering.

# Finish <owner>/<repo>#<n> in worktree <worktree>

Work only in <worktree> on branch `<branch>`. Another agent implemented this issue; the review still finds defects. The specification is <spec file>; decision comments win over the body.

Fix these open Needs-fix findings (with their proof):
<each open finding, verbatim from the review>

Already done and reviewed, do not change unless a finding needs it:
- Commits: <SHAs with subjects>
- Files: <changed files>
- Resolved findings: <one line each>

Read code only where a finding needs it. Each fix gets a new commit and a test that fails on the old code; no amend, no rebase, no push.
Run <build command>, <check command> and <test command>.
Report in at most 150 words: new commit SHAs, the test per finding and the command results.
```
