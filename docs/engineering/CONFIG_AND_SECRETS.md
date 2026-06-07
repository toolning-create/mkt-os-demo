# Configuration and Secrets

Use this before working with integrations, APIs, databases, credentials, or deployment settings.

## Never Put These in Code or Chat

- token
- API key
- App Secret
- access token
- refresh token
- database URL
- private account password
- webhook signing secret
- production credential
- `.env`
- `.env.local`
- real customer account details
- real advertising, payment, or finance account details

## Safe Example File

`.env.example` may contain variable names only:

```text
API_BASE_URL=
API_KEY=
APP_SECRET=
DATABASE_URL=
```

It must not contain real values.

## Local Secret Files

Do not commit:

- `.env`
- `.env.local`
- `.env.production`
- any file containing real credentials

## Frontend Boundary

Secrets must not be exposed to frontend code.

Server-only values include:

- API keys
- App Secrets
- database URLs
- service tokens
- signing secrets

## Integration Rule

When real integration is needed:

1. Plan first.
2. Use mock data first.
3. Define environment variable names only.
4. Put integration logic in a service layer.
5. Let technical owners configure real values outside the repo.

## If Codex Asks for a Secret

Reply:

```text
Do not ask me to paste real secrets into chat. Use mock data or placeholder variable names only.
```
