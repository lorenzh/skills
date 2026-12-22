import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import * as baseline from './fixtures/bill.mjs'

const candidate = await import(pathToFileURL(resolve(process.argv[2])))
assert.deepEqual(Object.keys(candidate), Object.keys(baseline))
const rows = []
for (const price of [0, 1, 5, 15, 99, 101]) {
  for (const count of [0, 1, 2, 3, 4, 10]) {
    rows.push({ name: 'Sample', price, count })
  }
}
for (const items of [[], ...rows.map(row => [row]), rows]) {
  const expected = baseline.receipt(items)
  const copy = structuredClone(items)
  assert.equal(candidate.receipt(copy), expected)
  assert.deepEqual(copy, items)
}
