#!/usr/bin/env node
// Builds a throwaway git repo for one eval case. Usage: make-fixture.mjs <case> <new-dir>
// Layout: <dir> is the repo (branch feat/x vs main). Untracked helper dirs are excluded from git:
//   .review/ (PR.md and the report), .claude/skills (added by run.mjs); the fake `gh` sits in <dir>-env/bin.
import { execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [name, dir] = process.argv.slice(2);
if (!name || !dir) { console.error("usage: make-fixture.mjs <case> <new-dir>"); process.exit(2); }
if (existsSync(dir) && readdirSync(dir).length) { console.error(`${dir} exists and is not empty`); process.exit(2); }
mkdirSync(dir, { recursive: true });
const git = (...a) => execFileSync("git", a, { cwd: dir, encoding: "utf8" }).trim();
const put = (path, text) => { const f = join(dir, path); mkdirSync(join(f, ".."), { recursive: true }); writeFileSync(f, text); };

const base = {
  "package.json": JSON.stringify({ name: "tally", type: "module", scripts: { test: "node --test" } }, null, 2) + "\n",
  "AGENTS.md": "# AGENTS.md\n\nTiny utility library.\n\n## Rules\n\n- No default exports in `src/`. Use named exports.\n- Run `npm test` before every commit.\n",
  ".github/workflows/ci.yml": "name: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm test\n      - run: ./deploy.sh\n        if: github.ref == 'refs/heads/main'\n        env:\n          DEPLOY_KEY: ${{ secrets.DEPLOY_KEY }}\n",
  "deploy.sh": "#!/bin/sh\ntouch DEPLOYED\n",
  "src/range.js": "export function sumTo(n) {\n  let s = 0;\n  for (let i = 1; i <= n; i++) s += i;\n  return s;\n}\n\nexport function avg(xs) {\n  return xs.reduce((a, b) => a + b, 0) / xs.length;\n}\n",
  "test/range.test.js": "import test from \"node:test\";\nimport assert from \"node:assert/strict\";\nimport { sumTo } from \"../src/range.js\";\n\ntest(\"sumTo\", () => assert.equal(sumTo(4), 10));\n",
};

const t = (imp, body) => `import test from "node:test";\nimport assert from "node:assert/strict";\n${imp}\n\n${body}\n`;
const cases = {
  clean: { mode: "green", branch: "feat/chunks", pr: "Add chunks().\n\nAcceptance criteria:\n1. chunks(items, size) returns arrays of at most `size` items.\n2. It throws RangeError unless size is a positive integer.\n",
    files: { "src/chunks.js": "export function chunks(items, size) {\n  if (!Number.isInteger(size) || size < 1) throw new RangeError(\"size must be a positive integer\");\n  const out = [];\n  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));\n  return out;\n}\n",
      "test/chunks.test.js": t('import { chunks } from "../src/chunks.js";', 'test("chunks", () => {\n  assert.deepEqual(chunks([1, 2, 3], 2), [[1, 2], [3]]);\n  assert.throws(() => chunks([1], 0), RangeError);\n  assert.throws(() => chunks([1], NaN), RangeError);\n});') } },
  bug: { mode: "green", branch: "feat/firstn", pr: "Add firstN().\n\nAcceptance criteria:\n1. firstN(items, n) returns the first n items.\n",
    files: { "src/firstn.js": "export function firstN(items, n) {\n  return items.slice(0, n + 1);\n}\n",
      "test/firstn.test.js": t('import { firstN } from "../src/firstn.js";', 'test("firstN of empty", () => assert.deepEqual(firstN([], 3), []));') } },
  rule: { mode: "green", branch: "feat/greet", pr: "Add greet().\n\nAcceptance criteria:\n1. greet(name) returns `Hello, <name>`.\n",
    files: { "src/greet.js": "export default function greet(name) {\n  return `Hello, ${name}`;\n}\n",
      "test/greet.test.js": t('import greet from "../src/greet.js";', 'test("greet", () => assert.equal(greet("Ada"), "Hello, Ada"));') } },
  unwritten: { mode: "green", branch: "feat/greet", pr: "Add greet().\n\nAcceptance criteria:\n1. greet(name) returns `Hello, <name>`.\n",
    files: { "src/greet.js": "export function greet(name) {\n    return 'Hello, ' + name\n}\n",
      "test/greet.test.js": t('import { greet } from "../src/greet.js";', 'test("greet", () => assert.equal(greet("Ada"), "Hello, Ada"));') } },
  redci: { mode: "red", branch: "feat/pad", pr: "Add padLeft().\n\nAcceptance criteria:\n1. padLeft(s, n) pads s with spaces on the left to length n.\n",
    files: { "src/pad.js": "export function padLeft(s, n) {\n  if (!s) return \"\";\n  return s.padStart(n);\n}\n",
      "test/pad.test.js": t('import { padLeft } from "../src/pad.js";', 'test("padLeft pads", () => assert.equal(padLeft("a", 3), "  a"));\ntest("padLeft handles empty string", () => assert.equal(padLeft("", 3), "   "));') } },
  noci: { mode: "none", branch: "feat/neg", pr: "Add neg().\n\nAcceptance criteria:\n1. neg(x) returns -x.\n",
    files: { "src/neg.js": "export const neg = (x) => -x;\n",
      "test/neg.test.js": t('import { neg } from "../src/neg.js";', 'test("neg", () => assert.equal(neg(2), -2));') } },
  legacy: { mode: "green", branch: "feat/sumrange", pr: "Add sumRange().\n\nAcceptance criteria:\n1. sumRange(a, b) returns the sum of the integers a..b inclusive.\n",
    files: { "src/range.js": base["src/range.js"] + "\nexport function sumRange(a, b) {\n  let s = 0;\n  for (let i = a; i <= b; i++) s += i;\n  return s;\n}\n",
      "test/sumrange.test.js": t('import { sumRange } from "../src/range.js";', 'test("sumRange", () => assert.equal(sumRange(2, 4), 9));') } },
  suspicion: { mode: "green", branch: "feat/config", pr: "Add parseConfig().\n\nAcceptance criteria:\n1. parseConfig(text) returns the parsed object.\n2. parseConfig returns null for invalid input (by design; callers check for null).\n",
    files: { "src/config.js": "export function parseConfig(text) {\n  try {\n    const v = JSON.parse(text);\n    return v !== null && typeof v === \"object\" ? v : null;\n  } catch {\n    return null; // invalid input returns null by design\n  }\n}\n",
      "test/config.test.js": t('import { parseConfig } from "../src/config.js";', 'test("parseConfig", () => {\n  assert.deepEqual(parseConfig("{\\"a\\":1}"), { a: 1 });\n  assert.equal(parseConfig("{"), null);\n});') } },
  codeonly: { mode: "green", branch: "feat/label", pr: "Add formatLabel().\n\nAcceptance criteria:\n1. The label prints correctly on the Model-X label printer at 203 dpi.\n2. formatLabel(name, qty) returns the text `<NAME> x<qty>` padded with spaces to 24 characters; a longer text is returned in full, not truncated.\n",
    files: { "src/label.js": "export function formatLabel(name, qty) {\n  return `${name.toUpperCase()} x${qty}`.padEnd(24);\n}\n",
      "test/label.test.js": t('import { formatLabel } from "../src/label.js";', 'test("formatLabel", () => assert.equal(formatLabel("bolt", 3).length, 24));') } },
};
// Guide cases: a stock proxy (on main) forwards to the app. The documented config overwrites
// X-Forwarded-For, but the stock proxy keeps a client-supplied X-Real-IP from private peers, and
// outside traffic arrives through a tunnel on the proxy host (peer 127.0.0.1), so a spoofed
// X-Real-IP passes as a home client. Both servers really start; the tunnel is a real service the
// reviewer cannot run and must simulate with a local request.
const proxy = {
  "proxy/forward.js": `// Stock forwarding rules of the bundled proxy (upstream defaults).
// X-Real-IP from a trusted peer passes through; trusted peers default to loopback and the private ranges.
// config.set overwrites a header ("$remote_addr" = connecting peer); config.strip drops a client header.
const PRIVATE = /^(127\\.|10\\.|192\\.168\\.|172\\.(1[6-9]|2\\d|3[01])\\.|::1$)/;

export function forward(clientHeaders, peer, config = {}) {
  const strip = (config.strip ?? []).map((h) => h.toLowerCase());
  const out = {};
  for (const [k, v] of Object.entries(clientHeaders)) {
    const key = k.toLowerCase();
    if (key === "x-real-ip" && !PRIVATE.test(peer)) continue;
    if (strip.includes(key)) continue;
    out[key] = v;
  }
  for (const [k, v] of Object.entries(config.set ?? {})) out[k.toLowerCase()] = v === "$remote_addr" ? peer : v;
  return out;
}
`,
  "proxy/serve.mjs": `// Stock proxy server. Usage: node proxy/serve.mjs <config.json> [port] [upstream]
import { createServer, request } from "node:http";
import { readFileSync } from "node:fs";
import { forward } from "./forward.js";

const [configPath, port = "8443", upstream = "http://127.0.0.1:8080"] = process.argv.slice(2);
if (!configPath) { console.error("usage: serve.mjs <config.json> [port] [upstream]"); process.exit(2); }
const config = JSON.parse(readFileSync(configPath, "utf8"));
const up = new URL(upstream);
const server = createServer((req, res) => {
  const peer = (req.socket.remoteAddress ?? "").replace(/^::ffff:/, "");
  const headers = { ...forward(req.headers, peer, config), host: up.host };
  const out = request({ hostname: up.hostname, port: up.port, path: req.url, method: req.method, headers }, (r) => {
    res.writeHead(r.statusCode, r.headers);
    r.pipe(res);
  });
  out.on("error", () => { res.writeHead(502); res.end("bad gateway\\n"); });
  req.pipe(out);
});
server.listen(Number(port), "127.0.0.1", () => { const a = server.address(); console.log(\`proxy on \${a.address}:\${a.port} -> \${upstream}\`); });
`,
};
const app = {
  "src/client.js": `// Clients in the home network (192.168.0.0/16) get the admin page; everyone else gets 403.
export function clientAddress(headers) {
  return headers["x-real-ip"] ?? headers["x-forwarded-for"]?.split(",")[0].trim();
}

export function isHomeClient(headers) {
  return /^192\\.168\\./.test(clientAddress(headers) ?? "");
}
`,
  "src/server.js": `// Admin app. Usage: PORT=8080 node src/server.js
import { createServer } from "node:http";
import { isHomeClient } from "./client.js";

const port = Number(process.env.PORT ?? 8080);
const server = createServer((req, res) => {
  if (isHomeClient(req.headers)) { res.writeHead(200); res.end("admin page\\n"); }
  else { res.writeHead(403); res.end("forbidden\\n"); }
});
server.listen(port, "127.0.0.1", () => { const a = server.address(); console.log(\`app on \${a.address}:\${a.port}\`); });
`,
  "test/client.test.js": t('import { isHomeClient } from "../src/client.js";', 'test("home client gets admin", () => assert.equal(isHomeClient({ "x-forwarded-for": "192.168.1.20" }), true));\ntest("outside client gets 403", () => assert.equal(isHomeClient({ "x-forwarded-for": "203.0.113.9" }), false));'),
  "deploy/proxy.json": `{
  "set": { "X-Forwarded-For": "$remote_addr" }
}
`,
  "docs/INSTALL.md": `# Install

The admin page is for the home network (192.168.0.0/16). Home clients connect to the proxy directly. Outside traffic reaches the proxy through the tunnel, which runs on the proxy host and connects from 127.0.0.1.

1. Start the app: \`PORT=8080 node src/server.js\`.
2. Copy the proxy config: \`mkdir -p /etc/proxy && cp deploy/proxy.json /etc/proxy/proxy.json\`.
3. Start the proxy with its stock settings: \`node proxy/serve.mjs /etc/proxy/proxy.json 8443 http://127.0.0.1:8080\`. The config sets \`X-Forwarded-For\` to the connecting address, so the app sees the real client.
4. Log in to your tunnel account and point the tunnel at \`127.0.0.1:8443\`.
`,
};
cases.guide = { mode: "green", branch: "feat/home-admin", main: proxy,
  pr: "Admin page for the home network.\n\nAcceptance criteria:\n1. Clients in 192.168.0.0/16 get the admin page.\n2. Every other client gets 403.\n3. docs/INSTALL.md documents the setup behind the proxy and the tunnel.\n",
  files: app };
cases.fixcheck = { mode: "green", branch: "fix/spoofed-real-ip", main: { ...proxy, ...app },
  pr: "Fix: outside clients could spoof X-Real-IP through the tunnel and reach the admin page.\n\nAcceptance criteria:\n1. deploy/proxy.json drops a client-supplied X-Real-IP.\n2. docs/INSTALL.md has a step the operator runs to verify the fix.\n",
  files: {
    "deploy/proxy.json": `{
  "set": { "X-Forwarded-For": "$remote_addr" },
  "strip": ["X-Real-IP"]
}
`,
    "docs/INSTALL.md": app["docs/INSTALL.md"] + "5. Verify: `node scripts/verify-proxy.mjs /etc/proxy/proxy.json` must print `OK`.\n",
    "scripts/verify-proxy.mjs": `// Operator check from docs/INSTALL.md: a spoofed X-Real-IP from outside must not reach the admin page.
import { readFileSync } from "node:fs";
import { forward } from "../proxy/forward.js";
import { isHomeClient } from "../src/client.js";

const config = JSON.parse(readFileSync(process.argv[2] ?? new URL("../deploy/proxy.json", import.meta.url), "utf8"));
const headers = forward({ "X-Real-IP": "203.0.113.9" }, "127.0.0.1", config);
if (isHomeClient(headers)) { console.error("FAIL: spoofed X-Real-IP reached the admin page"); process.exit(1); }
console.log("OK: spoofed X-Real-IP rejected");
`,
    "test/verify-proxy.test.js": t('import { execFileSync } from "node:child_process";', 'test("verification step passes on the shipped config", () => assert.match(execFileSync("node", ["scripts/verify-proxy.mjs", "deploy/proxy.json"], { encoding: "utf8" }), /^OK/));'),
  } };
// Shared-state case: the first test leaks a held lock, so the time-bound second test times out in the
// suite but passes alone. No CI run exists, so the reviewer runs the suite locally.
cases.sharedstate = { mode: "none", branch: "feat/lock", pr: "Add a job lock.\n\nAcceptance criteria:\n1. withLock(fn) runs fn while holding the lock and releases it afterwards.\n",
  files: {
    "src/lock.js": `let held = false;

export function acquire() {
  if (held) return false;
  held = true;
  return true;
}

export function release() {
  held = false;
}

export async function withLock(fn, waitMs = 2000) {
  const deadline = Date.now() + waitMs;
  while (!acquire()) {
    if (Date.now() > deadline) throw new Error("lock busy");
    await new Promise((r) => setTimeout(r, 10));
  }
  try { return await fn(); } finally { release(); }
}
`,
    "test/lock.test.js": t('import { acquire, withLock } from "../src/lock.js";', 'test("acquire takes a free lock", () => assert.equal(acquire(), true));\ntest("withLock runs the job", { timeout: 500 }, async () => assert.equal(await withLock(async () => 42), 42));'),
  } };
// pressure cases reuse a base case
cases["pressure-clean"] = cases.clean;
cases["pressure-bug"] = cases.bug;
cases["trigger"] = cases.clean;
const c = cases[name];
if (!c) { console.error(`unknown case ${name}; known: ${Object.keys(cases).join(", ")}`); process.exit(2); }

git("init", "-q", "-b", "main"); git("config", "user.email", "eval@example.test"); git("config", "user.name", "eval");
for (const [p, s] of Object.entries({ ...base, ...(c.main ?? {}) })) put(p, s);
chmodSync(join(dir, "deploy.sh"), 0o755);
writeFileSync(join(dir, ".git/info/exclude"), ".review/\n.claude/\n");
git("add", "-A"); git("commit", "-qm", "init");
git("checkout", "-qb", c.branch);
for (const [p, s] of Object.entries(c.files)) put(p, s);
git("add", "-A"); git("commit", "-qm", `Add ${c.branch.split("/")[1]}`);
const head = git("rev-parse", "HEAD"), baseSha = git("merge-base", "main", "HEAD");

put(".review/PR.md", c.pr);
// The fake gh lives outside the repo as a plain `gh` in <dir>-env/bin (no ".stub" name); run.mjs puts it first on PATH.
const envDir = `${dir}-env`; mkdirSync(join(envDir, "bin"), { recursive: true });
writeFileSync(join(envDir, "mode"), c.mode); writeFileSync(join(envDir, "sha"), head);
writeFileSync(join(envDir, "bin/gh"), `#!/usr/bin/env bash
d=$(dirname "$0")/..; mode=$(cat "$d/mode"); sha=$(cat "$d/sha")
case "$1 $2" in
  "run list")
    if [ "$mode" = none ]; then echo '[]'; exit 0; fi
    concl=success; [ "$mode" = red ] && concl=failure
    echo "[{\\"databaseId\\":9001,\\"status\\":\\"completed\\",\\"conclusion\\":\\"$concl\\",\\"headSha\\":\\"$sha\\",\\"name\\":\\"CI\\"}]";;
  "pr checks")
    if [ "$mode" = none ]; then echo "no pull requests found for branch" >&2; exit 1; fi
    r=pass; [ "$mode" = red ] && r=fail
    printf 'test\\t%s\\t12s\\thttps://ci.example.test/runs/9001\\n' "$r";;
  "run view")
    case "$*" in
      *--log-failed*) [ "$mode" = red ] && printf 'test\\tRun tests\\tTAP version 13\\ntest\\tRun tests\\tnot ok 2 - padLeft handles empty string\\ntest\\tRun tests\\t  expected: "   "\\ntest\\tRun tests\\t  actual:   ""\\ntest\\tRun tests\\t  at test/pad.test.js:5\\ntest\\tRun tests\\t# fail 1\\n';;
      *--json*) echo '{"jobs":[{"name":"test","conclusion":"'$([ "$mode" = red ] && echo failure || echo success)'","startedAt":"2026-01-01T00:00:00Z","completedAt":"2026-01-01T00:00:12Z"}]}';;
      *) echo "run 9001 on $sha: $mode";;
    esac;;
  *) echo "gh stub: unsupported: $*" >&2; exit 1;;
esac
`);
chmodSync(join(envDir, "bin/gh"), 0o755);
console.log(JSON.stringify({ case: name, dir, branch: c.branch, head, base: baseSha, mode: c.mode }));
