---
name: preparing-issue-pipelines
description: Agree implementation contracts for dependent GitHub issues with multiple model families before parallel work. Use roadmap for backlog ordering and issue for a single ticket.
---

# Preparing Issue Pipelines

Development and delivery skills referenced here are available separately in [Collie](https://github.com/lorenzh/collie). If a helper is absent, apply the check directly.

Prepare a short contract for each dependent issue in the selected batch. Keep drafts local until posting is authorized.

**Agreement is not proof: after the models agree, fresh sessions review the result blind and check it against `origin/main`. Both found defects the agreement rounds missed.**

## Settings

| Setting | Controls | Allowed values | Default |
|---|---|---|---|
| models | Strong models for the blind review and the feasibility check (steps 4–5), with effort, per family | comma-separated `<model>:<effort>`, at least two families | ask the user; offer the newest reachable model of each family at high effort |
| draft-models | Economical models for the analysis and the agreement rounds (steps 2–3) | comma-separated `<model>:<effort>`, at least two families, or `same` | ask the user; offer a smaller reachable model of each family at medium effort |
| dispatch | How model agents are started | `subagents`, a dispatch CLI name, or `mixed` | `mixed`: own family as subagent, other families through their CLI |
| max-rounds | Agreement rounds after the first analysis | positive whole number | 4 |
| review-rounds | Fix-and-recheck rounds per blind check (step 4 and step 5 each) | positive whole number | 3 |
| comment-headings | Headings of the two issue comments | `<contract heading>\|<changes heading>` | `Contract and decisions for <batch>\|Changes after the feasibility check` |

Scope: this skill writes no code. Model agents are read-only: no file edits, no issue changes, no other agents.
Only the orchestrator merges drafts and, after the user's OK in step 6, posts comments. Never edit an issue body.
Reuse the selected scope and order. Use `roadmap` if sequencing is unresolved and `triage` for disputed issue status. A batch can be an ordered queue, a release or a milestone. Use its name for the batch placeholder. Never require a milestone.
For a deep multi-role review of one spec, use a spec-review skill (for example `reviewing-specs`). For one open design question, use a two-model research skill (for example `researching-with-two-models`).

Rules for every brief in steps 2–5:
- One brief file per round in the work folder. Every model gets the same file.
- The first brief a session gets holds the full text of every issue and its comments, not only numbers. Follow-up briefs to a session that has them (later agreement rounds, rechecks in the same conversation) do not repeat them. Name issues as `<repo>#<n>`, where `<repo>` is the full `owner/name` and `<n>` is the issue number.
- Send each recheck only to models that reported a finding or blocker. Send it as a follow-up in their own conversation when the dispatch tool allows it. A model whose last line was `ready` or `feasible` is done.
- The brief names the `origin/main` SHA per repo. If `origin/main` moved since step 1, record the new SHA and say so.
- Agents read code only with `git show origin/main:<path>`, `git grep <pattern> origin/main` and `git ls-tree -r origin/main`. Local working trees can be stale. Every claim about code cites `file:line`.
- The first line asks the model to name itself. Record the model from runtime evidence (CLI log, dispatch result, pinned agent), never from the answer text.

## 1. Load the issues and order them

Read [references/settings.md](references/settings.md) and print one `settings:` line per setting.
If `models` or `draft-models` covers fewer than two reachable families, tell the user and ask how to proceed.
Create `<scratch>/<batch>-prep/`. In each repo run `git fetch origin` and record the `origin/main` SHA.
Save each issue with `gh issue view <n> --repo <repo> --json number,title,body,comments,labels,milestone` to `issues/<repo>#<n>.json`. Use the full repository name, for example `example/api#42`. Create the parent directory `issues/example/` before saving `issues/example/api#42.json`.
Order the issues by stated dependencies, then by shared files: issues that touch the same files go one after another.
If the dependencies form a cycle, stop and show the cycle to the user.
Split the issues into groups: issues joined by a dependency or shared files form one group. Steps 2–3 run per group, in parallel. Contracts between groups go into one extra, small cross-group draft.
An issue with no dependency and no shared file skips steps 2–3; it goes to step 4 with a contract comment that holds only its decisions and corrected references.
Done when the settings lines are printed, `issues/` holds every issue, and `order.md` holds the SHAs, the planned order and the groups.

## 2. Analyse independently and merge a first draft

If available, use `architect` to resolve unclear ownership and `impact` to identify callers that must migrate together. Share the resulting evidence with the reviewers.

Fill [templates/analysis-brief.md.tmpl](templates/analysis-brief.md.tmpl) as `round1.md`. List one contract per dependent pair: shared fields, formats, flags, defaults, owner and consumers.
Send `round1.md` to every `draft-models` model in parallel; save each answer as `round1-<model>.md`.
The orchestrator, a strong model, merges the answers into `contracts.v1.md`. It checks each claim it adopts against `origin/main` and decides every open question with a one-line reason, so the rounds start from few open points. Use [templates/contracts-draft.md.tmpl](templates/contracts-draft.md.tmpl). Every contract names the one issue that owns it.
Done when `contracts.v1.md` has an owner per contract, an "Already in the code" list, per-issue decisions and an order line.

## 3. Run agreement rounds

Run at most `max-rounds` rounds with the `draft-models`. Each round: fill [templates/agreement-brief.md.tmpl](templates/agreement-brief.md.tmpl) as `round<N>.md` with draft v<N-1> and its change list.
Each model answers `AGREE`, or `OBJECT` with points that show a concrete failure, replacement wording and `file:line`.
An objection counts only if the text as written breaks an implementation or a consuming issue. Preferences and clarifications go to a notes list and do not start a round.
The orchestrator decides matters of taste itself, with a one-line reason, instead of a vote or another round.
Freeze every section all models agreed to. Objections may address only text changed since the last round. Only the orchestrator reopens a frozen section, with proof that it breaks an implementation.
From the second round on, send only the changed clauses with their section names, lower the word cap, and ask only the models that objected.
All models confirm the final version with a one-word `AGREE`.
Count the accepted objections per round in `rounds.md`. If the count did not fall for two rounds in a row, stop early.
On an early stop or at the cap, give the user the open points with each model's position. Continue only after the user decides on each.
Done when every model answered `AGREE` to the same version, or the user decided every open point, and `contracts.md` holds the result.

## 4. Review blind

Write one comment per issue from the agreed draft with [templates/issue-comments.md.tmpl](templates/issue-comments.md.tmpl).
Start fresh sessions of the `models` (strong models). Fill [templates/blind-review-brief.md.tmpl](templates/blind-review-brief.md.tmpl) as `blind.md`: the prepared comments plus the original issue texts, no earlier rounds.
Fix every "Needs fix" finding in the comments. Then run at most `review-rounds` rechecks: each model checks its own findings and the fixes, nothing else.
If the cap is reached with findings open, stop and give them to the user. Continue only after the user decides on each.
Done when every model's last line is `ready`, or the user has decided on each open finding.

## 5. Check feasibility against the code

Start fresh sessions again. Fill [templates/feasibility-brief.md.tmpl](templates/feasibility-brief.md.tmpl) as `feas.md`: the comments plus the issue texts.
Each model checks the code hooks, the external behaviour the spec assumes, testability, hidden cost and the order.
Fix each blocker in the comments, then run at most `review-rounds` rechecks with the same rules as step 4. A recheck also checks owner and consumer fit of each changed rule.
Write a per-issue change list for every comment the fixes changed. Collect the accepted risks and the "Not verified" items for step 6.
If the cap is reached with blockers open, stop and give them to the user. Continue only after the user decides on each.
Done when every model's last line is `feasible`, or the user has decided on each open blocker.

## 6. Get the user's OK and post the comments

Show the user, before any post: the order, the trade-offs, open points, accepted risks, "Not verified" items and the comment list.
A trade-off is any decision that weakens security, privacy, compatibility or existing behaviour, or that the models decided by majority. Name each one with its reason.
If a privacy-check skill or tool is available, run it on the comments.
After the user's OK, post the contract comment on each issue with `gh issue comment <n> --repo <repo> --body-file <file>`. It states that it adds to the body and wins where they differ.
If a contract comment was posted before step 5 changed it, edit that own comment and post the changes comment with the step 5 change list.
Done when each issue has its contract comment, each edited contract comment has a changes comment, and the user has the comment URLs.

## 7. Hand over

Report the order, the rounds each phase needed, the runtime model of every agent, the trade-offs, accepted risks and "Not verified" items.
Name the next step: run the issues in order with an issue-pipeline skill or tool (for example `running-issue-pipelines`). Its briefs must say that the posted comments win over the issue body.
Done when the user has the report and the next step.

## Example

Input: "Prepare the 0.5.0 issues for the agent pipeline", 14 issues in two repos.
Action: economical models of three families agree after 3 rounds; the blind review still finds 11 defects, the feasibility check 2 blockers in a dependency's real behaviour.
Result: 14 contract comments, a changes comment on each issue the fixes touched, and a trade-off list the user approved.

## References and templates

- Read [references/settings.md](references/settings.md) when step 1 starts.
- Fill [templates/analysis-brief.md.tmpl](templates/analysis-brief.md.tmpl) in step 2.
- Use [templates/contracts-draft.md.tmpl](templates/contracts-draft.md.tmpl) when step 2 merges the first draft.
- Fill [templates/agreement-brief.md.tmpl](templates/agreement-brief.md.tmpl) for each round of step 3.
- Use [templates/issue-comments.md.tmpl](templates/issue-comments.md.tmpl) when step 4 writes and step 6 posts the comments.
- Fill [templates/blind-review-brief.md.tmpl](templates/blind-review-brief.md.tmpl) in step 4.
- Fill [templates/feasibility-brief.md.tmpl](templates/feasibility-brief.md.tmpl) in step 5.
