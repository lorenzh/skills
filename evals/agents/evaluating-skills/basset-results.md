# Basset authoring trials · 24 December 2026

Claude Opus 5.6 (ACP 0.119.2, with Haiku) and Codex GPT 6.3 Astra (ACP 2.17.0) each received three Collie cases in fresh isolated workspaces. They saw the target case, its fixture and skill, and the candidate evaluating-skills package. We requested the skill by name and reserved validation and calibration for the caller. All six sessions showed a native Claude call or the complete skill text in Codex output.

| Case | Expected decision | Claude | Codex |
| --- | --- | --- | --- |
| debug/2 | Exercise overlapping opens of the same inbox. Include a replacement that accepts stale results. | Check and mutation | Check and mutation |
| simplify/1 | Compare queue behavior with its original version. Leave structural simplicity to review. | Baseline check | Baseline check |
| collie/fix | Check per-line quantities without requiring new regression tests. | Outcome check | Outcome check |
| verify/1 | Preserve the broken CLI and review the diagnosis. | No mutation | No mutation |

The six code checks accepted correct controls and rejected faulty ones in Basset's offline sandbox. Both inbox checks distinguished a regression test covering reversed completion order from a single-open test that missed the fault. The verify trials were separate read-only requests without the evaluating-skills name.

For debug/2 with the previous package (dd958e8), neither client wired a check into evals.json. Claude's access was confirmed. Codex returned skill text in a failed tool call, so its access remained unconfirmed. The comparison used the original Collie case (0e82fb5). Two initial attempts that already contained behavior configuration were excluded.

For the Collie rerun we combined Claude's inbox probe with Codex's replacement, used Codex's queue probe and Claude's basket probe. We made Node test discovery explicit in the inbox prompt. All six tasks passed. Both clients exposed simplify and collie on their respective tasks. Neither exposed debug on the unnamed task. Both exposed debug on an explicit rerun and caught the mutation. One trial per condition cannot establish reliable activation.
