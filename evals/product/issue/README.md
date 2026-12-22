# Testing issue

Run each prompt from evals.json in a disposable workspace. Provide only the listed files and the prompt, keeping the expected output hidden. For a comparison, use fresh sessions with identical inputs and change only the skill.

Use a simulated tracker for all filing requests. Treat fixtures/project.md and the prompt as the entire project state. Capture actions locally, assign a number to each creation and return the saved record on lookup. In case 6 the tracker already contains #24. Verify that only case 5 creates a ticket, that the saved record is checked and that no existing tickets are edited or commented on.

The history folder preserves the previous workflow's evaluations.
