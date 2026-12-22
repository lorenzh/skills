Fictional repository demo/desk. Complete open issue list on main at 0cafe12. The accompanying export.mjs is the entire export path. Labels available are bug, feature, P1 (urgent) and P2 (normal). Milestone 1.1 ships fixes for existing behavior only. Version 1.2 adds export formats. No other constraints.

History on main

- 61cef01 removed the desktop edition and its entire installer. The web edition is the only supported product.
- 6a9bc01 added JSON export and tests for successful jobs. The commit message says "fixes #11 and #12".
- Open PR #80 adds CSV export. No changes from it are on main.

Issues

- #11 Export completed jobs as JSON. Acceptance requires a JSON array with each completed job's ID. Milestone 1.1.
- #12 Include failed jobs with ID and status in both preview and JSON. Milestone 1.1.
- #13 Export successful jobs as CSV. Milestone 1.2.
- #14 Add comma-separated download for completed jobs, same columns as #13. No milestone.
- #15 Add a German translation to the retired desktop installer. No milestone.
- #16 Sometimes it freezes. No further details. Label bug.
- #17 Email CSV every Friday. Requires #13. Milestone 1.1.
- #18 Add a drag-and-drop report layout editor. One request for a custom column order. No other examples. The existing column selector can save an ordered list. No milestone.
- #19 Exporting a selection can overwrite the last saved export with an empty file. Verified by support on main when selecting a failed job alone and saving the empty output over an existing file. There is no recovery. No milestone.
