# Code Review Checklist

Use this after code changes.

## Structure

- [ ] Are pages, components, services, mocks, utilities, styles, config, and docs separated?
- [ ] Is any file too large or doing too many things?
- [ ] Are names clear?
- [ ] Are new files necessary?

## Maintainability

- [ ] Is repeated logic avoided?
- [ ] Can another developer understand the change?
- [ ] Are comments useful?
- [ ] Is the change small enough to explain?

## Data and Services

- [ ] Is mock data separated from real services?
- [ ] Is integration logic centralized?
- [ ] Are errors handled?
- [ ] Are loading and failure paths handled?

## UI

- [ ] Does the UI follow `docs/design/UI_BASE_RULES.md`?
- [ ] Are loading, empty, and error states handled?
- [ ] Are disabled, selected, hover, and focus states handled where relevant?

## Secrets

- [ ] No token is included.
- [ ] No API key is included.
- [ ] No App Secret is included.
- [ ] No `.env` or `.env.local` is included.
- [ ] No real database URL is included.
- [ ] No private account data is included.

## Documentation

- [ ] PRD or handoff docs are updated when behavior changes.
- [ ] Run and verification steps are documented.
- [ ] Risks and unfinished items are stated.
