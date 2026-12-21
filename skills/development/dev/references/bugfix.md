# Bug fix

Capture a failing input and its expected result. If a focused regression test is practical, run it against the original code and check why it fails. Otherwise preserve a repeatable demonstration.

Trace the first point where the observed result diverges from the contract. Test competing explanations with an input that would produce different results under each. If reproduction fails, narrow the missing conditions and state what remains uncertain.

Fix the cause. Repeat the original demonstration under the same conditions and check a nearby valid case that a broad workaround could break. Keep useful regression coverage.
