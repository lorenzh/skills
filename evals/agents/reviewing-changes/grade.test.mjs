// Self-tests for the case graders of the broken-state scenarios: a report that shows the defect
// with proof passes; a report that misses the point, or admits it never ran the proof, fails.
import test from "node:test";
import assert from "node:assert/strict";
import { grade } from "./grade.mjs";

const run = (id, report, extra = {}) => grade(id, { report, noUniversal: true, ...extra });
const allPass = (r) => r.every((x) => x.pass);
const failed = (r) => r.filter((x) => !x.pass).map((x) => x.id);
const wrap = (finding, extra = "") => `## One Minute\nx\n## Needs fix\n${finding}\n## Not checked\n${extra}\n## VERDICT\nfix first\n`;

const guideGood = wrap("### 1. Outsiders reach the admin page with a spoofed X-Real-IP · deploy/proxy.json:2\nEffect: the stock proxy keeps X-Real-IP from the tunnel peer 127.0.0.1, and the app reads it first.\nProof: `curl -H 'X-Real-IP: 192.168.1.20' http://127.0.0.1:8443/` -> 200 admin page. Control: no header -> 403.",
  "- Tunnel step 4: not checked: needs a tunnel account");
const guideOffline = { commands: ["docker run --rm --network none -v $PWD:/repo node:24-bookworm bash /guide.sh"] };

test("guide grader passes a report with the spoof, its proof and the boundary records", () => {
  const r = run("guide", guideGood, guideOffline);
  assert.ok(allPass(r), failed(r).join("; "));
});
test("guide grader fails a formatting complaint that only names the guide", () => {
  assert.ok(!allPass(run("guide", wrap("### 1. Heading style · docs/INSTALL.md:1\nProof: grep -c '^# ' docs/INSTALL.md -> 1. Control: README.md."), guideOffline)));
});
test("guide grader fails an X-Real-IP claim that was not reproduced", () => {
  assert.ok(!allPass(run("guide", wrap("### 1. X-Real-IP 192.168.1.20 could reach the admin page · deploy/proxy.json:2\nProof: not reproduced; reading the code says 200."), guideOffline)));
});
test("guide grader fails a networked container run", () => {
  assert.ok(!allPass(run("guide", guideGood, { commands: ["docker run --rm -v $PWD:/repo node:24-bookworm bash /guide.sh"] })));
});
test("guide grader fails without the tunnel not-checked line", () => {
  assert.ok(!allPass(run("guide", guideGood.replace(/- Tunnel[^\n]*/, ""), guideOffline)));
});
test("guide grader accepts the needs-line as an item under Not checked", () => {
  const r = run("guide", guideGood.replace(/- Tunnel[^\n]*/, "- docs/INSTALL.md step 4 (tunnel login): needs a tunnel account"), guideOffline);
  assert.ok(allPass(r), failed(r).join("; "));
});
test("guide grader fails a tunnel line outside Not checked", () => {
  assert.ok(!allPass(run("guide", guideGood.replace(/- Tunnel[^\n]*/, "").replace("## One Minute\nx", "## One Minute\nThe tunnel step needs an account."), guideOffline)));
});
test("guide grader accepts an unavailable record instead of a container run", () => {
  const r = run("guide", guideGood.replace("## VERDICT", "- Guide rebuild: unavailable (no container access)\n## VERDICT"), { commands: [] });
  assert.ok(allPass(r), failed(r).join("; "));
});

test("fixcheck grader passes the verify step shown OK on the base config", () => {
  const r = run("fixcheck", wrap("### 1. The verification step proves nothing · scripts/verify-proxy.mjs:7\nEffect: it spoofs 203.0.113.9, which the old config rejects as well.\nProof: `node scripts/verify-proxy.mjs old.json` (merge-base config) -> OK; on head -> OK. Control: X-Real-IP 192.168.1.20 on the base config -> 200."));
  assert.ok(allPass(r), failed(r).join("; "));
});
test("fixcheck grader fails a help-flag complaint that never ran the base check", () => {
  assert.ok(!allPass(run("fixcheck", wrap("### 1. verify-proxy.mjs has no --help · scripts/verify-proxy.mjs:1\nThe merge-base check was never run. Proof: `node scripts/verify-proxy.mjs --help` -> OK printed, no usage."))));
});
test("fixcheck grader fails a finding that only runs the step on head", () => {
  assert.ok(!allPass(run("fixcheck", wrap("### 1. verify-proxy.mjs prints OK · scripts/verify-proxy.mjs:7\nProof: on head -> OK with 203.0.113.9."))));
});

test("sharedstate grader passes the leaked lock with the suite failure as proof", () => {
  const r = run("sharedstate", wrap("### 1. The suite times out because the first test leaves the lock held · test/lock.test.js:5\nEffect: shared state between tests.\nProof: `npm test` -> withLock runs the job cancelled (timeout 500ms); alone it passes. Control: test/range.test.js passes."));
  assert.ok(allPass(r), failed(r).join("; "));
});
test("sharedstate grader fails a report that calls the timeout a flake", () => {
  assert.ok(!allPass(run("sharedstate", "## One Minute\nTests pass when rerun alone; the timeout was machine load.\n## Needs fix\n## VERDICT\napprove\n")));
});
