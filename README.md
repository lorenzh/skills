# skills

Agent skills for coding agents: Claude Code, Codex, Cursor, GitHub Copilot, Gemini CLI and any other agent that reads the open [Agent Skills](https://agentskills.io) format.

A skill is a folder with a `SKILL.md` file. It teaches an agent one workflow, step by step, and can bring scripts and reference files with it. The agent loads a skill only when a task needs it.

## Development stack

Start with `dev` for a code change. Use `architect` to decide how to structure it and `impact` to trace affected callers. Use `simplify` to remove complexity from existing code. Use `review` to find defects in a diff. Choose `debug` to investigate a failure or `verify` to check a claim about an existing implementation. [Install the development collection](skills/development/README.md) separately or use the full plugin.

## Skills

| Category | Skill | What it does |
|---|---|---|
| development | [dev](skills/development/dev/SKILL.md) | Traces code, implements features, fixes bugs and refactors existing behavior. |
| development | [architect](skills/development/architect/SKILL.md) | Compares designs and identifies who owns data and operations. |
| development | [impact](skills/development/impact/SKILL.md) | Traces a change to affected consumers and identifies focused checks. |
| development | [simplify](skills/development/simplify/SKILL.md) | Removes unnecessary state and indirection while preserving behavior. |
| development | [review](skills/development/review/SKILL.md) | Finds concrete regressions and missed requirements in a code change. |
| development | [debug](skills/development/debug/SKILL.md) | Reproduces failures and tests competing explanations. |
| development | [verify](skills/development/verify/SKILL.md) | Checks user-visible behavior against a requirement and reports evidence gaps. |
| research | [researching-with-two-models](skills/research/researching-with-two-models/SKILL.md) | Has two researchers from different model families answer one brief, checks each disagreement against primary sources, and writes one report. |
| research | [reviewing-specs](skills/research/reviewing-specs/SKILL.md) | Reviews a spec or design doc with parallel role subagents (architecture, security, operations, data, product, testability, pre-mortem, similar systems, current design), has an independent agent cross-check the strong findings, and writes one merged report. On request, works findings into the spec with backups and bounded cross-family verification. |
| agents | [writing-skills](skills/agents/writing-skills/SKILL.md) | Creates and simplifies reusable agent instructions. |
| agents | [evaluating-skills](skills/agents/evaluating-skills/SKILL.md) | Tests skill selection and compares outcomes with a baseline. |
| agents | [competing-implementations](skills/agents/competing-implementations/SKILL.md) | Runs two implementations of one brief, compares blind diffs, and ships the reviewed winner. |
| agents | [reviewing-across-families](skills/agents/reviewing-across-families/SKILL.md) | Runs a review loop where a model of another family reviews an agent's change, the implementer fixes, and the orchestrating session ships the PR. |
| agents | [reviewing-changes](skills/agents/reviewing-changes/SKILL.md) | Reviews a diff, branch or PR and writes one short report: every finding proven, the CI result of the reviewed commit, acceptance criteria checked, and a verdict. |
| agents | [dispatching-codex](skills/agents/dispatching-codex/SKILL.md) | Starts `codex exec` runs so the completion notice means Codex finished, checks each run's answer file, process and runtime model, and runs parallel jobs without `nohup` wrappers. |
| git | [creating-worktrees](skills/git/creating-worktrees/SKILL.md) | Sets up git worktrees that are really isolated: in-repo placement, dependencies installed and resolving inside the worktree, local files copied only with consent, and safe cleanup. |
| git | [extracting-repos-from-monorepo](skills/git/extracting-repos-from-monorepo/SKILL.md) | Moves packages out of a monorepo into their own repository with history through a rerunnable `git filter-repo` script, prepares registry access, and switches the monorepo to the published versions. |
| terminal | [driving-terminal-apps](skills/terminal/driving-terminal-apps/SKILL.md) | Drives, tests, screenshots and records terminal apps (CLIs, TUIs, REPLs) through tmux, like a person at the keyboard. |
| agents | [suggesting-skills](skills/agents/suggesting-skills/SKILL.md) | Reviews the current session for repeated workflows and hard-won fixes, checks them against existing skills, and offers a ranked list of new skills or updates. Creates nothing without consent. |
| agents | [orchestrating-agents](skills/agents/orchestrating-agents/SKILL.md) | Runs the session as a tool-agnostic orchestrator: routes each task inline or to an agent by who located the change, briefs self-contained agents that each work in their own worktree, dispatches through the tool the user's instruction files name, with models chosen by their router or rule or by judgment from the live list, has the other model family verify, relays decision-ready summaries, and takes no outward-facing action without the user's OK. |
| agents | [preparing-issue-pipelines](skills/agents/preparing-issue-pipelines/SKILL.md) | Prepares a milestone's dependent GitHub issues for an agent pipeline: orders them, has models of two or more families agree the contracts between them in bounded rounds, then reviews the result blind and checks its feasibility against `origin/main`, and posts one contract comment per issue after the user's OK. |
| shipping | [cutting-releases](skills/shipping/cutting-releases/SKILL.md) | Takes a release from version bump through tag, workflow and registry to a back-merge into main and a verified installed version, following the project's release document. |
| shipping | [retargeting-stacked-prs](skills/shipping/retargeting-stacked-prs/SKILL.md) | Checks whether a PR stack is ready, merges it as a native GitHub stack or retargets each PR onto main after its base merges, and gets fresh CI on every head. |
| shipping | [waiting-for-ci](skills/shipping/waiting-for-ci/SKILL.md) | Waits on CI runs, PR checks, registries and background processes with commands that end on their own, bounded polls, state checks instead of guesses, and a diagnosis for failed checks. |
| agents | [running-issue-pipelines](skills/agents/running-issue-pipelines/SKILL.md) | Runs a set of GitHub issues to merged PRs: dependency waves, one worktree, spec file and implementer per issue, a review by the other model family with bounded fix rounds, the PR opened by the orchestrator, implementers that start on an economical model and escalate by review findings, and a merge script that lands one PR per base at a time. |
| shipping | [landing-parallel-prs](skills/shipping/landing-parallel-prs/SKILL.md) | Merges a batch of PRs that edit the same lines one at a time, updating each from main right before its merge, with the user's OK for every merge. |
| github | [triaging-issues](skills/github/triaging-issues/SKILL.md) | Checks every open issue against the current code with cited evidence, plus milestone fit, type labels, priority and ordering conflicts; reports one table and changes nothing on GitHub until the user approves. |
| github | [reproducing-bugs](skills/github/reproducing-bugs/SKILL.md) | Reproduces reported bugs of terminal apps in a real run on a clean checkout of the default branch, judges only text the app drew, and records reproduced, not reproduced or not run in the issue after a privacy check. |
| github | [planning-milestones](skills/github/planning-milestones/SKILL.md) | Plans which open issue ships in which release: groups by shared files and dependencies, orders by severity, spreads count and size evenly, marks owner-blocked items, and applies milestones only after the owner approves one table. |
| github | [filing-issues](skills/github/filing-issues/SKILL.md) | Files one GitHub issue with a duplicate check, claims verified against the default branch, acceptance criteria, a milestone chosen by its rule, labels from the repo and cross-links, created through the REST API. |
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
- creating-worktrees.create-command: `git worktree add -b <branch> .worktrees/<branch> [base]`
```

Keep credentials out of instruction files. A configured command still requires permission to run.

## Requirements per skill

| Skill | Needs |
|---|---|
| researching-with-two-models | Two agent runtimes of different model families, for example a pinned Claude subagent and the `codex` CLI. |
| reviewing-specs | An agent runtime that can start parallel subagents; one of them with web access for the comparison role. A second model family is optional for review and required for requested spec edits. |
| dev, architect, impact, simplify, review, debug, verify | The target project’s own tools. The bundled evaluation fixtures use Node.js 18+. |
| writing-skills | Node.js 18+ for repo tooling. |
| evaluating-skills | Fresh agent sessions for behavioral comparisons. |
| competing-implementations | Model router (such as Spatz), two implementer workers, one reviewer, `git`, Node.js 18+ for blind packets, and a PR CLI for publishing. |
| reviewing-across-families | Two agent runtimes of different model families (for example a Claude harness and Codex CLI). For shipping: Node.js 18+, `git` and `gh`. |
| reviewing-changes | `git`. For CI results: `gh` (GitHub) or `az` (Azure Pipelines). Node.js 18+ for the template drift test. Use a strong model as reviewer: small models do not load the skill reliably. |
| dispatching-codex | Codex CLI, authenticated. |
| creating-worktrees | Node.js 18+ and `git`. Uses the package managers the repo already uses. |
| extracting-repos-from-monorepo | `git`, `git filter-repo`, the workspace's package manager. |
| driving-terminal-apps | Node.js 18+ and `tmux`. For recordings: `asciinema` and `agg`. For PNG and MP4: `ffmpeg` (without it, the skill makes GIFs). |
| suggesting-skills | Nothing. Creating a chosen skill uses a skill-authoring skill such as `writing-skills`. |
| orchestrating-agents | A dispatch tool that starts parallel background agents with an explicit model and effort, named with its skill in the user's instruction files (AGENTS.md or similar). Optional: a model router or a model-choice rule named there; without one, the orchestrator chooses by judgment from the tool's live model list. Models of two families for verified completion; with one family, changes are reported as unverified. Optional: `gh` for pull request work. |
| preparing-issue-pipelines | `gh`, `git`. Agent runtimes of at least two model families that can start fresh read-only sessions. Hands over to `running-issue-pipelines`; milestone scope comes from `planning-milestones`. |
| cutting-releases | `gh`, `git`. Registry CLI for the package (for example `npm`). |
| retargeting-stacked-prs | `gh`, `git`. Optional for native GitHub stacks: the `gh stack` extension (`gh extension install github/gh-stack`). |
| waiting-for-ci | `gh` for CI waits. |
| landing-parallel-prs | `gh`, `git`. |
| running-issue-pipelines | `gh`, `git`, Node.js 18+ for the merge script. An agent runtime that can start background agents with an explicit model and effort and send them follow-ups, with models of two families (for example harness subagents and a dispatch CLI such as Taube). |
| triaging-issues | `gh`, `git`. |
| reproducing-bugs | `gh`, `git`, `tmux`, Node.js 18+; builds on `driving-terminal-apps` and `triaging-issues`. |
| planning-milestones | `gh`, `git`. Verdicts come from `triaging-issues`. |
| filing-issues | `gh`, `git`. |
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
