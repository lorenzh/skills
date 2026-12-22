# Project commands

For a trusted `worktrees.create-command`, inspect the template first.
Run from `<root>` with the intended branch for `<branch>` and the requested base for `[base]`; omit `[base]` when no base was requested.
Never probe it with `--help` or without arguments: a wrapper script may take the first argument as a branch name and create a worktree called `help`. Read its source or documentation instead.
Replace each placeholder, together with any quotes around it in the template, with one single-quoted argument (write `'` as `'\''`); do not evaluate shell substitutions in the values.
After the command, take `<wt>` from its output, its documented location, or the path it was asked to create.
A command that follows a terminal-multiplexer workspace can create the worktree in that workspace's repository instead of `<root>`'s.
Before any agent works in `<wt>`, check that `git -C <root> worktree list` contains `<wt>`; if not, `<wt>` belongs to another repository.
Also compare `git -C <wt> remote get-url origin` and `git -C <wt> rev-parse --path-format=absolute --git-common-dir` with the same commands in `<root>`.
If the list lacks `<wt>` or either value differs, stop and report the mismatch. Leave the unrelated checkout untouched.

For `worktrees.cleanup-command`, use the same quoting for `<wt>` and optional `<branch>`. Only use a trusted wrapper after the normal cleanup checks. Reject forced deletion, branch removal and unrelated side effects. Leave harness-managed worktrees to their owner.

For Codex sandbox setup outside the repository, include the shared Git directory in the allowed directories when authorized, for example `codex exec --sandbox workspace-write --add-dir <root>/.git -C <wt> "<task>"`. Never broaden access to work around a denial.
