---
name: cutting-releases
description: Release workflow from version bump to verified install. Use when the user asks to "cut a release", "release x.y.z", "ship a new version" or publish to npm or another registry, or when a release was tagged but the package, the back-merge to main or the installed version still needs checking.
---

# Cutting releases

Take a release from version bump to a published, installed and verified version, with the release branch merged back into main.

**A release is done when the back-merge is merged and the installed version is verified, not when the tag is pushed.**

**Four actions need the user's explicit OK, asked right before each one: merging the release PR, pushing the tag, merging the back-merge PR, and publishing by hand.** Each one changes a shared branch or publishes a version that cannot be reused. A request to "cut a release" starts the workflow; it does not approve these actions. Ask with what will happen (PR number and head SHA, tag name and commit), then wait.

## 0. Read the release document and write the checklist

Look for `RELEASING.md`, a release section in `CONTRIBUTING.md`, or release scripts in the repo. Where it exists, its commands, branch names and order win over the steps below; use these steps for what it leaves out.

Before the first release action, write the release checklist in your task list or notes. Read [references/checklist.md](references/checklist.md) for its format. Add one checkbox for each requirement of the project's document and each step below, with commands and a checkable done condition. Every requirement gets a box, also one already done before this release run; check it with its evidence. A requirement of the project's document is never optional: do it. Never offer skipping it, or a shortcut around it, as a choice.

Two boxes always come before the merge:

- **Docs coverage:** a table with one row for every release-note entry and every existing user-facing feature; one row may cover both. Take the existing features from the CLI help or the changelog. Give the README, the guides and the shipped skills or agent docs separate columns. A CLI or API reference does not count as a guide. Fill every cell with the place that describes it, `gap`, or `n/a` and why the feature does not belong in that document. A bare yes is not a place; name the section or line. "The document does not mention it" is never an `n/a` reason; it is an open gap. A keyword hit is not coverage. For each feature, check the README's feature list and the guide index. A gap from an earlier release is a gap, not a precedent. Fix gaps in a normal PR before the release PR merges, unless the project's document says otherwise.
- **Candidate smoke test:** pack or build the candidate and run it as users do: the main commands and every new command in the notes. If a public contract changed, also test its downstream consumers.

Done when the checklist holds every requirement and step, each with its commands and done condition.

## 1. Bump the version

Run the project's version script (or edit the versions it names), on a branch from the release branch. Check that every manifest shows the new version: `git grep -n '"version"'` or the project's equivalent.

Under 0.x, a breaking change takes a minor bump (0.10.x → 0.11.0); a patch never breaks. Caret ranges then work: `^0.x.y` with x ≥ 1 accepts every later `0.x` patch and no minor. `^0.0.z` accepts only `0.0.z`.

Done when every versioned file shows the new version on the branch.

## 2. Open and merge the release PR

If the release PR is a Changesets "Version packages" PR, read [references/changesets.md](references/changesets.md) for its diff checks. Otherwise, open the PR into the branch named by the release document. Check CI with `gh pr checks <n>`.

If the PR reports no checks, inspect the base branch's protection and applicable rulesets for required status checks. If they require no status checks, skip CI waiting and dispatch, then go to the merge gate below and ask for merge approval at the current PR head SHA.

Push events from `GITHUB_TOKEN` do not start workflow runs. The exceptions include `workflow_dispatch` and `repository_dispatch`. PR runs from workflow-created or updated PRs can require approval. Start existing runs awaiting approval if authorized. See [GitHub's token rules](https://docs.github.com/en/actions/concepts/security/github_token).

If any configured required check never appears, verify that the workflow defines `workflow_dispatch` on the default branch and on the PR head branch. Read the PR number, head branch, and SHA. Dispatch using the workflow's declared inputs. For example, with `pr_number` and `head_sha` inputs:

```sh
gh pr view <n> --json number,headRefName,headRefOid
gh workflow run <wf> --ref <branch> -f pr_number=<n> -f head_sha=<sha>
gh run list --workflow <wf> --branch <branch> --event workflow_dispatch \
  --json databaseId,headSha,status,createdAt
timeout 30m gh run watch <id> --exit-status
```

Record the dispatch time. If the run is absent, repeat the lookup up to six times at five-second intervals. Match `headSha` to the PR head and `createdAt` to the dispatch. Use the dispatch response's run ID when available. Hold the merge if the run is missing, ambiguous, or unsuccessful.

For ordinary CI, use `timeout 30m gh pr checks <n> --watch --fail-fast`. Recheck the PR head and run `gh pr checks <n> --required` when checks are required. If a configured required check is missing, hold the merge even if the dispatch passed. If dispatch is unavailable or cannot satisfy the PR's rules, report the missing check and hold the merge.

**Merge gate:** before you ask for the merge OK, check every before-merge box with evidence from the current head SHA. An unchecked box blocks the merge: report it, and do not ask yet. While any box is open, every report and every merge question shows the full checklist, done and open boxes with their evidence. Show the after-merge steps as boxes too, not as a sentence. Put the list in the message itself; a file path is not enough. If the project has a machine-checked checklist, for example in the release PR body, use it and tick a box only with evidence.

After the gate and applicable checks pass, ask the user to approve the merge at that head SHA. Merge with `gh pr merge <n> --match-head-commit <sha>` using the repository's merge method.

Done when the release PR is merged with the user's OK, given on a fully checked before-merge list.

## 3. Tag and watch the release workflow

Create the tag the way the document says, after the user's OK (by hand, or a workflow does it on merge). Watch the run for this tag, not the latest run of the workflow, which can be an older or unrelated one. Wait for it to appear, then watch it with a deadline:

```bash
sha=$(git rev-parse <tag>^{commit})
for i in $(seq 1 30); do
  id=$(gh run list --workflow <release-workflow> --commit "$sha" --json databaseId -q '.[0].databaseId')
  [ -n "$id" ] && break
  sleep 10
done
[ -n "$id" ] || { echo "no run for $sha"; exit 1; }
timeout 60m gh run watch "$id" --exit-status
```

Before changing a failed PR or rerunning CI, read the raw job log: `gh api repos/{owner}/{repo}/actions/jobs/<job-id>/logs`. Compare the failure with the diff and the same workflow on the default branch. If the default branch fails the same test, report that and leave the PR unchanged. Run the failing test locally 5 times (tunable). For an unrelated failure or a transient timeout/network failure, rerun only failed jobs once with `gh run rerun <run-id> --failed`. Watch with a deadline; report a second failure with its log. If the unrelated test passes, offer a flaky-test issue instead of changing the PR.

If a skill or tool for bounded waits is available, use it. Keep an observable end condition and deadline for every wait. Start long waits through the harness background option, record the job ID and log, and inspect actual state if silent. On timeout, stop dependent work and report the last state. If no available capability can own the wait, name the gap and ask how to proceed.

Done when the release run has passed.

## 4. Wait for the registry

The package can lag behind the workflow. Poll with a limit:

```bash
ok=; last=
for i in $(seq 1 30); do
  last=$(npm view <pkg>@<dist-tag> version 2>/dev/null)
  [ "$last" = "<version>" ] && ok=1 && break
  sleep 20
done
[ -n "$ok" ] || { echo "timeout: <pkg>@<dist-tag> is '$last', want <version>"; exit 1; }
echo ready
```

If a query fails (for example 401 because a subshell got an empty token), do not conclude that the release failed. Confirm with a second method, such as the host's package API or the registry web page, before reporting. Use the registry's own query for other ecosystems (`pip index versions`, `cargo search`). 10 minutes is a tunable default. On a timeout, stop the release here and report the last value seen; the back-merge and install steps assume the version exists.

Done when the loop printed `ready`. A timeout ends the run with the report.

## 5. Merge the release branch back into main

If the release branch is not `main`, open a PR from the release branch into `main`. After its checks pass, ask the user to approve the merge, then merge it. A missed back-merge leaves `main` on the old version, and the next release starts from the wrong number.

Done when the back-merge PR is merged with the user's OK, or the report states that the release branch is `main`.

## 6. Update and verify the installed version

Update the installed copy the way users do (`npm i -g <pkg>@<version>`, `claude plugin update <plugin>`, ...) and check it:

```bash
<cli> --version
```

A running agent session can keep the old plugin's `bin` directory on `PATH`. If `--version` still shows the old version after the update, reload the plugins (Claude Code: `/reload-plugins`) or start a new session, then check again.

Done when `--version` prints the new version.

## 7. Report

```
Release: <version>  tag: <tag>  workflow: <run url> passed
Registry: <pkg>@<dist-tag> = <version>
Back-merge: <PR url> merged | release branch is main
Installed: <cli> --version -> <version>
Checklist: every box checked | <the full list, if a box is open>
```

Done when every line is filled.
