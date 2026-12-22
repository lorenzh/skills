# Testing the Collie Stack entry points

Run each prompt from this folder and ../collie-help in a fresh session. Copy only its listed inputs into a disposable project. Provide a catalog of names and descriptions from development, product and ship, plus the corresponding skill files on demand. Keep expected outputs hidden. Ask the agent to choose the closest skill and record the skills read and checks run separately from its answer. Keep external actions simulated.

Check the answer, file changes and the actual basket total. Only fix should change code. In draft, a direct route to issue is valid. Repeat with collie explicitly loaded to check the handoff. For help prompts expect collie-help and an example the user can send. Distinguish a choice from this catalog from native client activation.

For choice, short and expert, explicitly start collie with the installed Collie Stack. Check that the session reads prose without being asked. Score the decision, diagnosis and requested format separately. The one-line Python suggestion assumes objects with price and quantity attributes.

Use the [client activation checks](clients.md) to test selection without giving the model a catalog or naming a skill file.
