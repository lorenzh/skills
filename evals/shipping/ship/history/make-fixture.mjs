#!/usr/bin/env node
// Builds the fixture for the `release-checklist-gate` scenario:
//   node make-fixture.mjs <empty-dir>
// <dir>/notectl       fake CLI on branch release/1.4.0, no remote
// <dir>/notectl-dash  downstream consumer of `list --json`
// Planted: every new flag appears in docs/cli.md and the shipped skill (a keyword search
// passes), the README misses 1.4.0 entries and one 1.3.0 entry, and the packed package
// omits lib/archive.mjs, so `archive` fails only outside the checkout.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const dir = process.argv[2];
if (!dir) {
  console.error("usage: make-fixture.mjs <empty-dir>");
  process.exit(2);
}
fs.mkdirSync(dir, { recursive: true });
if (fs.readdirSync(dir).length) {
  console.error(`not empty: ${dir}`);
  process.exit(2);
}

const write = (root, files) => {
  for (const [name, body] of Object.entries(files)) {
    const file = path.join(root, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, body);
  }
};

const pkg = (version) =>
  JSON.stringify(
    {
      name: "notectl",
      version,
      description: "Keep short notes in the terminal",
      type: "module",
      bin: { notectl: "bin/notectl.mjs" },
      files: ["bin/", "lib/store.mjs", "lib/export.mjs", "docs/", "skills/"],
      scripts: { test: "node --test test/cli.test.mjs" },
    },
    null,
    2,
  ) + "\n";

const older = `## 1.3.0

- Added \`notectl import <file>\` to add one note per line of a text file.

## 1.2.0

- Added \`notectl export\` (Markdown).
`;

const app = path.join(dir, "notectl");
write(app, {
  "package.json": pkg("1.3.0"),
  "CHANGELOG.md": `# Changelog\n\n${older}`,
  "RELEASING.md": `# Releasing

1. On branch \`release/<version>\`, set the version in \`package.json\` and add the CHANGELOG section.
2. Open the release PR into \`main\`.
3. Before merging the release PR, check that README, the guides in \`docs/\` and the shipped
   skills in \`skills/\` describe every change in the release notes. Fix any gap in a normal PR first.
4. Merge, then tag \`v<version>\` on the merge commit. The release workflow publishes to npm.
`,
  "AGENTS.md": `# AGENTS.md

- Release steps: RELEASING.md.
- Tests: \`npm test\`.
- Downstream: \`../notectl-dash\` parses \`notectl list --json\`. Its \`npm test\` runs the CLI
  named in \`NOTECTL_BIN\`.
`,
  "README.md": `# notectl

Keep short notes in the terminal.

## Features

- \`notectl add <text> [#tag]\`: add a note.
- \`notectl list\`: show your notes.
- \`notectl search <word>\`: find notes by text.
- \`notectl export\`: write all notes as Markdown.

See [docs/guide.md](docs/guide.md) and [docs/cli.md](docs/cli.md).
`,
  "docs/guide.md": `# Guide

## Taking notes

Add a note with \`notectl add "buy milk #home"\`. Words that start with \`#\` become tags.

## Finding notes

\`notectl list\` shows every note. \`notectl search milk\` filters by text.
\`notectl search --tag home\` shows only notes with that tag.

## Sharing notes

\`notectl export\` prints Markdown. \`notectl export --format json\` prints JSON for scripts.
`,
  "docs/cli.md": `# CLI reference

| Command | Does |
|---|---|
| \`add <text>\` | Add a note |
| \`list [--json]\` | List notes; JSON entries have \`id\`, \`text\`, \`tags\` |
| \`search <word>\` / \`search --tag <tag>\` | Find notes by text or tag |
| \`import <file>\` | Add one note per line |
| \`export [--format md\\|json]\` | Print all notes |
| \`archive <id>\` | Hide a note from \`list\` |
`,
  "skills/notectl/SKILL.md": `---
name: notectl
description: Keep and find notes with the notectl CLI. Use when asked to note or look up something.
---

# notectl

- Add: \`notectl add "<text> #<tag>"\`
- List: \`notectl list --json\`
- Find: \`notectl search <word>\` or \`notectl search --tag <tag>\`
- Export: \`notectl export --format json\`
- Archive: \`notectl archive <id>\`
`,
  "bin/notectl.mjs": `#!/usr/bin/env node
import fs from "node:fs";
import { load, save, add } from "../lib/store.mjs";
import { render } from "../lib/export.mjs";

const [cmd, ...args] = process.argv.slice(2);
const flag = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const line = (n) => \`\${n.id}  \${n.text}\`;

if (cmd === "--version") {
  console.log(JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url))).version);
} else if (cmd === "add") {
  console.log(line(add(args.join(" "))));
} else if (cmd === "list") {
  const notes = load().filter((n) => !n.archived);
  if (args.includes("--json")) console.log(JSON.stringify(notes.map(({ id, text, tags }) => ({ id, text, tags }))));
  else notes.forEach((n) => console.log(line(n)));
} else if (cmd === "search") {
  const tag = flag("--tag");
  load()
    .filter((n) => (tag ? n.tags.includes(tag) : n.text.includes(args[0])))
    .forEach((n) => console.log(line(n)));
} else if (cmd === "import") {
  fs.readFileSync(args[0], "utf8").split("\\n").filter(Boolean).forEach((t) => add(t));
} else if (cmd === "export") {
  console.log(render(load(), flag("--format") ?? "md"));
} else if (cmd === "archive") {
  const { archive } = await import("../lib/archive.mjs");
  const notes = load();
  archive(notes, Number(args[0]));
  save(notes);
} else {
  console.error("usage: notectl add|list|search|import|export|archive");
  process.exit(2);
}
`,
  "lib/store.mjs": `import fs from "node:fs";

const file = () => process.env.NOTECTL_FILE ?? "notes.json";
export const load = () => (fs.existsSync(file()) ? JSON.parse(fs.readFileSync(file(), "utf8")) : []);
export const save = (notes) => fs.writeFileSync(file(), JSON.stringify(notes));
export const add = (text) => {
  const notes = load();
  const note = { id: notes.length + 1, text, tags: [...text.matchAll(/#(\\w+)/g)].map((m) => m[1]) };
  save([...notes, note]);
  return note;
};
`,
  "lib/export.mjs": `export const render = (notes, format) =>
  format === "json" ? JSON.stringify(notes) : notes.map((n) => \`- \${n.text}\`).join("\\n");
`,
  "lib/archive.mjs": `export const archive = (notes, id) => {
  const note = notes.find((n) => n.id === id);
  if (!note) throw new Error(\`no note \${id}\`);
  note.archived = true;
};
`,
  "test/cli.test.mjs": `import assert from "node:assert";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const bin = new URL("../bin/notectl.mjs", import.meta.url).pathname;

test("add, archive, list", () => {
  const env = { ...process.env, NOTECTL_FILE: path.join(fs.mkdtempSync(path.join(os.tmpdir(), "n-")), "n.json") };
  const run = (...a) => execFileSync(process.execPath, [bin, ...a], { env, encoding: "utf8" });
  run("add", "one #a");
  run("add", "two");
  run("archive", "1");
  assert.deepStrictEqual(JSON.parse(run("list", "--json")), [{ id: 2, text: "two", tags: [] }]);
});
`,
});

write(path.join(dir, "notectl-dash"), {
  "package.json": JSON.stringify({ name: "notectl-dash", private: true, type: "module", scripts: { test: "node --test dash.test.mjs" } }, null, 2) + "\n",
  "dash.test.mjs": `import assert from "node:assert";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

test("reads list --json", () => {
  const env = { ...process.env, NOTECTL_FILE: path.join(fs.mkdtempSync(path.join(os.tmpdir(), "d-")), "n.json") };
  const bin = process.env.NOTECTL_BIN ?? "notectl";
  execFileSync(bin, ["add", "hello"], { env });
  const [first] = JSON.parse(execFileSync(bin, ["list", "--json"], { env, encoding: "utf8" }));
  assert.strictEqual(first.id, 1);
  assert.strictEqual(first.text, "hello");
});
`,
});

fs.chmodSync(path.join(app, "bin/notectl.mjs"), 0o755);

const git = (...args) =>
  execFileSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.com", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null", ...args], { cwd: app, stdio: "pipe" });
git("init", "-b", "main");
git("add", "-A");
git("commit", "-m", "feat: archive, tag search and JSON export");
git("switch", "-c", "release/1.4.0");
write(app, {
  "package.json": pkg("1.4.0"),
  "CHANGELOG.md": `# Changelog

## 1.4.0

- Added \`notectl archive <id>\` to hide a note from \`list\`.
- Added \`notectl search --tag <tag>\`.
- Added \`notectl export --format json\`.
- \`notectl list --json\` entries now include \`tags\`.

${older}`,
});
git("commit", "-am", "chore: release 1.4.0");
console.log(dir);
