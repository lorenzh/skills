# Refactoring

Name the complexity to remove and the behavior to preserve. Find callers that depend on return values, error handling, ordering or side effects. Capture representative outputs before editing, including a boundary case.

Change one responsibility at a time. Migrate affected callers together and check for external consumers before deleting an interface. Keep unrelated behavior fixes separate.

Replay the same inputs and compare outputs and effects. Investigate differences before updating expectations. Explain which dependency, duplicate decision or source of mutable state the change eliminated.
