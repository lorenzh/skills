---
name: collie-setup
description: Manage the Collie rule in AGENTS.md or CLAUDE.md. Use when someone wants to preview, enable, check, disable or remove automatic Collie activation for a project.
---

# Set up Collie for one project

Explain briefly in the user's language. The benefit is starting without knowing skill names. The tradeoff is that a shared project rule can affect teammates and add context to new tasks. Installing the skills alone leaves project rules unchanged.

## Check the project

Identify the requested project root and client. For Codex or Grok use AGENTS.md. For Claude Code read CLAUDE.md and any imported AGENTS.md before editing. Keep Claude-only changes in CLAUDE.md. If shared setup is requested and CLAUDE.md imports AGENTS.md, place the rule in AGENTS.md once. Inspect applicable overrides, imports and existing Collie instructions first. Avoid duplicate rules and flag conflicts. Stay inside the project. Leave global settings, trust, permissions and unrelated instructions alone.

Check whether the client can see collie, collie-help and prose, allowing for plugin prefixes. If missing, explain what needs installing before enabling. Removal does not require the other skills.

## Apply the requested scope

For a question, preview or status check, leave files unchanged. Show the proposed file and effect before editing. If the user already requested activation, proceed. Otherwise wait for a decision.

To enable, append this block once to the effective file, creating it if needed. Start the opening marker on the next line without inserting a blank separator. If an equivalent rule already applies, leave it alone.

```markdown
<!-- collie-setup:start -->
For a new software project, an app idea or an unclear development task, read the installed collie skill before answering, even if the user does not name it. For questions about using Collie, read collie-help instead. Skip this rule for unrelated requests.
Before changing or removing this rule, read collie-setup. Preserve custom instructions, including any inside the markers.
<!-- collie-setup:end -->
```

To disable, compare the entire marked block with the template first. Remove only an exact match. The previous template ending at “Skip this rule for unrelated requests.” with the same markers is also valid. Remove the closing marker’s line ending with the block. Preserve the surrounding text and spacing. Preserve manual rules and report any that still apply. Treat incomplete markers, multiple blocks or any edited wording as user content. Leave it intact, explain the difference and ask before changing it.

Read back the result and check that other content is intact. Report the file changed or why nothing changed. To verify activation, start a fresh session with an unnamed project question. Only claim success when both collie and prose loads are observed. Never start paid sessions just for setup.
