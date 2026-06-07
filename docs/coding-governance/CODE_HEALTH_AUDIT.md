# Code Health Audit

Use this when checking whether a project is becoming hard to maintain.

## What to Inspect

### Structure

- Are files too large?
- Are responsibilities mixed?
- Are pages, components, services, mocks, utilities, config, and docs separated?

### Duplication

- Is the same logic repeated?
- Are similar components copied many times?
- Are constants repeated instead of shared?

### Data and Integrations

- Is mock data separated from real services?
- Is integration logic centralized?
- Are errors handled clearly?
- Are loading and failure states handled?

### Secrets

- Is there any token?
- Is there any API key?
- Is there any App Secret?
- Is there any `.env` or `.env.local`?
- Is there any real database URL?
- Is there any private account data?

### UI Quality

- Does the page look professional?
- Are required states present?
- Is the user guided to a next action?

### Performance

- Are heavy computations happening in page rendering?
- Are huge lists rendered without care?
- Are unnecessary requests or re-renders likely?

### Documentation

- Does the PRD match the current behavior?
- Are run and verification steps documented?
- Are risks and unfinished work visible?

## Output Format

Use this format:

| Severity | Issue | Evidence | Why It Matters | Suggested Fix |
|---|---|---|---|---|

Severity:

- P0: security, data loss, app unusable
- P1: important bug or severe maintainability issue
- P2: medium maintainability or UX issue
- P3: cleanup or improvement

## Rule

Do not fix during audit unless the user explicitly asks.
