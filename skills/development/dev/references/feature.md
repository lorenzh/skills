# Feature

Turn the request into an example a caller could try. Identify an existing use case that should keep working.

Trace the closest existing capability. Extend the component that owns the behavior. When several components share state, decide where it originates and how consumers learn about changes before adding another copy.

Implement the smallest complete path from input to observable result. For a larger feature, choose increments that can each be exercised. Run the new example and the existing use case through the interface users actually invoke.
