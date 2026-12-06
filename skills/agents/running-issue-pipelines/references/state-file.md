# State file and dashboard

## State file

`<scratch>/pipeline/state.json` is the only source of truth for the run. Write it before you tell the user about a stage change, and never from memory of an earlier message. Use the UTC system clock (`date -u`) or the forge event timestamp for every recorded time. Estimated times give dashboard readers a false event history.

```json
{
  "updatedAt": "<ISO time>",
  "tasks": [
    {
      "id": "<repo>#<n>",
      "repo": "<owner>/<repo>",
      "title": "<issue title>",
      "wave": 1,
      "dependsOn": ["<repo>#<m>"],
      "stage": "waiting",
      "fixRound": 0,
      "branch": "<branch>",
      "worktree": "<path>",
      "pr": "<PR URL or empty>",
      "verdict": "<ship, fix first or empty>",
      "agents": {"implementer": "<session id>", "reviewer": "<session id>", "merge": "<session id>"},
      "models": {"implementer": "<recorded model>", "reviewer": "<recorded model>", "merge": "<recorded model>"},
      "note": "<one line: what happens next or why blocked>",
      "updatedAt": "<ISO time>"
    }
  ]
}
```

Stages, in order: `waiting` (dependencies not done), `implementing`, `review`, `fix`, `pr-ci` (PR open, before the merge agent), `merge`, `done`. `blocked` can follow any stage; its `note` names the reason. If the user works in another language, the dashboard may show translated stage names, for example `wartet` for `waiting`; keep the English names in the file.

## Dashboard

Only if the `dashboard` setting is `on`.

- Render the dashboard from the state file after each write: one row per task with id, title, stage, fix round, PR link, verdict, note and time.
- Never write placeholder, sample or example rows. A field the state file does not have stays empty. A dashboard with invented rows looked real to its readers in a measured run.
- If the dashboard lives in a shared document or page, the first write happens only after the state file exists with real issues.
- If a dashboard write fails, keep running the pipeline and report the failure once; the state file stays correct.
