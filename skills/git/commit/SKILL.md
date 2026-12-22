---
name: commit
description: Draft a Git commit message, split local changes into coherent commits or create a requested local commit. Use pr to describe a branch for reviewers and ship for releases.
---

# Capture one change

Check project instructions and recent subjects for language, format and required trailers. Inspect status and distinguish staged, unstaged and untracked changes. Use the staged diff for a staged commit. If nothing is staged, identify the requested change before selecting files.

Use familiar project terms. Name the specific effect in the subject. Follow repository conventions. Add a body only when the reason, constraint, migration or tradeoff would be hard to recover from the diff. Leave out process narration and unverified claims.

For a message request return only the proposed text. For a split proposal describe each independently useful change and keep its tests with it.

When asked to commit, preserve unrelated work and existing staging. Select only intended files or hunks. If the boundary is ambiguous or unrelated staged content would be included, resolve that before committing. Inspect the final proposed diff and run relevant project checks. Respect hooks. Stop on failure and report the cause.

Verify the resulting commit and remaining working tree. Report the short hash, subject and checks. Amending, pushing and opening a PR require their own scope.
