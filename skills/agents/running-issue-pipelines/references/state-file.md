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
      "agents": {"implementer": "<session id>", "reviewer": "<session id>", "diagnosis": "<session id>"},
      "complexity": "<low, medium or high>",
      "complexityReason": "<scope evidence from spec and code>",
      "startModel": "<implementer model at dispatch>",
      "escalated": false,
      "openFindings": [],
      "dispatches": [],
      "models": {"implementer": "<recorded model>", "reviewer": "<recorded model>", "diagnosis": "<recorded model>"},
      "note": "<one line: what happens next or why blocked>",
      "updatedAt": "<ISO time>"
    }
  ]
}
```

Append a dispatch entry per turn with role, round, model, selected effort, reason, returned handle and token counts when the dispatch tool reports them. `openFindings` holds the count of open Needs-fix findings after each review, so step 4 can stop when it does not fall. Keep the first entry for each role and update `agents` with its latest handle. Record the retained conversation ID and parent handle when exposed. If a desired increase is unavailable, record the inherited effort and limitation.

Stages, in order: `waiting` (dependencies not done), `implementing`, `review`, `fix`, `pr-ci` (PR open, before the merge script), `merge`, `done`. `blocked` can follow any stage; its `note` names the reason. If the user works in another language, the dashboard may show translated stage names, for example `wartet` for `waiting`; keep the English names in the file.

## Dashboard

Only if the `dashboard` setting is `on`.

- Render the dashboard from the state file after each write: one row per task with id, title, stage, fix round, PR link, verdict, note and time.
- Never write placeholder, sample or example rows. A field the state file does not have stays empty. A dashboard with invented rows looked real to its readers in a measured run.
- If the dashboard lives in a shared document or page, the first write happens only after the state file exists with real issues.
- If a dashboard write fails, keep running the pipeline and report the failure once; the state file stays correct.
