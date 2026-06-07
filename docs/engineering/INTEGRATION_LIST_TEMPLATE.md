# Integration List Template

Use this before connecting real APIs, databases, analytics tools, ecommerce platforms, ad platforms, CRMs, warehouses, automation tools, or AI services.

Do not include real secret values.

## Integration Inventory

| Name | Purpose | Status | Data Direction | Sensitivity | Owner |
| --- | --- | --- | --- | --- | --- |
| Example service | Pull report data | Planned | Read | Internal | TBD |

Status options:

- Planned
- Mock
- Sandbox
- Production
- Deprecated

## Configuration Variables

| Variable | Purpose | Frontend Safe | Required Locally | Notes |
| --- | --- | --- | --- | --- |
| `EXAMPLE_API_BASE_URL` | API base URL | Depends | No | Placeholder only |
| `EXAMPLE_API_KEY` | Server-side API key | No | No | Never commit real value |

## Service Layer Plan

- Service folder:
- Server route or backend entry:
- Mock fallback:
- Error handling:
- Rate limit handling:
- Logging approach:

## Security Questions

- [ ] Does this require a secret?
- [ ] Is the secret server-only?
- [ ] Is there a mock path?
- [ ] Are real values excluded from docs, logs, screenshots, tests, and chat?
- [ ] Is `.env.example` names-only?

## Rollout Plan

1. Mock data
2. Sandbox test
3. Internal review
4. Permission and error review
5. Production configuration by technical owner
