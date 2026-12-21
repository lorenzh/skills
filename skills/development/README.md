# Development stack

This collection starts empty. Each development skill lives in its own folder here and can be installed independently. Keep shared agent tooling in the agents category.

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

Once the first skill is available, run this from a local checkout to install the development skills for your user.

```sh
npx skills add ./skills/development --skill '*' -g
```

The full lorenzh plugin includes this collection. Choose one installation method to avoid duplicate skills.
