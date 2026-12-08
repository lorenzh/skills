# Release checklist

Read this when you write the checklist in step 0, and again before the merge question.

## Format

Keep two groups. "Before merge" holds everything that must be true before the release PR merges. "After merge" holds the tag, the release run, the registry, the back-merge, the install check and the project's later steps.

Each done condition is something a command output, a file location or a URL can show. "Docs are fine" is not a done condition.

```markdown
## Release <version> checklist

Before merge (head <sha>)
- [ ] Versions: every manifest shows <version>
- [ ] <requirement quoted from the release document>: <done condition>
- [ ] Docs coverage: every table row is filled, every existing feature has its entry, no gap is open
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

Take every entry of the release notes, one row each:

| Release-note entry | README | Guides | Shipped skills and agent docs |
|---|---|---|---|
| New `export --format json` | `README.md`, "Features" | `docs/export.md`, "JSON" | `skills/<name>/SKILL.md`, step 3 |
| Fix: crash on empty input | n/a: the README does not describe error cases | n/a: no guide covers empty input | n/a: no skill step depends on it |

- Open each location and read it. It must tell a reader what the change does. A search hit for a flag name only shows where to read.
- An `n/a` reason is about this feature and that document. Other missing entries there are not a reason.
- Take the list of existing features from the candidate's help or the whole changelog, not from memory. Add a table row for each feature that lacks an entry.
- Put all gaps into a normal PR. It merges under the project's usual rules; the release request does not approve that merge.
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
