# Probes beyond the code

Read this when step 3 finds a setup, deployment or operations guide, a check added as proof of a fix, or a test double with state a first real run lacks.

## Boundary for every probe

- Run offline with synthetic inputs only: fake addresses, fake users, placeholder secrets.
- Run every command a probe needs inside one throwaway container: operator steps and repo scripts alike.
- Stage a sanitized copy of the checkout first: no `.env`, keys, tokens or credential files. Mount it read-only; write only to a tmpfs scratch.
- Start the container like this, from an image that is already local:

```sh
docker run --rm --pull=never --network none --user "$(id -u):$(id -g)" -e HOME=/scratch \
  -v <scratch>/stage:/repo:ro --tmpfs /scratch -w /repo <local-image> sh /repo/<probe>.sh
```

- Never use host networking, host namespaces, `--privileged`, added capabilities, a root user (if `id -u` is 0, use `--user 65534`) or a mount of a container socket or of the live checkout.
- Map paths the steps write outside the repo, such as `/etc/...`, into `/scratch`.
- If no container runtime is installed or access to it is denied, do not run the steps. Write `<probe>: unavailable (no container access)` under Not checked.
- A step that needs a registry, credentials or a real service is not run. Write `not checked: needs <what>` under Not checked and simulate its input locally when you can.
- Stop each probe at the `ci-local-minutes` cap. Write "not finished" under Not checked.

## Guide

1. Follow the guide line by line as the operator, inside the container described above.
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
