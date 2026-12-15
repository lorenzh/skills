# CI for the reviewed commit

Read this when step 2 starts. Record hosted CI evidence for the reviewed head and any gaps in required checks.

## 1. Find a run for the head sha

Use matching evidence already supplied by the check owner. Otherwise, try the documented lookup even if the local branch has no upstream. If it fails, record the error line and "not available".

- GitHub Actions: `gh run list --commit <head_sha> --json databaseId,status,conclusion,headSha,name` and, for an existing PR, `gh pr checks <pr>`.
- Azure Pipelines: `az pipelines runs list --query "[?sourceVersion=='<head_sha>']"`.
- Other CI: use the CLI or API the repo documents. Record an unavailable lookup if the project provides neither.

Accept a run only when its head sha equals the full head sha. A pull-request run on a merge ref reports the PR head sha; record both shas if they differ.
Done when the run id, its sha and the label SAME or DIFFERENT are written down, or "no run" is, or the quoted error line of the failed command is.

## 2. Decide

- Finished run, same sha: get the result, job table, failed logs and reports from the existing run.
- Running or queued: review meanwhile. If waiting for a result, stop at `ci-local-minutes` or the shorter project budget. Report `PENDING` if still unfinished.
- No matching run: write "no run", DIFFERENT, or "not available" as observed. If CI is planned, including CI deferred until a draft is ready, also mark its result `PENDING`.
- Failed infrastructure job or hosted timeout: record the observed failure and any gate it leaves incomplete. Leave rerun decisions to the authorized check owner under project policy.

Collect the result without triggering CI or substituting a local CI suite for any of these states.

## 3. Select focused proofs

- Use the project's check plan. Assign each needed check one owner and execution location. Reuse evidence when its scope and inputs match, even across review roles or checkpoints.
- Run a local check only when the user or project policy authorizes it and its proof is missing or invalidated. Use the smallest relevant test, including an explicitly required focused local target.
- Use fast unit or static checks first, then the smallest real boundary probe needed. Leave full acceptance runs to their named gate. Capture a focused baseline only when a required comparison lacks matching evidence.
- Use documented timings to set each command's budget. If an otherwise cheap command has unknown duration, start with a small probe under a hard time limit.
- Check that the working tree is clean and matches the head before executing proofs against it. Run only on an isolated local instance. Exclude deploy, publish, release and secret-dependent steps.

Done when each proof records its command, budget, result, elapsed time and inputs that invalidate it. Record gaps under Not checked. A skipped or narrower check leaves the broader required gate open.

## 4. Evaluate before the report

Do this after the review work and before step 5 writes anything.

- Red branch check: a needs-fix finding when it proves a branch defect. Use the failing step's log excerpt with the run id, at most 15 lines, step name in the first line.
- Compare against matching merge-base evidence when needed. The same failure on the base is legacy. A failed required check still blocks handoff unless project policy establishes that the gate is satisfied.
- Required final CI pending, unavailable or otherwise incomplete: list the unmet gate under Not checked. If the gate is due at this review, also list it under Blocking. Final handoff requires all final gates.
- Reports (test counts, lint, coverage drop, code-scanning alerts for this sha): a new alert or a coverage drop is a finding at the level its effect earns. A report without a visible effect is nothing.
- A green run that never runs the changed code: mark the criteria it cannot observe `[CODE-ONLY]` and list it under Not checked. It is a finding only where it hides changed behaviour no other finding covers.
- Green run: no log excerpt. Show the job table and one Reports line.
- Before pasting any log, check it for secrets, tokens, private hostnames and machine paths.

Done when the report data holds the source, run id and sha when available, result or gap, job table, Reports line and any red-job excerpt.
