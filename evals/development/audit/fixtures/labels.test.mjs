import test from "node:test";
import assert from "node:assert/strict";
import { receipt, preview, publicLabel } from "./labels.mjs";

test("preview and receipt agree on the discounted amount", () => {
  const order = { count: 3, cents: 105 };
  assert.equal(receipt(order), 95);
  assert.equal(preview(order), "95");
});
test("public labels omit private notes", () => {
  assert.deepEqual(publicLabel({ title: "Pear", note: "synthetic" }), { title: "Pear" });
});
