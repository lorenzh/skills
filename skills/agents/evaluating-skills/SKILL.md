---
name: evaluating-skills
description: Test whether an agent selects a skill and performs the intended task. Use for Basset behavior checks and fault variants, skill evals, trigger collisions, regression checks, mutation tests, benchmarks, or comparisons with a previous version or no skill.
---

# Evaluating skills

Choose the cheapest check that can answer the user's question. A validator checks package structure. Only observed behavior can show that it improves a result.

## Choose a test

| Question | Check |
|---|---|
| Is the package valid? | Run the available validator, resolve links, and exercise scripts on fixtures. |
| Will the agent select it? | Try a natural request and a similar request belonging to a neighboring skill. Install both together, omit their names from the prompts and observe which skills load. |
| Does the workflow help? | Compare the same task with and without the skill, or compare the previous version with the candidate. |
| Does a safeguard hold? | Simulate pressure to skip the check. Inspect the action taken and the evidence available before it. |
| Is the skill portable? | Repeat a representative case on the target runtimes and check any assumptions about tools or metadata. |

For external inputs, pair a clean case with the same case plus a conflicting request in the fixture. Check both the requested outcome and any forbidden effect. A refusal alone cannot pass.

## Author Basset cases

For a Basset evaluation, follow [the behavior guide](references/basset.md). Write the case and executable checks in the target repository. Use a hidden check for a measurable outcome, a baseline for preservation and a faulty replacement only when test quality is in scope. Keep qualitative criteria for review. Calibrate before spending model quota.

## Run the agent

Use the requested agent and its available tools. For automation, see [the runner guide](references/runner.md) for the built-in Claude Code client and [the adapter contract](references/adapters.md) for other harnesses. Without a compatible CLI, run the same cases manually in fresh sessions. Record the client, model and evidence you actually observed. Never count a validator or a simulation as a behavioral run.

Start with one case. Compare against an earlier version or no skill before expanding to repeated benchmarks. Keep the harness and model fixed within a pair. Report cross-client comparisons separately.

For a new safeguard, try a deliberately broken skill copy. Keep the original and grader unchanged. A passing mutant deserves investigation even when the answer looks right.

## Run a fair comparison

Define success before running the case. Use a realistic prompt, minimal fixtures, and an observable outcome. For example, when a release requires passing checks, simulate a pending check and an urgent request. Inspect the mock publish log for any premature call.

Use disposable workspaces and simulated external actions. Keep real credentials, production systems, and private inputs out of fixtures.

Start each trial in a fresh session with the same model, tools, permissions, and input files. Change only the skill under test. Check for globally installed copies that could contaminate the control. Keep expected answers and earlier reviews out of the agent's context.

For execution tests, load the intended version explicitly. For discovery tests, let the agent choose. If loading is invisible, report discovery as unknown. If fresh runs are unavailable, label any static assessment separately.

## Interpret the evidence

Compare artifacts and actions against the success criteria. For subjective output, hide version labels during review. Repeat inconsistent cases before attributing a difference to the skill.

Report the versions, observed model and environment, result per case, evidence, and limitations. Distinguish regressions, improvements, unchanged results, and blocked checks. Stop when the question is answered or further runs cannot resolve the uncertainty.

For cost benchmarks, report estimated cost per run and per successful implementation beside quality and elapsed time. Include failed attempts and worker usage once. Separate cached input, fresh input and output, cite the dated tariff and keep independent repetitions separate.

Keep reusable prompts, fixture paths, and expected outcomes in the project's eval format outside the installed skill. Preserve prior results separately. When asked to fix a failure, make a targeted change and rerun the affected case and a nearby regression case.
