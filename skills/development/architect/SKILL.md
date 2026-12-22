---
name: architect
description: Design a software change when ownership, data flow, or interface boundaries are unclear. Use to compare designs before implementing a new capability or restructuring a subsystem.
---

# Design the change

Read the project’s guidelines, enforced checks and nearby examples first. Where they leave room, recommend the simplest design that fits this project. Decide routine details yourself. Ask only when a missing requirement changes the choice and the project cannot answer it. Explain that choice through its practical consequences.

Trace one real operation from its entry point to its observable effect. Identify who owns the data, who may change it, and which constraints callers rely on. Separate today's requirement from possible future extensions.

## Find the decision

Ask what must change together and what should vary independently. Use a second concrete example to challenge a proposed abstraction. If both examples fit an existing boundary, extend it there. If they differ, keep their specific mechanics close to their respective owners.

Compare the design with the smallest viable change to the existing structure. Add an abstraction only when it removes concrete complexity or supports a required variation. For example, putting retry logic in each client allows different recovery policies. Centralizing it can prevent nested retries when several layers handle the same failure. Decide from the actual failure modes and who controls the operation.

## Make the design testable

Sketch the smallest useful interface in the project's own vocabulary. Walk a normal operation and an awkward case through it. For stateful work, distinguish a logical identity from the instance currently responsible for it. Trace creation, replacement, cancellation and removal. Decide what happens if an old instance delivers a late event after its replacement takes over. Check that callers can distinguish valid states without inferring intent from incidental values.

Explain the choice first in terms of what gets easier and what becomes harder. Keep implementation details for readers who need them. Name the callers that must migrate together and a check that would expose a bad assumption. Preserve existing behavior during a refactor. For design-only requests, return the recommendation and its evidence without editing the project. During implementation, keep the sketch inline unless the project needs a durable design document.
