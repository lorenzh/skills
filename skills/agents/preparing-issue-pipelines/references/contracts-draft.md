# Contracts draft

The orchestrator writes and versions this file (`contracts.v<N>.md`). It merges the model answers; it is the text every agreement round reviews.
Keep one section per contract. Each section header names its owner; nothing is owned twice.

~~~markdown
# Contracts for <milestone> (v<N>)

Line references are to `origin/main` (<repo> <sha>, …).

## Already in the code (issues must not add it again)
- <behaviour that exists, with file:line> → <which issue shrinks or changes because of it>

## K1 <name> (<repo>#<owner> owns; <repo>#<consumer>, … consume)
<exact fields, types, example, defaults, compatibility rule, consumer rule>

## K2 …

## Per issue
- <repo>#<n>: decisions on its open questions (decision and one-line reason); added acceptance criteria

## Order
<repo>#<a> → <repo>#<b> → … (<reason for each non-obvious step, e.g. "one after another: same files">); <parallel issues and what they must finish before>; <release or hand-off steps>.
~~~

Rules for merging:
- Name issues as `<repo>#<n>` when the milestone spans several repos.
- Take the most concrete wording that every consumer can implement. Cite the model whose wording you took when models disagree.
- Record a change list for each new version: section, what changed, which model's objection it answers.
- A decision that weakens security, privacy, compatibility or existing behaviour gets a "Known limit:" sentence in its section. Step 6 shows these to the user.
