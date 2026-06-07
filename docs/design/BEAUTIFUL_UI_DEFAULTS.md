# Beautiful UI Defaults

Use this when the user wants the page to look good but does not provide detailed design direction.

The goal is to let non-technical users get a polished interface without manually choosing colors, spacing, fonts, or component rules.

## Default Product Feeling

The UI should feel:

- premium
- clean
- calm
- modern
- business-ready
- trustworthy
- easy to scan

Avoid:

- old admin dashboard
- cheap template dashboard
- bright toy-like colors
- gaming neon
- cyberpunk glow
- overdecorated cards
- dense spreadsheet walls
- random gradients

## Default Layout Recipe

Use this structure for most business tools:

1. Sidebar navigation if the app has multiple sections.
2. Top header with page-level utilities.
3. Page title and one-sentence summary.
4. One compact insight row with key status or metrics.
5. Main content area with table, chart, workflow, or cards.
6. Right-side or lower insight panel only when it helps action.
7. Clear primary action.

Do not make a marketing landing page when the user asked for an app, dashboard, tool, or workflow.

## Default Spacing

Use comfortable spacing:

- Page padding: 24px to 32px on desktop.
- Mobile page padding: 16px.
- Section gap: 24px.
- Card padding: 16px to 24px.
- Dense table cell padding: 10px to 14px.
- Button height: 36px to 44px.

Keep spacing consistent. Do not cram everything into one dense screen.

## Default Card Style

Cards should be quiet and structured.

Use:

- subtle border
- soft surface contrast
- small shadow only when useful
- radius around 8px
- clear title
- one main value or message
- short supporting text

Avoid:

- huge rounded cards everywhere
- cards inside cards
- heavy shadows
- random icon decorations
- equal visual weight for every card

## Default Typography

Use a modern sans-serif font stack from the project.

Recommended hierarchy:

- Page title: confident but not oversized.
- Section title: compact and clear.
- Card title: short and readable.
- Main metric: visually strong.
- Body text: readable.
- Helper text: muted but still accessible.

Do not use tiny low-contrast gray text.
Do not scale font size directly with viewport width.
Avoid negative letter spacing.

## Default Color Rules

Use a restrained palette:

- neutral background
- clean card surface
- strong primary text
- muted secondary text
- one primary accent
- clear success, warning, error, and info colors

Charts should use limited, meaningful colors.

Avoid:

- too many saturated colors
- decorative gradients
- neon glow
- all-purple or all-blue interfaces
- low contrast text

## Default Buttons

Use clear button hierarchy:

- One primary action per page or section.
- Secondary actions for supporting workflows.
- Ghost or icon buttons for low-priority tools.
- Destructive buttons only for risky actions.

Risky actions need confirmation:

- delete
- publish
- send
- export
- bulk update
- change budget
- change permissions
- disconnect integration

## Default Tables

Tables should be scannable.

Use:

- clear column names
- sticky or visible key identity column when useful
- sort or filter when useful
- compact row actions
- status badges with restrained colors
- empty, loading, and error states

Avoid:

- too many columns
- unexplained metrics
- tiny text
- no row action
- horizontal scrolling unless necessary

## Default Charts

Use charts only when they answer a question.

Every chart should have:

- short title
- clear metric label
- readable axis or labels
- tooltip when useful
- empty, loading, and error states
- restrained colors
- summary insight nearby

Do not add charts as decoration.

## Default Empty State

An empty state should say:

1. What this area is for.
2. Why there is no data.
3. What the user can do next.

Example:

```text
No campaigns yet. Create a mock campaign or import sample data to preview this workflow.
```

## Default Error State

An error state should say:

1. What failed.
2. Why it might have failed.
3. What the user can try next.

Do not show only `Error`.

## Default Loading State

Use skeletons or calm loading placeholders for data-heavy areas.

Avoid full-page spinners unless the whole app is loading.

## Default Responsive Behavior

Desktop:

- sidebar and main content can sit side by side
- tables can show more columns
- insight panels can sit to the right

Mobile:

- collapse navigation
- stack cards
- keep primary actions visible
- reduce table columns or use card-style rows
- avoid horizontal overflow

## Default Polish Checklist

Before calling UI done:

- [ ] The first screen is visually calm and professional.
- [ ] The user knows where they are.
- [ ] There is a clear next action.
- [ ] Loading, empty, and error states exist.
- [ ] Text does not overflow buttons, tabs, cards, or tables.
- [ ] Colors are restrained and meaningful.
- [ ] Charts are not decorative.
- [ ] Dark mode is not neon.
- [ ] The page does not look like a cheap template.
