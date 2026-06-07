# Engineering Rules

Use this before changing code.

## Goal

Code should be clear, maintainable, traceable, and easy to hand off.

## Core Rules

- Keep pages, components, services, mocks, utilities, styles, config, and docs separated.
- Do not put all logic into one large file.
- Do not copy and paste large repeated logic.
- Do not create meaningless temporary files.
- Do not generate code that cannot be explained.
- Keep mock data separate from real integration code.
- Use clear names for files, components, functions, data structures, and configuration keys.
- Add comments only when they explain why something exists.
- Prefer small focused modules over large mixed-purpose files.

## One Small Version Rule

Each task should produce one clear small version.

Good:

- Build the first mock version of a dashboard.
- Add empty and error states to one page.
- Fix one page that fails to load.
- Add one integration plan without writing real integration code.

Avoid:

- Build the entire system at once.
- Redesign all pages while adding one feature.
- Refactor the whole app while fixing one bug.

## Before Coding

For non-trivial tasks, explain:

- Goal
- Files likely to change
- Data source: mock or real
- UI impact
- Integration or secret risk
- Verification method

## After Coding

Always explain:

- Files changed
- Why they changed
- How to run
- How to verify
- Risks or unfinished items
