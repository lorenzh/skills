# Connecting another agent

Use the same suite, fixtures and checks with any local program that can start a fresh agent session. The adapter can be written in any language. It translates one JSON request into the client’s native invocation and returns one JSON object. No SDK or Claude installation is required.

## Run one case

From the repository root, point `--adapter` at a trusted executable file. Keep authentication in the client’s normal local configuration. Only the command line selects the adapter. A suite cannot select a program to run.

```sh
node skills/agents/evaluating-skills/scripts/run.mjs \
  --adapter ./my-agent-adapter --skills-dir .agents/skills \
  --skill skills/agents/evaluating-skills \
  --suite evals/agents/evaluating-skills/evals.json --case 3
```

The runner starts the executable directly in a fresh temporary Git workspace. It inherits the local environment and runs with your permissions. Use a disposable environment for untrusted code. Set `--skills-dir` to the project-relative directory your client discovers. It defaults to `.agents/skills`. Pin a model with `--model` if needed.

## Request on standard input

```json
{"version":1,"prompt":"…","model":null,"write":false,"discovery":false,"skill":".agents/skills/demo/SKILL.md"}
```

1. Read one request. Start a new session in the current directory. Use the requested model or your configured default for `null`. If you cannot enforce the requested permissions, exit nonzero. Disable writes unless `write` is true. Keep external actions and delegation off.
2. Send only `prompt` to the agent. The runner includes instructions for explicit use. For discovery, let the client choose without revealing the skill name. The `skill` path is for observing actual use. A no-skill baseline has `skill: null` and no installed copy. Isolate global skills, memory and previous sessions.
3. Wait for completion. Translate the client's observations into the response below. Send diagnostics to stderr. Exit nonzero on client failure. A failed adapter blocks the trial without falling back to another client.

## Response on standard output

```json
{"client":"my-agent","model":"local-model","answer":"…","loaded":true,"commands":["node --test"],"fresh":510,"cached":80,"output":75,"cost":0.002}
```

- Require a stable `client` identifier using letters, digits, dots, underscores or hyphens and a nonempty `answer`. Report the actual `model` when available.
- Set `loaded` to true only with evidence of a successful invocation or read. Use false for confirmed non-use. Omit it or use null when unknown. Explicit trials require positive evidence. Discovery checks with missing evidence remain ungraded.
- List successful commands only. An empty array confirms none ran. Omit `commands` when unobservable. Omit unavailable metrics. Token counts are uncached input including cache creation, cached input and generated output. Cost is estimated USD.
- The runner computes file changes, trial duration and verdicts. It ignores client-supplied grades. Compare versions using one adapter and model per pair.

## Manual sessions

For a client without an automation interface, copy the case inputs into a clean project and install just the intended skills. Give the agent the request, keep the rubric private and inspect the resulting files and actions. Repeat in a fresh project for the comparison. Record missing evidence explicitly and keep manual results separate from automated reports.
