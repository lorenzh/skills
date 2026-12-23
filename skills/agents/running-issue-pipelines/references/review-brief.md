# Review brief

Fill every `<placeholder>` and dispatch it to the reviewer role (a model of the other family than the implementer). Save the review as `<scratch>/pipeline/review-<n>.md`; save a delta review as `review-<n>-r<round>.md`.

```markdown
First line of your answer: name the model that is actually answering.

# Review <owner>/<repo>#<n>

When the relevant Collie skills are installed, apply them within this brief. Use the focused `review` procedure. Keep the report format and verdict below.

You review one implementation of a GitHub issue in a local git worktree. Read-only for the code: do not edit, commit, push or open pull requests. You may run builds and tests in the worktree.

Inputs: the worktree <worktree> on branch `<branch>`; the specification <spec file> (issue body plus comments; decision comments win over the body); the implementer's report <report file>.

Do:
1. Run `git -C <worktree> diff origin/<base>...HEAD`. Read surrounding code only where a hunk needs it to judge; do not read whole unchanged files.
2. Check every acceptance criterion and every rule of the contract this issue owns against the code and the tests. Check that nothing assigned to another issue was implemented.
3. Runtime verification (required): run <build command> and the tests this change adds or touches. The implementer ran the full suite and CI runs it again before the merge. Where the change has CLI or UI behaviour, run it from the worktree build against a local fixture and show the output. Never touch production or shared systems.
4. Check the repo rules from its instruction files: <for example no version or changelog edits, docs updated, conventional commit, no AI attribution>.

Group findings:
- Needs fix: P1 or P2, each proven by a mechanical test (a failing test, or a command with its failing output). Blocks the PR.
- Should fix: proven the same way, but P3 or minor. Does not block; becomes a follow-up issue.
- Notes: unproven suspicion, style, residual risk.
Severity: P1 breaks data, security or the main flow; P2 breaks documented behaviour in a realistic case; a corner case that needs a contrived input is P3. Finding nothing is a valid result.

Format: Markdown, at most 600 words, written so it can be posted on the PR as is. No local paths outside the repo, no model names except in the first line.
Sections after the first line: "Scope", "Verification" (commands and results), "Needs fix", "Should fix", "Notes".
Last line exactly `ship` or `fix first`. `fix first` only when a Needs-fix finding exists.
```

## Delta review after a fix round

Use the original reviewer conversation’s latest handle and the effort selected in step 4.

```markdown
First line of your answer: name the model that is actually answering.

Your earlier review is <previous review file>. The implementer added commits; see `git -C <worktree> diff <reviewed-sha>..HEAD`.
Mark each earlier Needs-fix finding `resolved` or `open`, with evidence from a command you ran.
Look only for new Needs-fix defects that these commits caused. Do not reopen settled code.
Rerun only the tests the fix commits touch, then <test command> once.
Same format and groups as before. Last line exactly `ship` or `fix first`.
```
