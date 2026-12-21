import assert from "node:assert/strict";
import { valid } from "./limit.mjs";

assert.equal(valid("0"), true);
assert.equal(valid("-1"), false);
