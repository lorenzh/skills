---
name: pr
description: Draft or update a pull request title and description, or open a requested PR. Use review for defects or a formal merge verdict and ship for releases.
---

# Write a pull request

Find the target repository, base, head, project template and language. Read the actual branch diff from the merge base, relevant commits and linked requirements. Exclude unrelated working tree changes. If only a patch or notes are available, draft from that evidence and identify material gaps.

Make the opening understandable to someone who uses the product. Put technical evidence after it. Write a title that names the effect. Open with the behavior that changes and why a reviewer should care. For a bug, a concrete failing example often explains both. Explain implementation choices only when they help assess the change. Keep required template fields and drop optional empty sections.

Give evidence a reviewer can check. Distinguish executed checks and observed results from suggested tests, pending CI and remaining risks. Include compatibility or rollout notes when relevant. Link issues accurately. Use a closing keyword only for a fully resolved issue meant to close on merge.

For a draft, return the title and body and stop. For a requested creation or update, check the remote branch and existing PR first. Use the authorized destination and preserve human edits. Check for private details before posting. Verify the saved title, body, base and head and return the URL. If this completes the task, apply `worktrees` cleanup to temporary checkouts created for it after verifying the push. Keep pushes, merges and releases within the user's authorization.
