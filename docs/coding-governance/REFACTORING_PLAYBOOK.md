# Refactoring Playbook

Use this before refactoring.

## Anti Over-Refactor Rule

Do not refactor just because code could be prettier.

Refactor only when:

- It is required to complete a requested change.
- A code health audit found a real maintainability problem.
- A file is too large and blocking safe changes.
- Duplicate logic is causing bugs.
- Mock data and real services are mixed.
- The user explicitly asked for refactoring.

## Refactor in Small Steps

Good:

1. Extract mock data to `mocks/`.
2. Extract one repeated component.
3. Move one API call into `services/`.
4. Rename unclear files only when needed.

Avoid:

- Rewriting the whole app.
- Changing UI, data, and architecture in the same step.
- Refactoring unrelated pages.
- Renaming many files without a clear reason.

## Before Refactoring

Codex should explain:

- What problem the refactor solves.
- Which files will change.
- What behavior should stay the same.
- How the result will be verified.
- What can go wrong.

## After Refactoring

Codex should verify:

- The original behavior still works.
- The changed files have clearer responsibilities.
- No real secrets were added.
- No unrelated UI changes were introduced.
- PRD or handoff notes are updated if structure affects future work.
