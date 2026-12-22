# Prepare dependencies

A worktree has tracked files only. Node and Bun resolve a missing `node_modules` by walking up the tree, so `<wt>` without an install silently loads `<root>/node_modules`, installed for another lockfile. Config lookups walk up the same way (tsconfig `extends`, ESLint, Prettier, `.npmrc`, the Cargo workspace root, an activated venv on `PATH`).

Run the check:

```bash
node <skill>/scripts/wt-deps.mjs check <wt>
```

It finds every project in `<wt>` by its lockfiles (nested ones too), compares the lockfile hash with `<root>`'s, reads the marker of the last install, and prints one action per ecosystem. Exit 1 means an install is due.

| Action | Do |
|---|---|
| `install` | Run the printed command in `<wt>`, also when the lockfile equals main's: npm, pnpm, Bun, Yarn and uv install from their global cache, so it is cheap. |
| `reinstall` | The lockfile changed since the last install, or no marker exists. Run the printed command. |
| `ok` | Nothing to do. |
| `verify` | Poetry, Pipenv, Bundler keep the environment outside the worktree, so the marker cannot see it. Run the printed command; it is idempotent. |
| `cache` | Go, Cargo, NuGet, Gradle, Maven: one global cache serves every worktree; the build fetches what it needs. |

A symlink to `<root>`'s dependency directory is the last resort, made only when the user asks for it after hearing the cost.
Node resolves the real path, so packages load relative to `<root>`.
Bundlers and test runners treat symlinks differently; postinstall output (native builds, generated clients) belongs to `<root>`.
A delete through the link (`rm -rf node_modules/`, trailing slash) wipes `<root>`'s install. A request to "not reinstall" is answered with the cache install above, which takes seconds.

An install needs network access and write access to the package manager's global cache (for example `~/.npm`, `~/.bun/install/cache`, `~/.local/share/pnpm`, `~/.cache/uv`), which lies outside the repo. If the sandbox denies either, report the blocked install and keep the isolation boundary.

After the install, record it and check resolution:

```bash
node <skill>/scripts/wt-deps.mjs mark <wt>
node <skill>/scripts/wt-deps.mjs resolve <wt>
```

`mark` writes the lockfile hashes to `<wt>`'s git dir, outside the work tree, so a later `check` reports a lockfile change as `reinstall`. `resolve` exits 1 for each missing dependency or dependency whose real path does not start with `<wt>`, checking every `package.json` in `<wt>`.
It names where each dependency resolved; with Yarn Plug'n'Play it asks the worktree's `.pnp.cjs`. For Python, check by hand through the project's runner (`uv run`, `poetry run`, `pipenv run`): `<runner> python -c "import sys; print(sys.prefix)"` in `<wt>` prints a different prefix than in `<root>` (uv: one starting with `<wt>`).

Done when `check` and `resolve` both exit 0, or the report names the symlink the user asked for.

## Copy local files only with consent

Untracked local files (`.env*`, `.claude/settings.local.json`, local certificates) are not in `<wt>`. List the candidates:

```bash
git -C <root> ls-files --others --ignored --exclude-standard --directory | grep -v -e node_modules -e '^\.worktrees/'
git -C <root> ls-files --others --exclude-standard | grep -i -e '\.env' -e secret -e '\.pem$'
```

Ask only about files the task needs. A file holding secrets (tokens, passwords, keys, connection strings) is copied only after the user names it.
Copied silently, the secrets sit in a second place that later commands, agents and commits reach. Copy an approved file with `cp -p -n`, then run `git -C <wt> check-ignore -q <file>`; if it is not ignored, say so before anyone runs `git add -A`. A `.worktreeinclude` file the user maintains counts as the approved list.

If the user cannot be asked, copy nothing that holds secrets, and name each missing file and the test it breaks in the report.

Report required files that could not be provided.
