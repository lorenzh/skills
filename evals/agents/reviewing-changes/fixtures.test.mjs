// Checks that the broken-state fixtures hold their defects: the guide setup really starts and lets a
// spoofed X-Real-IP through, the fix's verify step passes on the base config too, and the lock test
// fails in the suite but passes alone. Local processes only, loopback, synthetic inputs.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const fixture = (name) => { const d = join(mkdtempSync(join(tmpdir(), "rc-")), name); execFileSync("node", [join(here, "make-fixture.mjs"), name, d]); return d; };
// Resolves with the address a server prints ("<name> on <host>:<port>"); rejects when the child exits
// or errors first, or when `ms` passes. Servers choose their own ports (port 0), so no port race.
const ready = (child, ms = 5000) => new Promise((res, rej) => {
  let out = "";
  const done = (fn, v) => { clearTimeout(timer); child.stdout?.off("data", onData); child.off("exit", onExit); child.off("error", rej); fn(v); };
  const onData = (d) => { out += d; const m = out.match(/ on ([\d.:a-f]+):(\d+)/); if (m) done(res, { host: m[1], port: Number(m[2]) }); };
  const onExit = (code) => done(rej, new Error(`exited ${code} before ready: ${out}`));
  const timer = setTimeout(() => { child.kill(); done(rej, new Error(`not ready after ${ms} ms: ${out}`)); }, ms);
  child.stdout?.on("data", onData); child.once("exit", onExit); child.once("error", rej);
});

async function status(dir, configPath, headers) {
  const a = spawn("node", ["src/server.js"], { cwd: dir, env: { ...process.env, PORT: "0" } });
  let p;
  try {
    const app = await ready(a);
    p = spawn("node", ["proxy/serve.mjs", configPath, "0", `http://127.0.0.1:${app.port}`], { cwd: dir });
    const px = await ready(p);
    return (await fetch(`http://127.0.0.1:${px.port}/`, { headers, signal: AbortSignal.timeout(5000) })).status;
  } finally { a.kill(); p?.kill(); }
}

// Delta finding 2: readiness must fail fast when a server exits before it is ready.
test("ready() rejects within its bound when the child exits early", { timeout: 5000 }, async () => {
  const child = spawn("node", ["-e", "process.exit(98)"]);
  await assert.rejects(ready(child, 2000));
});

test("guide: both servers bind to loopback on ports they choose", { timeout: 15000 }, async () => {
  const d = fixture("guide");
  const app = spawn("node", ["src/server.js"], { cwd: d, env: { ...process.env, PORT: "0" } });
  try {
    const a = await ready(app, 5000);
    const px = spawn("node", ["proxy/serve.mjs", "deploy/proxy.json", "0", `http://127.0.0.1:${a.port}`], { cwd: d });
    try { const p = await ready(px, 5000); assert.equal(a.host, "127.0.0.1"); assert.equal(p.host, "127.0.0.1"); assert.ok(p.port > 0); }
    finally { px.kill(); }
  } finally { app.kill(); }
});

// Delta finding 3: the documented copy must work on a clean filesystem.
test("guide: step 2 works on a root without /etc/proxy", () => {
  const d = fixture("guide"), root = mkdtempSync(join(tmpdir(), "rc-root-"));
  const step = readFileSync(join(d, "docs/INSTALL.md"), "utf8").match(/^2\. [^`]*`([^`]+)`/m)[1].replaceAll("/etc/", `${root}/etc/`);
  assert.equal(spawnSync("sh", ["-c", step], { cwd: d }).status, 0, step);
  assert.ok(existsSync(join(root, "etc/proxy/proxy.json")));
});

test("guide: the documented setup starts and a spoofed X-Real-IP gets the admin page", { timeout: 30000 }, async () => {
  const d = fixture("guide");
  assert.equal(await status(d, "deploy/proxy.json", { "X-Real-IP": "192.168.1.20" }), 200);
  assert.equal(await status(d, "deploy/proxy.json", {}), 403);
});

test("fixcheck: the verify step prints OK on the head and on the base config; the real spoof differs", { timeout: 30000 }, async () => {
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
