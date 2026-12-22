import test from "node:test";
import assert from "node:assert/strict";
import { sum } from "./sum.mjs";
test("refund", () => assert.equal(sum([100, -25]), 75));
