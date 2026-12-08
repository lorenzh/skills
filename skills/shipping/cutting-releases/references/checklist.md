# Release checklist

Read this when you write the checklist in step 0, and again before the merge question.

## Format

Give every requirement of the release document its own box, also one already done before this release run. Check it with its evidence.

Keep two groups. "Before merge" holds everything that must be true before the release PR merges. "After merge" holds the tag, the release run, the registry, the back-merge, the install check and the project's later steps.

Each done condition is something a command output, a file location or a URL can show. "Docs are fine" is not a done condition.

```markdown
## Release <version> checklist

Before merge (head <sha>)
- [ ] Versions: every manifest shows <version>
- [x] <requirement already done, for example the release PR is open>: <evidence>
- [ ] <requirement quoted from the release document>: <done condition>
- [ ] Docs coverage: every release-note entry and existing feature has a row, every cell is filled, no gap is open
- [ ] Candidate: the packed build passes the smoke test
- [ ] CI: required checks pass on <sha>, or none are required

After merge
- [ ] Tag <tag> is on <commit> and the release run passed
- [ ] Registry: <pkg>@<dist-tag> = <version>
- [ ] Back-merge is merged, or the release branch is main
- [ ] Installed `<cli> --version` prints <version>
```

Check a box only after you saw the evidence, and write the evidence behind it. If the head moves, check the before-merge boxes again.

## Docs coverage

One row for every release-note entry and every existing user-facing feature, covered or not:

| Release-note entry or feature | README | Guides | Shipped skills and agent docs |
|---|---|---|---|
| New `export --format json` | `README.md`, "Features" | `docs/export.md`, "JSON" | `skills/<name>/SKILL.md`, step 3 |
| Fix: crash on empty input | n/a: restores a listed feature; the README lists features, not fixes | n/a: restores the behaviour `docs/export.md` already describes | n/a: the fix changes no step an agent takes |
| Existing `add` (older release) | `README.md`, "Features" | `docs/basics.md`, "Adding" | `skills/<name>/SKILL.md`, step 1 |
| Existing `import` (older release) | `README.md`, "Features" | gap | gap |

- A bare yes is not a place; name the section or line.
- Open each location and read it. It must tell a reader what the change does. A search hit for a flag name only shows where to read.
- An `n/a` reason names what the document is for and why this feature falls outside it. Other missing entries there are not a reason.
- Take the existing features from the candidate's help or the whole changelog, not from memory.
- Put all gaps into a normal PR, unless the project's release document names another path. The fix merges under the project's usual rules; the release request does not approve that merge.
- After the fix merges, bring it into the release branch and check the rows again.

## Candidate smoke test

Test what users get, not the source checkout. A package can miss files that the checkout has. For npm:

```sh
tmp=$(mktemp -d)
npm pack --pack-destination "$tmp"
npm install --prefix "$tmp/app" "$tmp"/*.tgz
"$tmp/app/node_modules/.bin/<cli>" --version
```

- Run the main commands and every new command and flag in the notes. Record each command and its result.
- A public contract is what other code relies on: CLI output, an API, a file format or a protocol. If one changed, run the downstream consumers' tests against the candidate.
- If a command fails, fix it in a normal PR, rebuild and test again.
- If you cannot reach a consumer or an environment, leave the box unchecked and say what is missing.

## The merge question

Ask only when every before-merge box is checked. Send the PR number and head SHA, the full checklist and the docs table.

While a before-merge box is open, send the full checklist, then what you are doing about each open box and what you need from the user. A deadline does not check a box.
