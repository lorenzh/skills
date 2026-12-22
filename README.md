# skills

Agent skills for coding agents: Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and any other agent that reads the open [Agent Skills](https://agentskills.io) format.

A skill is a folder with a `SKILL.md` file. It teaches an agent one workflow, step by step, and can bring scripts and reference files with it. The agent loads a skill only when a task needs it.

## Collie Stack

Start with [collie](skills/development/collie/SKILL.md) and describe what you want in your own words. For help getting started, ask [collie-help](skills/development/collie-help/SKILL.md). You can also use any specialist directly.

Once selected, Collie asks the agent to load `prose` once per conversation when available. It explains the result in everyday language and gives the main benefit and drawback when a decision matters. Ask for technical details whenever you want them.

> Collie, when I put two €4 items in my basket, the total still says €4. Please fix it.

> Collie-help, how can I ask for a check without changing any code?

To install just Collie Stack from this checkout, run the following command at the repository root.

```sh
npx skills add ./ --skill collie collie-help collie-setup project-setup assess issue triage roadmap dev orchestrate worktrees architect impact audit refactor simplify review debug verify prose docs commit pr ship
```

The full plugin includes the stack. The [development collection](skills/development/README.md) includes both entry points and the coding skills. The smaller collection omits product planning, commits, pull requests and shipping.

### Preparing a repository

Ask [project-setup](skills/development/project-setup/SKILL.md) to check whether an agent can make and test a first change. Ask for a readiness check to leave files untouched or request setup to fill gaps in the project guidelines.

### Isolating work

[worktrees](skills/development/worktrees/SKILL.md) replaces `creating-worktrees`. Ask `project-setup` to record one policy in the project rules.

- `worktrees.mode: parallel` (default) gives concurrent writers and competing implementations separate checkouts. Solo work can stay in place.
- `worktrees.mode: always` keeps the primary checkout untouched even for small edits. Each new checkout may need a dependency install.

Read-only checks need no new worktree. Once work is complete and its push is verified, Collie removes its own clean temporary checkout. It keeps branches and reports any checkout left for safety.

### Starting Collie automatically

After installing the stack, open the target project and ask [collie-setup](skills/development/collie-setup/SKILL.md) to enable automatic activation. This saves you from having to remember the name. A shared project rule can also affect teammates.

> Collie-setup, show me what you would change in this project. Leave files alone for now.

> Collie-setup, enable automatic activation here.

To remove the rule, select `collie-setup` explicitly. A general request to remove a rule can bypass the skill. Check the proposed change if you customized the rule.

> Collie-setup, remove only the unchanged rule you added. Keep my own instructions.

To skip setup, address Collie by name. To set up Codex manually, add the following block to the target project's `AGENTS.md`.

```text
<!-- collie-setup:start -->
For a new software project, an app idea or an unclear development task, read the installed collie skill before answering, even if the user does not name it. For questions about using Collie, read collie-help instead. Skip this rule for unrelated requests.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

For teams that want the development workflow on every source change, add this optional rule separately to the project instructions. It adds context even for small fixes. Keep it outside the managed Collie block so you can change or remove it independently.

```text
For requests to change source code, read the installed dev skill before editing. Skip this step for explanations, reviews and documentation.
```

See the [Claude and Codex benchmark](evals/development/collie/benchmark/README.md) for activation, cost in tokens and task results.

See the [client activation checks](evals/development/collie/clients.md) for what was observed in Claude Code, Codex and Grok.

## Product decisions and issues

Use [assess](skills/product/assess/SKILL.md) when deciding whether an idea is worth building. For example, “Would a scheduled PDF export save enough work to justify maintaining it?” Use [issue](skills/product/issue/SKILL.md) to turn a rough request into a draft or file it when asked. For example, “Draft an issue for the missing weekly totals and flag any open questions.”

Use [triage](skills/product/triage/SKILL.md) to check existing issues against current behavior, prioritize remaining work and flag milestone conflicts. Use [roadmap](skills/product/roadmap/SKILL.md) to sequence work according to the project’s delivery strategy. Without a known strategy it returns an ordered queue.

`issue` replaces `filing-issues`, `triage` replaces `triaging-issues` and `roadmap` replaces `planning-milestones`.

## Writing for users and reviewers

Use `prose` to tighten an existing draft and `docs` to explain a task with a tested example. Use `commit` for one local change and `pr` for the whole branch. Asking for a draft leaves Git and GitHub unchanged.

> Draft a PR that explains what went wrong, what the patch fixes and which checks are still pending.

## Shipping

Use [ship](skills/shipping/ship/SKILL.md) to deliver a specific change or verify what reached users. It follows the project’s release rules and replaces `cutting-releases`. For example, “Check whether the latest deployment serves the approved build and the new report works.”

## Development stack

If you installed individual skills, replace `reviewing-changes` with `review` and `reproducing-bugs` with `debug`. Ask for a formal merge verdict to include CI and acceptance criteria. Ask for live terminal reproduction to check a reported CLI or TUI symptom.

Start with `dev` for a code change. For work with several independent outcomes, `orchestrate` replaces `orchestrating-agents`. It keeps related changes in one session and delegates selectively. Use `architect` to decide how to structure it and `impact` to trace affected callers. Use `audit` to prioritize small improvements and check existing security controls. Use `refactor` to move responsibilities without changing behavior. Use `simplify` to remove complexity from existing code. Use `review` to find defects in a diff. Choose `debug` to investigate a failure or `verify` to check a claim about an existing implementation. [Install the development collection](skills/development/README.md) separately or use the full plugin.

## Skills

| Category | Skill | What it does |
|---|---|---|
| product | [assess](skills/product/assess/SKILL.md) | Weighs user benefit, implementation effort and upkeep against smaller alternatives. |
| product | [issue](skills/product/issue/SKILL.md) | Turns ideas and bug reports into testable drafts, checks for duplicates and files tickets on request. |
| product | [triage](skills/product/triage/SKILL.md) | Checks existing issues against the code, identifies remaining work and recommends priorities. |
| product | [roadmap](skills/product/roadmap/SKILL.md) | Sequences work for continuous deployment, manual promotion, versioned releases, release trains, milestones or hybrid workflows. |
| development | [collie](skills/development/collie/SKILL.md) | Takes a plain-language goal and chooses the next useful step. |
| development | [collie-help](skills/development/collie-help/SKILL.md) | Helps beginners ask for work and find the right skill. |
| development | [collie-setup](skills/development/collie-setup/SKILL.md) | Enables, checks or removes the optional project rule for automatic activation. |
| development | [project-setup](skills/development/project-setup/SKILL.md) | Checks agent readiness and prepares project-specific development guidelines. |
| development | [docs](skills/development/docs/SKILL.md) | Writes and checks guides, READMEs and reference material against actual behavior. |
| development | [prose](skills/development/prose/SKILL.md) | Rewrites wordy text while preserving meaning, limits and evidence. |
| development | [dev](skills/development/dev/SKILL.md) | Traces code, implements features, fixes bugs and refactors existing behavior. |
| development | [orchestrate](skills/development/orchestrate/SKILL.md) | Splits complex implementations into checkable outcomes and coordinates independent work when useful. |
| development | [worktrees](skills/development/worktrees/SKILL.md) | Isolates parallel changes and cleans up finished checkouts after verifying the push. |
| development | [architect](skills/development/architect/SKILL.md) | Compares designs and identifies who owns data and operations. |
| development | [impact](skills/development/impact/SKILL.md) | Traces a change to affected consumers and identifies focused checks. |
| development | [audit](skills/development/audit/SKILL.md) | Assesses code quality and defensive checks, then prioritizes focused refactorings. |
| development | [refactor](skills/development/refactor/SKILL.md) | Moves responsibilities and migrates callers while preserving observable behavior. |
| development | [simplify](skills/development/simplify/SKILL.md) | Removes unnecessary state and indirection while preserving behavior. |
| development | [review](skills/development/review/SKILL.md) | Checks a diff for regressions or prepares a formal merge verdict with CI evidence. |
| development | [debug](skills/development/debug/SKILL.md) | Reproduces failures, including live terminal reports, and tests competing explanations. |
| development | [verify](skills/development/verify/SKILL.md) | Checks user-visible behavior against a requirement and reports evidence gaps. |
| research | [researching-with-two-models](skills/research/researching-with-two-models/SKILL.md) | Has two researchers from different model families answer one brief, checks each disagreement against primary sources, and writes one report. |
| research | [reviewing-specs](skills/research/reviewing-specs/SKILL.md) | Reviews a spec or design doc with parallel role subagents (architecture, security, operations, data, product, testability, pre-mortem, similar systems, current design), has an independent agent cross-check the strong findings, and writes one merged report. On request, works findings into the spec with backups and bounded cross-family verification. |
| agents | [writing-skills](skills/agents/writing-skills/SKILL.md) | Creates and simplifies reusable agent instructions. |
| agents | [evaluating-skills](skills/agents/evaluating-skills/SKILL.md) | Tests skill selection and compares outcomes with a baseline. |
| agents | [competing-implementations](skills/agents/competing-implementations/SKILL.md) | Runs two implementations of one brief, compares blind diffs and optionally ships the reviewed winner. |
| agents | [reviewing-across-families](skills/agents/reviewing-across-families/SKILL.md) | Gets a second model family to review a change. Fixes and PR delivery are optional. |
| agents | [dispatching-codex](skills/agents/dispatching-codex/SKILL.md) | Starts `codex exec` runs so the completion notice means Codex finished, checks each run's answer file, process and runtime model, and runs parallel jobs without `nohup` wrappers. |
| git | [commit](skills/git/commit/SKILL.md) | Drafts a message for the intended diff or creates a requested local commit. |
| git | [extracting-repos-from-monorepo](skills/git/extracting-repos-from-monorepo/SKILL.md) | Moves packages out of a monorepo into their own repository with history through a rerunnable `git filter-repo` script, prepares registry access, and switches the monorepo to the published versions. |
| terminal | [driving-terminal-apps](skills/terminal/driving-terminal-apps/SKILL.md) | Drives, tests, screenshots and records terminal apps (CLIs, TUIs, REPLs) through tmux, like a person at the keyboard. |
| agents | [suggesting-skills](skills/agents/suggesting-skills/SKILL.md) | Reviews the current session for repeated workflows and hard-won fixes, checks them against existing skills, and offers a ranked list of new skills or updates. Creates nothing without consent. |
| agents | [preparing-issue-pipelines](skills/agents/preparing-issue-pipelines/SKILL.md) | Prepares dependent GitHub issues for an agent pipeline: orders them, has models of two or more families agree the contracts between them in bounded rounds, then reviews the result blind and checks its feasibility against `origin/main`, and posts one contract comment per issue after the user's OK. |
| shipping | [ship](skills/shipping/ship/SKILL.md) | Prepares, executes and verifies deployments and package releases. |
| shipping | [retargeting-stacked-prs](skills/shipping/retargeting-stacked-prs/SKILL.md) | Checks whether a PR stack is ready, merges it as a native GitHub stack or retargets each PR onto main after its base merges, and gets fresh CI on every head. |
| shipping | [waiting-for-ci](skills/shipping/waiting-for-ci/SKILL.md) | Waits on CI runs, PR checks, registries and background processes with commands that end on their own, bounded polls, state checks instead of guesses, and a diagnosis for failed checks. |
| agents | [running-issue-pipelines](skills/agents/running-issue-pipelines/SKILL.md) | Runs a set of GitHub issues to merged PRs: dependency waves, one worktree, spec file and implementer per issue, a review by the other model family with bounded fix rounds, the PR opened by the orchestrator, implementers that start on an economical model and escalate by review findings, and a merge script that lands one PR per base at a time. |
| shipping | [landing-parallel-prs](skills/shipping/landing-parallel-prs/SKILL.md) | Merges a batch of PRs that edit the same lines one at a time, updating each from main right before its merge, with the user's OK for every merge. |
| github | [pr](skills/github/pr/SKILL.md) | Drafts a pull request or opens or updates one on request. |
| github | [using-gh-rest](skills/github/using-gh-rest/SKILL.md) | REST fallback when gh porcelain fails with `projectCards` on Projects (classic) data: `gh api` calls for issue and PR work, with a read-back after each write. |

## Install

You need Node.js 18 or later. The [`skills` CLI](https://github.com/vercel-labs/skills) finds the skills in this repo and installs them for the agents on your machine.

```bash
# List the skills in this repo
npx skills add lorenzh/skills --list

# Install one skill
npx skills add lorenzh/skills --skill driving-terminal-apps

# Install all skills
npx skills add lorenzh/skills
```

By default the CLI installs into the current project. Add `-g` to install for your user, in all projects:

```bash
npx skills add lorenzh/skills --skill writing-skills -g
```

Keep installed skills up to date:

```bash
npx skills update
```

To install without the CLI, copy a skill folder into your agent's skills folder, for example `~/.claude/skills/<name>/` for Claude Code.

### Install as a Claude plugin

In Claude Code, add this repo as a plugin marketplace, then install the `lorenzh` plugin. It holds all skills:

```text
/plugin marketplace add lorenzh/skills
/plugin install lorenzh@lorenzh-skills
```

In Claude Desktop, open the Code tab, choose "+" > Plugins > Add plugin and enter `lorenzh/skills`.

The repository updates the plugin version on changes to `main`. Claude Code does not update third-party marketplaces on its own. Turn on auto-update for `lorenzh-skills` under `/plugin` > Marketplaces, or update by hand:

```bash
claude plugin marketplace update lorenzh-skills
claude plugin update lorenzh@lorenzh-skills
```

Then run `/reload-plugins` or start a new session.

### Install as a Codex plugin

With the Codex CLI, add this repo as a plugin marketplace, then install the `lorenzh` plugin. It holds all skills:

```bash
codex plugin marketplace add lorenzh/skills
codex plugin add lorenzh@lorenzh-skills
```

Install either the plugin or the skills through `npx skills add`, not both; otherwise Codex loads every skill twice (bare and as `lorenzh:<name>`).

To use a local clone, run `codex plugin marketplace add ./` in the clone. The install copies the whole checkout, so run it from a clean clone.

Tested with codex-cli 0.162.1.

### Install as a Grok plugin

With Grok, add this repo as a plugin marketplace, then install the `lorenzh` plugin. It holds all skills:

```bash
grok plugin marketplace add lorenzh/skills
grok plugin install lorenzh --trust
```

A local checkout uses the same commands with `./`:

```bash
grok plugin marketplace add ./
grok plugin install lorenzh --trust
```

Grok drops a catalog source of `./`, so the marketplace entry points at `skills/`. That install copies the skills. To install the whole checkout instead, run `grok plugin install . --trust`.

Install either the plugin or the skills through `npx skills add`, not both; otherwise Grok loads every skill twice (bare and as `lorenzh:<name>`).

Tested with grok 1.0.92.

## Customizing a skill

Put local preferences in your user or project instructions. Some existing skills also support named settings. For those skills, use the names and allowed values documented in their Settings section. For example, in `AGENTS.md` or `CLAUDE.md` you can set the worktree command.

```markdown
## Skill settings
- worktrees.create-command: `git worktree add -b <branch> .worktrees/<branch> [base]`
```

Keep credentials out of instruction files. A configured command still requires permission to run.

## Requirements per skill

| Skill | Needs |
|---|---|
| researching-with-two-models | Two agent runtimes of different model families, for example a pinned Claude subagent and the `codex` CLI. |
| reviewing-specs | An agent runtime that can start parallel subagents; one of them with web access for the comparison role. A second model family is optional for review and required for requested spec edits. |
| assess | No required runtime. Use available project evidence. |
| issue | No tools required for drafts. Repository access for verification and an authorized tracker connection for filing. |
| triage | Repository and issue evidence. Authorized tracker access for changes. |
| roadmap | Backlog and available delivery rules. Authorized tracker access for changes. |
| collie-setup | Installed Collie skills and access to the project rules. |
| collie, collie-help | No required runtime. Use available skills and project tools. |
| docs | Access to the project and any tools needed to verify examples. |
| prose | No tools required for supplied text. |
| orchestrate | Works in one session. Parallel delegation needs an authorized agent runtime. |
| project-setup, dev, architect, impact, audit, refactor, simplify, review, debug, verify | The target project’s own tools. The bundled evaluation fixtures use Node.js 18+. |
| review (formal) | Git and the project’s CI tools such as gh or az. |
| debug (live terminal reports) | Git, tmux and Node.js 18+. GitHub operations use gh. |
| writing-skills | Node.js 18+ for repo tooling. |
| evaluating-skills | Fresh agent sessions for behavioral comparisons. |
| competing-implementations | Model router (such as Spatz), two implementer workers, one reviewer, `git`, Node.js 18+ for blind packets, and a PR CLI for publishing. |
| reviewing-across-families | Two agent runtimes of different model families (for example a Claude harness and Codex CLI). For shipping: Node.js 18+, `git` and `gh`. |
| dispatching-codex | Codex CLI, authenticated. |
| worktrees | Node.js 18+ and `git`. Uses the package managers the repo already uses. |
| commit | Git for local changes. A supplied patch is enough for a draft. |
| extracting-repos-from-monorepo | `git`, `git filter-repo`, the workspace's package manager. |
| driving-terminal-apps | Node.js 18+ and `tmux`. For recordings: `asciinema` and `agg`. For PNG and MP4: `ffmpeg` (without it, the skill makes GIFs). |
| suggesting-skills | Nothing. Creating a chosen skill uses a skill-authoring skill such as `writing-skills`. |
| preparing-issue-pipelines | `gh`, `git`. Agent runtimes of at least two model families that can start fresh read-only sessions. Hands over to `running-issue-pipelines`; batch order can come from `roadmap`. |
| ship | Project-specific CI, deployment or registry access. |
| retargeting-stacked-prs | `gh`, `git`. Optional for native GitHub stacks: the `gh stack` extension (`gh extension install github/gh-stack`). |
| waiting-for-ci | `gh` for CI waits. |
| landing-parallel-prs | `gh`, `git`. |
| running-issue-pipelines | `gh`, `git`, Node.js 18+ for the merge script. An agent runtime that can start background agents with an explicit model and effort and send them follow-ups, with models of two families (for example harness subagents and a dispatch CLI such as Taube). |
| pr | Branch evidence for a draft. Authorized forge access for publication. |
| using-gh-rest | `gh`, authenticated. `git` for the `{owner}/{repo}` placeholders. |

## Layout

```
skills/<category>/<name>/   one skill; the CLI installs this folder
  SKILL.md
  references/               optional, read on demand
  scripts/                  optional, Node.js or Python 3, no dependencies
evals/<category>/<name>/    test scenarios per skill; not installed
skills/agents/writing-skills/templates/SKILL.md.tmpl
                            source for new skills
templates/evals/            source for optional evals (--evals)
scripts/                    validator and scaffolder
```

Evals sit outside `skills/`, so an install copies only what the agent reads.

## Contributing

Issues and pull requests are welcome. Follow [writing-skills](skills/agents/writing-skills/SKILL.md), the authoritative authoring guide.

1. Identify the decision or outcome the skill should improve.
2. Scaffold a new skill with `node scripts/new-skill.mjs <category>/<name>`. Add `--evals` for reusable scenarios.
3. Write the instructions and test changed scripts. For behavior and discovery tests, follow [evaluating-skills](skills/agents/evaluating-skills/SKILL.md).
4. Run `node scripts/validate-skills.mjs` and `npm test`. Both must pass.

[AGENTS.md](AGENTS.md) has the repo conventions.

## License

[MIT](LICENSE)
