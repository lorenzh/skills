# Collie Stack development skills

Describe your goal to `collie` or ask `collie-help` for a first example. The [full Collie Stack](../../README.md#collie-stack) adds product planning, commit, pull request and delivery skills.

Use `dev` for implementation. It handles small local edits directly and selects installed specialists as the work unfolds. A change to a shared action can call for `impact` before editing and `review` on the resulting diff. If tests leave a requirement open, `verify` checks the affected interface.

Each skill also works independently. Choose by the result you need.

| Skill | Example request |
|---|---|
| [collie](collie/SKILL.md) | My basket total looks wrong when I add a second item. Can you fix it? |
| [collie-help](collie-help/SKILL.md) | How can I ask Collie to investigate without changing anything? |
| [collie-setup](collie-setup/SKILL.md) | Show me how Collie would start automatically in this project. |
| [project-setup](project-setup/SKILL.md) | Can an agent make and test a first change here? Fill gaps in our project guidelines. |
| [docs](docs/SKILL.md) | Show a new user how to export the example report. |
| [prose](prose/SKILL.md) | Rewrite this announcement in plain language. |
| [dev](dev/SKILL.md) | Add a limit to the task list and keep the existing default. |
| [orchestrate](orchestrate/SKILL.md) | Break down the import and reporting changes and identify what can proceed independently. |
| [worktrees](worktrees/SKILL.md) | Prepare two isolated implementations from the same commit. |
| [architect](architect/SKILL.md) | How can we support polling and push updates without duplicating cache logic? |
| [impact](impact/SKILL.md) | Which callers would break if we changed this return type? |
| [audit](audit/SKILL.md) | Which small refactorings would help most? Check security coverage too. |
| [refactor](refactor/SKILL.md) | Separate pricing rules from invoice rendering without changing totals or output. |
| [simplify](simplify/SKILL.md) | Can we simplify the queue without changing the order or the empty case? |
| [review](review/SKILL.md) | Review this patch for regressions before I merge it. |
| [debug](debug/SKILL.md) | Why do older messages sometimes appear after I switch inboxes? |
| [verify](verify/SKILL.md) | Check whether invalid input produces a nonzero exit code and empty stdout. |

For a behavioral check, start each case from a fresh copy of the files listed in `evals/development/<skill>/evals.json` in the repository. Give the agent only the prompt and fixtures. Compare the observed actions and outputs with the expected result.

For formal merge reports, use the additional cases in [review/formal](../../evals/development/review/formal/evals.json). Live terminal reproduction has [separate scenarios](../../evals/development/debug/terminal/evals.json). Ordinary reviews and debugging do not require these workflows.

## Add a skill

From the repository root, replace NAME with the skill name.

```sh
node scripts/new-skill.mjs development/NAME --evals
```

Omit `--evals` for a skill without reusable scenarios. Complete the generated files, update the skill lists in README.md and AGENTS.md, then run the checks.

```sh
node scripts/validate-skills.mjs
npm test
npx skills add ./skills/development --list
```

## Install the collection

Run this from a local checkout to install the development skills for your user.

```sh
npx skills add ./skills/development --skill '*' -g
```

The full lorenzh plugin includes this collection. Choose one installation method to avoid duplicate skills.
