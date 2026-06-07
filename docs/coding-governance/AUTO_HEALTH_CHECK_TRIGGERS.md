# Auto Health Check Triggers

Use this when the project feels unstable.

## Trigger a Health Check When

- Page will not open.
- Page is blank.
- Page flashes or reloads repeatedly.
- Page becomes noticeably slow.
- Clicking buttons does nothing.
- Styles are broken after a change.
- Navigation routes stop working.
- Build, lint, or tests fail.
- Codex changed many unrelated files.
- A file becomes very large.
- Mock data and real services appear mixed.
- A secret might have been pasted or committed.
- The user cannot explain what changed.

## Health Check Workflow

1. Stop adding new features.
2. Identify the real page path or command.
3. Inspect recent changed files.
4. Run available project checks.
5. Open the page when possible.
6. Fix only the smallest root cause.
7. Explain root cause, changed files, verification, and remaining risks.

## Troubleshooting Prompt

```text
Please stop feature work and run a health check.
The page is slow, flashing, blank, or not opening.
Find the real route and real command, inspect recent changes, run available checks, and fix only the smallest root cause.
Do not refactor unrelated code.
```
