# CI failure brief

Fill every `<placeholder>` and dispatch it to the `diagnosis` role when the merge script ends with `ci failed`. It reads logs only; it does not change code or merge.

```markdown
First line of your answer: name the model that is actually answering.

# Diagnose the failed CI of <owner>/<repo>#<pr>

Required checks failed on head `<head-sha>`: <failed check names from the merge script>. Use the `gh` CLI only. Do not change code, push, merge or touch other pull requests.

1. Find the failed runs: `gh pr checks <pr> --repo <owner>/<repo> --required`.
2. Read only the last 80 lines of each failed job: `gh run view <run-id> --repo <owner>/<repo> --log-failed | tail -80`.
3. A clear infrastructure failure (network error, lost runner, registry timeout) gets one rerun: `gh run rerun <run-id> --repo <owner>/<repo> --failed`. Do not wait for it.

Report in at most 120 words: each failed check, the cause in one line, the decisive log excerpt (at most 10 lines), and whether you reran it.
Last line exactly `rerun` (infrastructure, rerun started) or `code` (the change or its tests fail).
```
