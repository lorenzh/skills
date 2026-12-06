# Dispatch notes

Tool-specific behaviour for the `dispatch` setting. Read the section for the surface in use.

## Any surface

- Start each agent with an explicit model and effort. Read the model from the tool's own record of the run, not from the agent's first line.
- A follow-up (fix round, delta review, "keep polling") goes into the same conversation, so the agent keeps its context. Start a new agent only when the old conversation is gone; then give it the full brief again.
- Stop an agent with the tool's stop command or by its PID (`kill <pid>`). Never stop it with `pkill -f '<pattern>'` from a command that contains that pattern: the pattern matches your own shell and kills it.
- If an agent's turn ended without the last line its brief requires, it is not done. Send a follow-up that asks for the missing step and the last line.

## Harness subagents (`dispatch: harness`)

- Start each agent in the background. Pass model and effort explicitly; do not let them inherit.
- Send follow-ups with the harness's message tool to the same agent ID.

## Taube CLI (`dispatch: taube`)

If `taube` is not on PATH, run it with `npx --yes @losoft/taube@latest`.

Start a new agent detached, with a request ID per issue and role:

```sh
taube dispatch <target> --detach --request-id impl-<n> --model <model> --effort <effort> \
  --cwd <worktree> --prompt-file <brief> --output json 2> <scratch>/pipeline/impl-<n>.err
```

Wait for one or more agents and collect the result:

```sh
taube sessions wait --request-id impl-<n> --include-final-response --timeout-ms <ms> > <scratch>/pipeline/wait.json
```

Read the model from `selection.confirmed` in the JSON. Adapters write noisy stack traces to stderr even when a run succeeds, so send stderr to a file and judge by the JSON `status` and `exitCode`.

Follow-ups: `taube dispatch --session <id>` rejects `--detach` and `--request-id` with "Use launch options only when starting a new conversation." Run the follow-up in the foreground, inside a background shell of your harness:

```sh
taube dispatch --session <id> --prompt-file <follow-up> --output json > <scratch>/pipeline/<name>.json 2> <scratch>/pipeline/<name>.err
```

The JSON holds a new `sessionId` and `resumedFromSessionId`; store the new ID in the state file for the next follow-up.

Stop an agent with `taube sessions stop <id>`.
