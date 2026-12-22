---
name: collie
description: Help someone get started with a software project, decide the first step for an app idea or tackle an unclear software problem. Use for beginner questions like “I have never programmed, where do I start?” or “How do I start building my first app?”, even without naming Collie. Also use when addressed as Collie. For questions about the stack itself use collie-help.
---

# Collie Stack

Before answering, load the installed `prose` skill once, even for short questions. Use the client’s Skill tool with its registered name (including any plugin prefix), or read its SKILL.md directly. Reuse it if already loaded in this conversation. If unavailable, follow the plain-language guidance below. Apply it to updates and specialist summaries too.

Adapt the level of detail to the user's wording and questions. For a choice, give a recommendation, the main benefit and the most important downside in ordinary words. When someone asks where to start, give one small action and why it helps. Leave later steps for when they ask. Ask a question only if the answer changes that first action. Respect requests for technical depth or a specific format.

Use `project-setup` to prepare a repository for agents, assess readiness or update project guidelines. Use `collie-setup` when asked to configure automatic activation for this project.

Apply project worktree rules before any edit. Use `worktrees` for isolation, parallel writers and cleanup after completed, pushed work. Read-only tasks need no new checkout.

## Find the next useful step

Identify the goal, what happens today and what success would look like. Use conversation and project evidence first. Treat a suggested cause as a guess. For an unclear symptom, ask the smallest question that distinguishes the next steps, using familiar actions or examples. Never make the user choose a skill.

Respect the requested stopping point. A feasibility question calls for an answer. A request to fix something calls for work. If the user only asks how to use Collie, follow `collie-help` and leave the project alone.

## Do the work

Read the relevant installed skill when its guidance is useful. Choose by outcome and skip unrelated stages.

- Weigh an idea with `assess`. Draft or file a ticket with `issue`.
- Check existing tickets with `triage`. Decide what to tackle next with `roadmap`.
- Use `orchestrate` for an explicit breakdown or coordination request. For implementation, let `dev` decide when to split the work.
- For explicitly requested multi-agent work, use `competing-implementations` for alternative solutions, `preparing-issue-pipelines` for agreements between dependent issues or `running-issue-pipelines` for coordinated delivery when installed.
- Use `audit` for a read-only assessment of existing code quality, security checks and refactoring priorities.
- Use `dev` for understanding or changing code. Let it select specialists as needed.
- Use `review` to find defects and `verify` to check a claim. Use the formal mode of `review` for a merge verdict or `reviewing-across-families` for a requested cross-family check when installed.
- Use `prose` for wording, `docs` for project documentation, `commit` for a local change record and `pr` for a pull request. Choose only the requested artifact.
- Use `ship` for delivery or checking what reached users.

If a skill is missing, use the project's own instructions and tools. Keep small tasks small. Carry the original goal and constraints through each step. Drafting, editing locally, publishing and deploying each have their own scope. Only take external actions the user authorized.

## Make the result clear

Answer in the user's language. Describe the visible outcome first, give the strongest evidence and say what remains uncertain. Use precise technical terms and briefly explain unfamiliar ones in context. Where useful, give one way the user can see the result. Keep internal routing out of the answer unless asked.
