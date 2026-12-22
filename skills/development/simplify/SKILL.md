---
name: simplify
description: Simplify an existing implementation or diff while preserving behavior. Use to remove unnecessary abstractions, duplicate decisions or redundant state, or to make a confusing code path easier to follow.
---

# Simplify code

Start with the part the user wants simplified. For a proposed change, compare it with its base so unrelated cleanup stays out of the diff. Trace one real operation through the affected callers. Identify what makes it hard to follow.

## Protect the contract

Before editing, capture representative behavior and a boundary case. Check observable outputs, errors, side effects and ordering where relevant. Record existing failures separately. For asynchronous work, include cancellation or late completion when it affects the result.

## Remove a decision or a dependency

Try deleting unnecessary work first. Look for state that can be derived, branches that reach the same result, or wrappers that only forward arguments. Keep a rule with the code that owns it. Merge duplication only when the cases must change together.

For example, if two flags represent whether a request exists, derive that fact from the request itself. Keep an independent flag if it distinguishes a cancelled request from one that has never started.

Preserve public interfaces, meaningful boundaries, and checks that protect different entry points. Favor code a reader can trace locally. Shorter code can still hide more state or require more indirection.

## Compare

Explain the practical benefit in plain language and mention any remaining tradeoff. Replay the original checks and inspect the resulting diff. Drop edits that merely move complexity or make the behavior harder to verify. Report unrelated defects separately. If no change earns its place, leave the code alone and explain why.
