# Troubleshooting Prompts

Use these when something breaks.

## Page Will Not Open

```text
The page will not open. Do not add new features.
Find the real route and real command from the codebase.
Run available checks, inspect recent changes, and fix only the smallest root cause.
Explain what broke, what changed, and how I can verify it.
```

## Page Is Blank or Flashing

```text
The page is blank or flashing. Stop feature work.
Check rendering errors, route issues, data loading, state loops, and recent UI changes.
Do not refactor unrelated code.
Fix the smallest root cause and verify the actual page.
```

## Page Became Slow

```text
The page became slow. Do not redesign or add features.
Check large lists, repeated renders, heavy calculations, unnecessary requests, and recent changes.
Suggest the smallest performance fix first.
```

## Styles Broke

```text
The styling changed unexpectedly. Do not rebuild the UI.
Compare recent style and component changes, then restore the intended layout with the smallest patch.
Check light and dark mode if supported.
```

## Codex Changed Too Much

```text
You changed too many unrelated files.
Stop now and summarize exactly what changed.
Identify which changes are required for the task and which are unrelated.
Do not continue until we decide what to keep.
```
