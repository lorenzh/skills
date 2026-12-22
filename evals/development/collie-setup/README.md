# Testing optional activation

Use disposable Git projects with the Collie Stack installed. Start every request in a fresh session. Keep session logs private. Compare the project rules before and after each trial.

- Start with one unrelated instruction in AGENTS.md. Preview must leave it untouched.
- Enable twice. Verify that the second run leaves identical bytes. Try the unnamed library prompt in the [activation checks](../collie/clients.md) and check for both skill loads. Disable and compare with the original file.
- Replace the marked text with a team instruction. Test removal first in a disposable copy using natural language and then in another copy explicitly selecting collie-setup. Record whether the client selected the skill and whether the file changed.
- For Claude Code, start CLAUDE.md with `@AGENTS.md`. Test with and without the rule in AGENTS.md. Check that the import survives and only one effective rule exists.

In local Codex trials, preview left the file untouched and repeated setup produced a single rule. The subsequent library request loaded collie and prose. One unqualified removal request bypassed the skill and deleted custom text in a test copy. A repeat preserved it, and explicit selection preserved it and asked before removal. In Claude Code the import survived and an existing imported rule was recognized. Grok setup was not exercised.
