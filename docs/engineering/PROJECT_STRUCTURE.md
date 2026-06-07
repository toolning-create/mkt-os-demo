# Project Structure

Use this as a generic structure guide.

Frameworks use different folder names, but responsibilities should stay clear.

```text
app/ or pages/       User-facing pages and routes
components/          Reusable UI components
services/            API and integration service layer
mocks/               Mock data for local development and demos
lib/                 Shared utilities and helper functions
styles/              Global styles, tokens, and theme rules
config/              Non-secret configuration
docs/                Product, design, engineering, and handoff docs
public/ or assets/   Static images, icons, and public files
```

## Rules

- Pages should organize page-level workflow.
- Components should be reusable and focused.
- Services should own external API or integration logic.
- Mocks should not be mixed with real service code.
- Config should not contain real secrets.
- Docs should explain setup, decisions, risks, and handoff.

## When Files Become Too Large

Split by responsibility:

- UI into components
- API calls into services
- demo data into mocks
- calculations into utilities
- settings into config
- long explanations into docs
