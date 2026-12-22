# Disk full

Many worktrees each hold their own dependency install, so builds can start failing with `ENOSPC` or "No space left on device". Measure before you delete anything:

```bash
df -h <root>
du -sh <root>/.worktrees/* 2>/dev/null | sort -h | tail
du -sh "${TMPDIR:-/tmp}" ~/.bun/install/cache ~/.npm ~/.cache 2>/dev/null
```

Free space in this order, and stop when the build works again:

1. Use `git worktree prune --dry-run` to identify stale entries. Do not remove unrelated entries.
2. Worktrees whose branch is merged (`git branch --merged <main>`): remove each through the cleanup checks in SKILL.md, which check for uncommitted and unpushed work first.
3. Consider package cache cleanup only when authorized. Check whether offline builds depend on those caches.

A directory you did not create, or cannot match to a merged branch or a cache, stays: list it with its size and ask the user. It may hold another session's work.

Done when the build runs again, and the report lists what was removed with the space freed and each directory left for the user to decide.
