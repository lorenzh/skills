import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const available = spawnSync('ffmpeg', ['-version']).status === 0;
const skill = readFileSync(new URL('../SKILL.md', import.meta.url), 'utf8');
const gate = skill.split('```sh\n').find(block => block.startsWith('count_silence() {'));

test('documented dropout gate counts a 100 ms music gap even when the mix masks it', { skip: !available }, () => {
  assert.ok(gate, 'expected a documented count_silence command');
  const definition = gate.split('\ncount_silence music.wav\n')[0];
  const dir = mkdtempSync(join(tmpdir(), 'dropout-'));
  const check = (file) => spawnSync('sh', ['-c', definition + '\ncount_silence "$1"', 'check', file], {
    cwd: dir, encoding: 'utf8',
  });
  const ffmpeg = (...args) => {
    const run = spawnSync('ffmpeg', ['-v', 'error', ...args], { cwd: dir, encoding: 'utf8' });
    assert.equal(run.status, 0, run.stderr);
  };
  try {
    ffmpeg('-f', 'lavfi', '-i', 'sine=frequency=220:sample_rate=48000:duration=2',
      '-af', 'asetnsamples=n=480:p=0,volume=0:enable=gte(t\\,0.5)*lt(t\\,0.6)', 'gap.wav');
    ffmpeg('-f', 'lavfi', '-i', 'sine=frequency=440:sample_rate=48000:duration=2', 'clean.wav');
    ffmpeg('-i', 'gap.wav', '-i', 'clean.wav', '-filter_complex', 'amix=inputs=2', 'mix.wav');
    for (const [file, count] of [['gap.wav', 1], ['clean.wav', 0], ['mix.wav', 0]]) {
      const result = check(file);
      assert.equal(result.status, count, result.stderr);
      assert.equal(result.stdout.trim(), String(count));
    }
    const missing = check('missing.wav');
    assert.equal(missing.status, 2);
    assert.equal(missing.stdout, '');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
