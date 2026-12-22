# Release checklist

Build the checklist from project requirements. Keep evidence for each step, including steps completed before this session. Omit irrelevant stages.

## Before the trigger

- [ ] Record the candidate SHA or digest, base, destination, approvals and expected automatic actions.
- [ ] Match required checks to the candidate. Confirm any release notes, guides and downstream compatibility checks required by the project.
- [ ] For packages, inspect the archive and install it in a clean temporary directory outside the checkout. Exercise changed commands and assets. A version string alone can hide missing files.
- [ ] Check existing tags, versions and live deployments. Resolve any conflicting artifact before continuing.
- [ ] Confirm the recovery path and the exact operation approved.

## After the trigger

- [ ] Record the run ID, event, SHA and target. Poll with a deadline. Confirm any tag resolves to the intended commit.
- [ ] Check registry version and channel, or deployed digest and health. Verify a representative operation from a clean consumer or the actual target.
- [ ] Check any required back-merge or follow-up PR against the intended branch.
- [ ] Report evidence, unverified stages and remaining approvals. On partial publication, reconcile existing artifacts before resuming.
