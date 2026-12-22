---
name: audit
description: Assess an existing codebase for maintainability, architecture drift, test gaps and defensive security checks. Prioritize small refactorings without editing code. Use review for a diff and project-setup for agent readiness.
---

# Audit existing code

Stay read-only. Identify the requested outcome, revision and scope. Read project rules, architecture notes, security policy and checks. For a broad request, sample a few important workflows and say which you covered. Never imply repository-wide coverage from a sample.

## Follow real changes

Trace a likely change through a caller, the rule or state it depends on and a test. Look for independent reasons to edit the same module, decisions repeated across paths, dependencies that cross a project boundary and behavior that is hard to test in isolation. Use history, lint exceptions or file size to choose where to look. None proves a problem alone.

Try to disprove each finding. Compare a second caller, look for intentional differences and check whether an existing test already protects the behavior. Run relevant non-destructive checks where possible. Separate observed results from suggested checks.

## Include security

Check how documented controls are maintained and tested, such as permission decisions, data minimization, redaction and safe handling of user content. Use existing defensive tests and synthetic data. Keep secrets and private records out of reports. Respect private reporting rules. Distinguish a missing test from a failed control. State what remains unverified. Report confirmed defects separately from behavior-preserving cleanup.

## Recommend the smallest useful change

Rank up to three findings per project by practical impact, evidence, effort and risk. Lead with the change worth doing first. For each, cite the source location, explain what becomes easier and name one bounded change, what must stay the same and a check that would catch a regression. Mention a real downside when it affects the choice.

Skip cosmetic churn, speculative abstractions and broad rewrites. If nothing warrants action, say so. Stop at recommendations. Leave design decisions to `architect` and implementation to `refactor` when requested.
