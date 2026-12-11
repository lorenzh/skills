import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../scripts/merge-pr.mjs', import.meta.url));

// Fake gh: PR state and a queue of check results per poll live in a JSON file.
const FAKE_GH = `#!/usr/bin/env node
const fs = require('fs'); const f = process.env.GH_STATE; const s = JSON.parse(fs.readFileSync(f, 'utf8'));
const a = process.argv.slice(2); s.calls.push(a); const k = a.slice(0, 2).join(' ');
const save = () => fs.writeFileSync(f, JSON.stringify(s));
if (k === 'pr view') console.log(JSON.stringify(s.pr));
else if (k === 'pr checks') { const c = s.checks.length > 1 ? s.checks.shift() : s.checks[0]; save();
  if (c === 'none') { console.error('no required checks reported on the branch'); process.exit(1); }
  console.log(JSON.stringify(c)); process.exit(c.some((x) => x.bucket !== 'pass') ? 8 : 0); }
else if (k === 'pr merge') { if (s.refuse) { save(); console.error('refused'); process.exit(1); }
  s.pr.state = 'MERGED'; s.pr.mergeCommit = { oid: 'm1' }; }
save();`;

function run(state, extra = []) {
  const d = mkdtempSync(join(tmpdir(), 'merge-pr-'));
  writeFileSync(join(d, 'gh'), FAKE_GH); chmodSync(join(d, 'gh'), 0o755);
  const pr = { state: 'OPEN', mergeStateStatus: 'CLEAN', headRefOid: 'h1', baseRefName: 'main', ...state.pr };
  writeFileSync(join(d, 's.json'), JSON.stringify({ calls: [], ...state, pr }));
  const r = spawnSync(process.execPath, [SCRIPT, '--repo', 'o/r', '--pr', '7', '--interval', '0', ...extra],
    { encoding: 'utf8', env: { ...process.env, PATH: `${d}:${process.env.PATH}`, GH_STATE: join(d, 's.json') } });
  return { ...r, last: r.stdout.trim().split('\n').at(-1), s: JSON.parse(readFileSync(join(d, 's.json'), 'utf8')) };
}
const pass = [{ name: 'ci', bucket: 'pass' }];
const pend = [{ name: 'ci', bucket: 'pending' }];

test('waits for pending checks, then merges exactly the checked head', () => {
  const r = run({ checks: [pend, pend, pass] });
  assert.equal(r.status, 0, r.stderr); assert.equal(r.last, 'merged');
  const merge = r.s.calls.find((c) => c[1] === 'merge');
  assert.deepEqual(merge.slice(-3), ['--squash', '--match-head-commit', 'h1']);
  assert.equal(r.s.calls.filter((c) => c[1] === 'checks').length, 3);
});

test('a failed required check ends with ci failed and no merge', () => {
  const r = run({ checks: [[{ name: 'ci', bucket: 'fail' }]] });
  assert.equal(r.status, 1); assert.equal(r.last, 'ci failed');
  assert.ok(!r.s.calls.some((c) => c[1] === 'merge'));
});

test('a branch behind its base ends blocked with the reason', () => {
  const r = run({ pr: { mergeStateStatus: 'BEHIND' }, checks: [pass] });
  assert.equal(r.status, 2); assert.match(r.stdout, /behind main/); assert.equal(r.last, 'blocked');
});

test('pending checks at the deadline end blocked', () => {
  const r = run({ checks: [pend] }, ['--timeout-min', '0']);
  assert.equal(r.status, 2); assert.match(r.stdout, /deadline reached/); assert.equal(r.last, 'blocked');
});

test('no required checks configured still merges', () => {
  const r = run({ checks: ['none'] });
  assert.equal(r.status, 0, r.stderr); assert.equal(r.last, 'merged');
});

test('a refused merge ends blocked', () => {
  const r = run({ checks: [pass], refuse: true });
  assert.equal(r.status, 2); assert.equal(r.last, 'blocked');
});
