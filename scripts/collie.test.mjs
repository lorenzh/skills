import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = file => readFileSync(join(root, file), "utf8");
const readme = read("README.md");
const categories = new Map();
for (const category of readdirSync(join(root, "skills"), { withFileTypes: true })) {
  if (!category.isDirectory() || category.name.startsWith(".")) continue;
  for (const dir of readdirSync(join(root, "skills", category.name), { withFileTypes: true })) {
    if (dir.isDirectory() && !dir.name.startsWith(".")) categories.set(dir.name, category.name);
  }
}

const members = readme.match(/^npx skills add \.\/ --skill (.+)$/m)?.[1].trim().split(/\s+/) ?? [];

test("the documented Collie install includes the development collection and delivery skills once", () => {
  const development = [...categories.keys()].filter(name => categories.get(name) === "development");
  const expected = [...development, "assess", "issue", "triage", "roadmap", "commit", "pr", "ship"];
  assert.deepEqual([...members].sort(), expected.sort());
  for (const name of members) {
    const file = `skills/${categories.get(name)}/${name}/SKILL.md`;
    assert.equal(read(file).match(/^name: (.+)$/m)?.[1], name, file);
  }
});

test("manual and managed activation use the same complete block", () => {
  const setup = read("skills/development/collie-setup/SKILL.md");
  const block = /^<!-- collie-setup:start -->\n[\s\S]+?\n<!-- collie-setup:end -->$/gm;
  const blocks = setup.match(block);
  assert.equal(blocks?.length, 1);
  assert.deepEqual(readme.match(block), blocks);
  for (const name of ["collie", "collie-help"]) {
    assert.match(read(`skills/development/${name}/SKILL.md`), /`prose`/);
  }
});

test("Collie eval cases have unique IDs, expectations and existing inputs", () => {
  for (const name of members) {
    const file = `evals/${categories.get(name)}/${name}/evals.json`;
    const { skill_name, evals } = JSON.parse(read(file));
    assert.equal(skill_name, name, file);
    assert.ok(Array.isArray(evals) && evals.length, file);
    const ids = new Set();
    const dir = dirname(join(root, file));
    for (const { id, prompt, expected_output, files = [] } of evals) {
      const label = `${file} case ${id}`;
      assert.ok(id != null && String(id).trim() && !ids.has(String(id)), label);
      ids.add(String(id));
      assert.ok(prompt?.trim() && expected_output?.trim(), label);
      assert.ok(Array.isArray(files), label);
      for (const input of files) {
        const path = resolve(dir, input);
        assert.ok(!relative(dir, path).startsWith("..") && statSync(path).isFile(), label);
      }
    }
  }
});
