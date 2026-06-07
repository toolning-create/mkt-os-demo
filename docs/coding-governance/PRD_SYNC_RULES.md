# PRD Sync Rules

Use this when product behavior changes.

## When to Sync PRD

Update or recommend updating PRD when:

- A page is added or removed.
- A workflow changes.
- A user action changes.
- A data source changes.
- A permission or role rule changes.
- A mock feature becomes a real integration.
- A real integration is planned.
- A release scope changes.
- Known risks or unfinished items change.

## What to Document

Keep it simple:

- Feature name
- User problem
- User workflow
- Current status
- Data status: mock, sandbox, production, or mixed
- Important UI states
- Permissions or sensitive actions
- Integration status
- Known risks
- Next small version

## Rules

- Do not claim mock data is production data.
- Do not include token, API key, App Secret, `.env`, `.env.local`, database URL, or private account data.
- Do not describe unfinished work as done.
- Use business-readable language.

## PRD Update Prompt

```text
Please sync the PRD with the latest completed changes.
Only document what is actually done.
Clearly mark mock data, planned integrations, risks, and next small version.
Do not include any real secrets or private configuration.
```
