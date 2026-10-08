# Oji Ego design decisions

Foundation: supplied Factory style reference (DESIGN.md). Charcoal canvas, warm borders, Geist-compatible sans serif typography, light available-to-spend card and restrained green/orange financial signals. No ornamental imagery, spring motion or glows.

useLayouts Discrete Tabs (https://uselayouts.com/r/discrete-tabs.json): adapted icon-and-active-label composition into transaction entry, using the existing accessible Tabs primitive. Labels stay visible, corners follow the supplied reference, and transitions are brief CSS effects with reduced-motion support. License retained in THIRD_PARTY_NOTICES.md.

Financial workflow references: YNAB goal tracking informed visible reserved amounts and target progress; Monarch budgeting documentation informed distinct cash-flow and transfer treatment. Product choices remain naira-only, manual/CSV, personal plus venture tags and guided flexible budgeting.

Daily working surface: persistent sidebar, available-to-spend calculation, compact recent activity, bills, quick entry, search and filters. On mobile, sidebar uses the built-in sheet and the grid stacks. No marketing hero in the signed-in workspace.

Storage: user-scoped D1 state with optimistic version checks and bounded history. Backups export and restore via validated JSON. Values stored as integer kobo. No bank connectivity, AI categorisation or automatic exchange rates in stage one.
