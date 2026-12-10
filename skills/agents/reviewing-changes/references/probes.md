# Probes beyond the code

Read this when step 3 finds a setup, deployment or operations guide, a check added as proof of a fix, or a test double with state a first real run lacks.

## Boundary for every probe

- Run offline with synthetic inputs only: fake addresses, fake users, placeholder secrets.
- Run operator steps only in a throwaway container started with `--network none` from an image that is already local. Never pull an image.
- If no container runtime is installed or access to it is denied, do not run the steps. Write `<probe>: unavailable (no container access)` under Not checked.
- A step that needs a registry, credentials or a real service is not run. Write `not checked: needs <what>` under Not checked and simulate its input locally when you can.
- Stop each probe at the `ci-local-minutes` cap. Write "not finished" under Not checked.
- The repo's own code may still run locally as for any other proof ([evidence.md](evidence.md)).

## Guide

1. Follow the guide line by line as the operator, inside the container.
2. Rebuild exactly what it configures: copied files, flags, headers, start commands.
3. Probe the result with a synthetic request an outsider could send, and with the request the guide expects.

A guide whose rebuilt setup lets the outsider's request through is a finding, even when every test is green.

## A check added as proof of a fix

1. Keep the new check unchanged.
2. Swap in only the state under test from the broken state (merge-base or fix reverted), for example `git show <base>:<path> > <scratch>/old`. A merge-base checkout may lack the new check.
3. Run the check on the broken state, then on the head.

If it passes on both, it proves nothing: that is a finding. The proof form is in [evidence.md](evidence.md).

## First real run

A test double can hold state that a first real run lacks: an existing remote folder, a seeded record, a warm cache.
Note each such difference. If the real tool is available locally, probe the first run with it against an empty synthetic target in the container.
