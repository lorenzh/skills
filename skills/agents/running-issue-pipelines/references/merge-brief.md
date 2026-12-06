# Merge brief

Fill every `<placeholder>` and dispatch it to the merge role. Take the merge method, the required checks and the branch rules from the repo's instruction files or its branch protection (`gh api repos/<owner>/<repo>/branches/<base>/protection/required_status_checks`, which may need admin rights).

```markdown
First line of your answer: name the model that is actually answering.

# CI check and merge of <owner>/<repo>#<pr>

You own the CI check and the merge of this one pull request. Use the `gh` CLI only. Do not change code, do not push commits, do not touch other pull requests or branches.

Repo rules: <merge method, for example squash with the PR title as subject>; required checks: <check names>; the branch must be up to date with `<base>` before the merge.

Steps:
1. Run `gh pr view <pr> --repo <owner>/<repo> --json state,mergeStateStatus,mergeable,headRefOid,statusCheckRollup` and `gh pr checks <pr> --repo <owner>/<repo>`.
2. Wait until all checks are finished: poll `gh pr checks` every 60 seconds (`sleep 60` between polls), at most 45 minutes in total. Never use `--watch` without a timeout. Do not end your turn while checks are still running.
3. If a check failed, get the log of the failed job (`gh run view <run-id> --repo <owner>/<repo> --log-failed`, last 80 lines). Rerun only a clear infrastructure failure (network error, lost runner), once, with `gh run rerun <run-id> --failed`, then go back to step 2. Any other failure: stop, do not merge.
4. If the branch is behind `<base>`, run `gh api -X PUT repos/<owner>/<repo>/pulls/<pr>/update-branch` (older `gh` has no `pr update-branch`). Confirm that `headRefOid` changed, then go back to step 2.
5. If all required checks passed on the current head and the branch is up to date, merge exactly that head: `gh pr merge <pr> --repo <owner>/<repo> --<method> --match-head-commit <head-sha>`. Then confirm with `gh pr view <pr> --repo <owner>/<repo> --json state,mergeCommit`.

Report (at most 200 words): each check with its result, any branch update or rerun you did, the failed log excerpt if any, and the final state (merged with the commit SHA, or not merged with the reason).
Last line exactly `merged`, `ci failed` or `blocked`. Use `blocked` for anything that is not a CI failure: merge conflict, missing permission, the 45-minute cap reached.
```
