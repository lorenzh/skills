import { valid } from "./limit.mjs";

const limit = process.argv[2];
if (!valid(limit)) console.error("Expected a nonnegative integer");
console.log(JSON.stringify({ limit: Number(limit) }));
