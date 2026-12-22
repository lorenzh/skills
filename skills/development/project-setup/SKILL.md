---
name: project-setup
description: Prepare a new or existing repository for coding agents, audit agent readiness or update project guidelines as the code evolves. Use for project conventions, architecture guidance and verified development commands. Use collie-setup for automatic Collie activation.
---

# Prepare a project for agents

Aim for a first change that a new contributor can make and verify without guessing. For an audit, preview or question, report findings without writing files or running commands that change the checkout. For setup, apply the smallest useful changes within the request.

## Inspect first

Find the project root and the scope of the intended work. Read applicable instructions, including nested rules, imports and symlinks. Identify which files clients actually read. Keep existing links intact. Do not edit targets outside the project.

Check the README, tool versions, lockfiles, scripts, CI and a representative source file with its test. Trace one likely change from entry point to check. Look for missing or conflicting guidance that would send an agent to the wrong file, command or boundary. Distinguish enforced rules from local habits. Avoid scanning unrelated code or copying private configuration.

For an empty project, start with the user's goal and known constraints. Recommend a simple structure for the first working example. Ask only if a missing decision materially changes the work. Label proposed conventions and planned steps clearly. Keep undecided product behavior out of binding rules. Defer questions that can wait until implementation. Never invent working commands, directories or dependencies.

## Make the first change easy

Use the project's existing source of guidance. If none exists, start with a short AGENTS.md unless the project requires another location. Keep local exceptions near their code. Link to detailed guides and avoid repeating rules across clients. If guidance is sufficient, leave it alone.

Include only what helps someone act:

- Where a typical change belongs, which responsibilities stay together and which boundaries to respect. Follow local patterns. Use `architect` for a real unresolved design decision.
- How to install, run, test one change and check the project, as applicable. Distinguish development tools from user requirements and optional checks.
- What must be preserved, such as generated files, compatibility or fixture restrictions. Point to existing enforcement.

Prefer a concrete example over a list of ideals. Add a lasting rule when repeated friction, a decision or a regression warrants it. Remove stale advice when evidence settles it. For unresolved conflicts, recommend a choice and explain its consequence. Preserve unrelated instructions.

Keep scaffolding, dependency changes, CI edits, global settings and automatic activation outside a guidelines request. Use `collie-setup` only when activation is requested.

## Decide how to isolate edits

For Git projects, look for a worktree rule first. Preserve existing choices. When setting up a project without one, recommend `worktrees.mode: parallel` for separate writable tasks and competing implementations. For a user who wants the primary checkout untouched, record `worktrees.mode: always` for every edit, including small fixes. Explain that this also requires separate dependency setup for solo changes. Apply a requested choice once in the shared rules. Do not silently impose a stricter policy.

Include the meaning in plain language so agents can follow the rule without the skill. For either mode, include all three points in the rule or preview:

- Give each parallel writer or competing implementation its own worktree and branch.
- Reuse a suitable checkout already assigned to that task. Leave borrowed checkouts in place.
- After the work is finished and the push is verified, remove only clean, task-created worktrees and keep the branches.

For an existing always rule, follow `worktrees` before editing the guidelines too. A setup preview creates no worktrees and changes no files.

## Check the result

Walk through the example using the guidance. Check paths, imports, links and commands against the project. Run safe, relevant checks when available and in scope. Distinguish commands inspected from those actually run. Review the diff and confirm that repeating setup would add nothing.

Report the most useful change or gap first, the evidence and any remaining decision. Keep it brief.
