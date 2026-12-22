// Read-only preflight. The caller must establish task ownership and inspect ignored files.
import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, realpathSync } from "node:fs";
import { join } from "node:path";

const git = (cwd, ...args) =>
  execFileSync("git", ["-C", cwd, ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "ignore"] }).trimEnd();

function check(wt, remote, branch) {
  const root = process.cwd();
  const path = realpathSync(wt);
  const common = cwd => realpathSync(git(cwd, "rev-parse", "--path-format=absolute", "--git-common-dir"));
  if (common(root) !== common(path)) throw Error("Different repository");
  const entries = git(root, "worktree", "list", "--porcelain", "-z").split("\0\0");
  const index = entries.findIndex(entry => entry.split("\0")[0] === "worktree " + path);
  if (index < 1) throw Error("Primary or unknown worktree");
  if (entries[index].split("\0").some(field => /^locked( |$)/.test(field))) throw Error("Locked worktree");
  const directory = git(path, "rev-parse", "--absolute-git-dir");
  for (const name of ["MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD", "rebase-apply", "rebase-merge", "sequencer", "BISECT_LOG", "index.lock"]) {
    if (existsSync(join(directory, name))) throw Error("Git operation in progress");
  }
  if (git(path, "branch", "--show-current") !== branch) throw Error("Unexpected branch");
  // Status can omit tracked edits hidden by local index flags.
  for (const entry of git(path, "ls-files", "-v", "-z").split("\0")) {
    if (!/^[a-zS] /.test(entry)) continue;
    // A sparse checkout normally has absent skip-worktree paths.
    if (entry.startsWith("S ") && !lstatSync(join(path, entry.slice(2)), { throwIfNoEntry: false })) continue;
    throw Error("Index flags hide tracked files. Inspect assume-unchanged and skip-worktree entries before cleanup.");
  }
  if (git(path, "status", "--porcelain", "--untracked-files=all", "--ignore-submodules=none")) throw Error("Local changes");
  if (!git(path, "remote").split("\n").includes(remote) || remote.startsWith("-")) throw Error("Unknown remote");
  const dest = git(path, "remote", "get-url", "--push", "--all", remote);
  if (!dest || dest.includes("\n")) throw Error("Ambiguous push destination");
  const ref = "refs/heads/" + branch;
  const sha = git(path, "rev-parse", "HEAD");
  if (git(path, "ls-remote", "--refs", "--", dest, ref) !== sha + "\t" + ref) throw Error("Remote branch missing or different");
  const ignored = git(path, "ls-files", "--others", "--ignored", "--exclude-standard", "--directory", "-z");
  if (ignored) {
    console.log("Inspect ignored files before removal:", JSON.stringify(ignored.split("\0").filter(Boolean)));
    process.exitCode = 2;
  }
  console.log("Verified pushed commit", sha);
}

try {
  const [wt, remote, branch] = process.argv.slice(2);
  if (!wt || !remote || !branch) throw Error("Expected worktree, remote and branch");
  check(wt, remote, branch);
} catch (error) {
  console.error(error.status !== undefined ? "Could not verify Git state" : error.message);
  process.exitCode = 1;
}
