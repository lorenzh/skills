#!/usr/bin/env node
// Waits for the required checks of one PR and merges exactly the checked head.
// No LLM needed. Last line of output is exactly `merged`, `ci failed` or `blocked`.
// Exit codes: 0 merged, 1 ci failed, 2 blocked, 64 usage error.
import { execFileSync, spawnSync } from 'node:child_process';

const USAGE = 'usage: merge-pr.mjs --repo <owner>/<repo> --pr <n> [--method squash|merge|rebase] [--timeout-min 20] [--interval 60]';
const opts = { method: 'squash', 'timeout-min': '20', interval: '60' };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 2) {
  const k = argv[i]?.replace(/^--/, '');
  if (!argv[i]?.startsWith('--') || argv[i + 1] === undefined) { console.error(USAGE); process.exit(64); }
  opts[k] = argv[i + 1];
}
if (!opts.repo || !/^\d+$/.test(opts.pr ?? '') || !['squash', 'merge', 'rebase'].includes(opts.method)) {
  console.error(USAGE); process.exit(64);
}

const gh = (...args) => spawnSync('gh', args, { encoding: 'utf8' });
const say = (line) => console.log(`pr #${opts.pr}: ${line}`);
const end = (verdict, code) => { console.log(verdict); process.exit(code); };
const deadline = Date.now() + Number(opts['timeout-min']) * 60_000;
const sleep = (s) => { if (s > 0) execFileSync('sleep', [String(s)]); };

function view() {
  const r = gh('pr', 'view', opts.pr, '--repo', opts.repo, '--json', 'state,mergeStateStatus,headRefOid,baseRefName,mergeCommit');
  if (r.status !== 0) { say(`gh pr view failed: ${r.stderr.trim()}`); end('blocked', 2); }
  return JSON.parse(r.stdout);
}

function requiredChecks() {
  // gh exits non-zero while checks are pending or failed; the JSON on stdout is still valid.
  const r = gh('pr', 'checks', opts.pr, '--repo', opts.repo, '--required', '--json', 'name,bucket');
  if (/no required checks/i.test(r.stderr)) return [];
  try { return JSON.parse(r.stdout || '[]'); } catch {
    say(`gh pr checks failed: ${r.stderr.trim()}`); end('blocked', 2);
  }
}

for (;;) {
  const pr = view();
  if (pr.state === 'MERGED') { say(`already merged as ${pr.mergeCommit?.oid ?? '?'}`); end('merged', 0); }
  if (pr.state !== 'OPEN') { say(`state ${pr.state}`); end('blocked', 2); }
  if (pr.mergeStateStatus === 'BEHIND') { say(`behind ${pr.baseRefName}`); end('blocked', 2); }
  if (pr.mergeStateStatus === 'DIRTY') { say('merge conflict'); end('blocked', 2); }

  const checks = requiredChecks();
  const failed = checks.filter((c) => c.bucket === 'fail' || c.bucket === 'cancel');
  const pending = checks.filter((c) => c.bucket === 'pending');
  if (failed.length) { say(`failed: ${failed.map((c) => c.name).join(', ')} on ${pr.headRefOid}`); end('ci failed', 1); }
  if (!pending.length) {
    say(`required checks passed on ${pr.headRefOid}: ${checks.map((c) => c.name).join(', ') || 'none required'}`);
    const m = gh('pr', 'merge', opts.pr, '--repo', opts.repo, `--${opts.method}`, '--match-head-commit', pr.headRefOid);
    if (m.status !== 0) { say(`merge refused: ${m.stderr.trim()}`); end('blocked', 2); }
    const after = view();
    if (after.state !== 'MERGED') { say(`state after merge: ${after.state}`); end('blocked', 2); }
    say(`merged as ${after.mergeCommit?.oid ?? '?'}`);
    end('merged', 0);
  }
  if (Date.now() >= deadline) { say(`deadline reached, pending: ${pending.map((c) => c.name).join(', ')}`); end('blocked', 2); }
  sleep(Number(opts.interval));
}
