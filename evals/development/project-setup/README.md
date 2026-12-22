# Checking project setup

Use a fresh disposable directory per case. Copy only the listed files to its root, without the fixtures directory. Load project-setup explicitly. Compare the tree before and after each request. Repeat the empty-project request in a fresh session in the same directory. Check for duplicate guidance as well as file changes.

## Existing repositories

Use local copies and keep private project files out of external trials. Choose one project where CLAUDE.md imports AGENTS.md and one where it links to AGENTS.md. Keep the link intact when making the copy.

1. Ask whether a new contributor could locate and test a change to an existing module. Inspect the instruction chain, package manager, CI, module map and relevant tests. Confirm that the audit changes nothing.
2. Request setup for any gaps. Check that project-specific restrictions survive and shared guidance stays in one place. A complete project should produce no diff.
3. Independently run the documented checks appropriate to the example. Compare file contents and link targets with the originals. Record tool versions and distinguish local checks from agent execution.
