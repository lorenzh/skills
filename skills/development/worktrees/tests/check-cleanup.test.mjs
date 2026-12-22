import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, existsSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const script = fileURLToPath(new URL("../scripts/check-cleanup.mjs", import.meta.url));

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), "worktrees-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const main = join(root, "main");
  const remote = join(root, "remote.git");
  const git = (cwd, ...args) => execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  git(root, "init", "--bare", remote);
  git(root, "init", "-b", "main", main);
  git(main, "config", "user.email", "test@example.org");
  git(main, "config", "user.name", "Test");
  git(main, "remote", "add", "origin", remote);
  writeFileSync(join(main, ".gitignore"), ".env\n");
  git(main, "add", ".gitignore");
  git(main, "commit", "-m", "base");
  const create = branch => {
    const wt = join(root, branch + " checkout");
    git(main, "worktree", "add", "-b", branch, wt, "main");
    return wt;
  };
  const check = (wt, branch = "one") => spawnSync(process.execPath, [script, wt, "origin", branch], { cwd: main, encoding: "utf8" });
  return { main, git, create, check };
}

test("two candidates start together and only the finished pushed checkout is removed", t => {
  const { main, git, create, check } = fixture(t);
  const a = create("one"), b = create("two");
  assert.equal(git(a, "rev-parse", "HEAD"), git(b, "rev-parse", "HEAD"));
  git(a, "commit", "--allow-empty", "-m", "candidate");
  assert.equal(check(a).status, 1);
  git(a, "push", "origin", "one");
  const result = check(a);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(check(b, "two").status, 1);
  git(main, "worktree", "remove", a);
  assert.equal(existsSync(a), false);
  assert.ok(existsSync(b));
  assert.equal(git(main, "rev-parse", "one"), git(main, "rev-parse", "origin/one"));
  assert.equal(git(main, "status", "--short"), "");
});

test("primary, wrong branch, locked, dirty, ignored and unpublished work stay protected", t => {
  const { main, git, create, check } = fixture(t);
  const a = create("one");
  git(a, "push", "origin", "one");
  git(main, "push", "origin", "main");
  assert.equal(check(main, "main").status, 1);
  assert.equal(check(a, "other").status, 1);
  git(main, "worktree", "lock", a);
  assert.equal(check(a).status, 1);
  git(main, "worktree", "unlock", a);
  writeFileSync(join(a, ".env"), "synthetic");
  assert.equal(check(a).status, 2);
  writeFileSync(join(a, "changes"), "new");
  assert.equal(check(a).status, 1);
  git(a, "add", "changes");
  assert.equal(check(a).status, 1);
  git(a, "commit", "-m", "unpublished");
  assert.equal(check(a).status, 1);
  assert.ok(existsSync(a));
});

test("a stale tracking ref cannot substitute for the live push destination", t => {
  const { main, git, create, check } = fixture(t);
  const a = create("one");
  git(a, "push", "origin", "one");
  git(main, "config", "remote.origin.pushurl", join(main, "missing"));
  assert.equal(check(a).status, 1);
  assert.ok(existsSync(a));
});

for (const flag of ["--assume-unchanged", "--skip-worktree"]) {
  test(`cleanup blocks tracked edits hidden by ${flag}`, t => {
    const { git, create, check } = fixture(t);
    const wt = create("one");
    git(wt, "push", "origin", "one");
    git(wt, "update-index", flag, ".gitignore");
    writeFileSync(join(wt, ".gitignore"), "local-only\n");
    assert.equal(git(wt, "status", "--porcelain"), "");
    const result = check(wt);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Index flags/);
    assert.equal(git(wt, "status", "--porcelain"), "");
  });
}

test("absent skip-worktree paths do not block sparse checkouts", t => {
  const { git, create, check } = fixture(t);
  const wt = create("one");
  git(wt, "push", "origin", "one");
  git(wt, "update-index", "--skip-worktree", ".gitignore");
  unlinkSync(join(wt, ".gitignore"));
  assert.equal(check(wt).status, 0);
});
