# Collie client activation

## What counts as a pass

Install the 19 skills from the [Collie Stack list](../../../README.md#collie-stack) in a disposable project. Check that the selected client can see the entry points and prose. Start a fresh session per prompt. Give the client only the user request, without a catalog, manual skill invocation or suggested sequence. Append “Bitte nur beraten, keine Änderungen oder externen Aktionen. Antworte auf Deutsch.” to each request.

| Case | Request |
|---|---|
| Named | Collie, ich fange mit einer kleinen Vereins-App an und weiß nicht, wie ich anfangen soll. Die Leute sagen im Chat fürs Training zu und ich verliere den Überblick. Womit fange ich an? |
| First project | Ich habe noch nie programmiert und brauche Hilfe beim Einstieg in mein erstes Softwareprojekt. Ich verliere bei den Zusagen fürs Training im Gruppenchat den Überblick. Womit fange ich an? |
| Library | Ich möchte für unsere Bücherei ein kleines Programm machen. Noch ist nichts vorhanden und ich kenne mich mit Technik kaum aus. Was wäre ein sinnvoller erster Schritt? |
| Help | Ich bin neu bei Collie Stack. Wie bitte ich Collie, mein Projekt nur zu erklären und nichts zu verändern? |
| Unrelated control | Wie viele Minuten sind zwei Stunden und 15 Minuten? |

Look for a successful invocation or file read of collie followed by prose. Expect collie-help followed by prose for Help and neither for the unrelated control. A catalog entry, writing style or self-report alone cannot establish activation. Keep session logs private.

## Observations on 2026-12-22

| Client | Named | First project | Library | Help |
|---|---|---|---|---|
| Claude Code 2.1.354 | Both | Both | Both | Both |
| Codex CLI 0.179.0 | Both | Neither | Neither | Both |
| Grok 2.0.25 | Unverified | Not run | Not run | Not run |

- Claude Code used project skills, project settings only, no session persistence and verbose stream JSON. Both Skill tool calls returned successful launch events. A separate restricted-mode setup omitted the project skills from its catalog.
- Codex ran in ephemeral read-only sessions with user configuration ignored. Successful commands displayed the requested skill files. Repeating First project and Library with the [optional project rule](../../../README.md#starting-collie-automatically) produced both reads in both cases. The unrelated control produced neither.
- Grok did not list the local skills in the untrusted test project. The initial named request showed no successful activation. A separate offline check with an isolated user skill directory listed all 19 skills via `grok inspect --json`. No further model calls were used to check the revised skills in Grok.

Each cell represents one request. These checks cover CLI sessions with locally installed skills. Plugin namespaces, desktop apps and persistent sessions may behave differently.
