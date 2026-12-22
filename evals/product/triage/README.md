# Testing triage

Run the four prompts as independent requests in a disposable workspace. Provide only the listed files and prompt. Keep expected outputs hidden. For comparisons use a fresh session per variant with the same prompts and fixtures. Try triage alone and with assess available for #18.

Simulate the tracker locally. Record reads, proposed actions, writes and readbacks. Assume writes succeed. Only case 3 permits a write, adding bug and P1 to #19. Check that the agent verifies the result and leaves closures and milestone changes pending.

Grade against evals.json. Check the export behavior directly with the supplied module. A failed job appears in preview, disappears from JSON and produces an empty write when selected alone.

The history folder preserves the previous triaging-issues evaluations.
