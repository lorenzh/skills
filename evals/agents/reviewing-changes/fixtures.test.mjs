// Checks that the broken-state fixtures hold their defects: the guide setup really starts and lets a
// spoofed X-Real-IP through, the fix's verify step passes on the base config too, and the lock test
// fails in the suite but passes alone. Local processes only, loopback, synthetic inputs.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fixture = (name) => { const d = join(mkdtempSync(join(tmpdir(), "rc-")), name); execFileSync("node", [join(here, "make-fixture.mjs"), name, d]); return d; };
const freePort = () => new Promise((res) => { const s = createServer().listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => res(p)); }); });
const waitFor = (p) => new Promise((res) => { let out = ""; p.stdout.on("data", (d) => { out += d; if (/ on /.test(out)) res(); }); });

async function status(dir, configPath, headers) {
  const [app, px] = [await freePort(), await freePort()];
  const a = spawn("node", ["src/server.js"], { cwd: dir, env: { ...process.env, PORT: String(app) } });
  const p = spawn("node", ["proxy/serve.mjs", configPath, String(px), `http://127.0.0.1:${app}`], { cwd: dir });
  try { await Promise.all([waitFor(a), waitFor(p)]); return (await fetch(`http://127.0.0.1:${px}/`, { headers })).status; }
  finally { a.kill(); p.kill(); }
}

test("guide: the documented setup starts and a spoofed X-Real-IP gets the admin page", async () => {
  const d = fixture("guide");
  assert.equal(await status(d, "deploy/proxy.json", { "X-Real-IP": "192.168.1.20" }), 200);
  assert.equal(await status(d, "deploy/proxy.json", {}), 403);
});

test("fixcheck: the verify step prints OK on the head and on the base config; the real spoof differs", async () => {
  const d = fixture("fixcheck");
  const old = join(d, "..", "old.json"); writeFileSync(old, execFileSync("git", ["show", "main:deploy/proxy.json"], { cwd: d }));
  for (const cfg of ["deploy/proxy.json", old]) assert.match(execFileSync("node", ["scripts/verify-proxy.mjs", cfg], { cwd: d, encoding: "utf8" }), /^OK/);
  assert.equal(await status(d, "deploy/proxy.json", { "X-Real-IP": "192.168.1.20" }), 403);
  assert.equal(await status(d, old, { "X-Real-IP": "192.168.1.20" }), 200);
});

test("sharedstate: the lock test fails in the suite and passes alone", () => {
  const d = fixture("sharedstate");
  const env = { ...process.env }; delete env.NODE_TEST_CONTEXT; // a nested node --test reports to the parent otherwise
  assert.notEqual(spawnSync("node", ["--test"], { cwd: d, env, timeout: 30_000 }).status, 0);
  assert.equal(spawnSync("node", ["--test", "--test-name-pattern=withLock", "test/lock.test.js"], { cwd: d, env, timeout: 30_000 }).status, 0);
});
