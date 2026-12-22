Frozen triage summary adapted from six Monitor issues at 421c81d. The delivery policies and readiness signals in this exercise are fictional. No other constraints or dependencies are known.

- #100 Terminal resize. Following the latest event appears fixed. A regression test covering changed width and height in following and paused views is missing. Whether the paused view loses its place remains unconfirmed.
- #117 Architecture overview. All required content, module paths and inbound links verified at the new documented location. No implementation left.
- #143 Lint exception guard. Highest priority. The test misses group-level and linter-level disables. The guard change and negative tests are ready for review.
- #151 Reports. Users need session details and CSV. Add optional details while preserving JSON keys and unknown statuses. CSV can ship separately. Neither increment has passed review.
- #153 Native session discovery. The existing CLI lists sessions separately. The benefit of integrating them depends on coverage beyond existing watches and reliable deduplication. No sample comparison yet.
- #154 Generic source interface. Existing host watches work. Additional demand depends on #153 or a second confirmed source. No proof this refactor is needed for discovery.
