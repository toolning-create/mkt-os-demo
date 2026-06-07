# MKT OS v0.2 Demo Handoff

## Project Purpose

MKT OS v0.2 is a local mock demo for a Campaign Cockpit.
It helps marketing leaders see how high-impact signals can challenge or support a Campaign judgement, then confirm an updated alignment and next actions.

## Current Status

- Done: one-page Campaign Cockpit demo.
- Mock-only: campaign stages, judgement map, high-impact signal, data evidence, AI recommendation, confirmation result, and next actions.
- Not included: real APIs, AI APIs, login, permissions, database, production integrations, or real customer/account data.
- Needs review: whether the page clearly feels like a live campaign operating layer rather than a BI dashboard, project board, or AI chat assistant.

## How to Run

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

## How to Verify

```bash
npm run check
```

Manual checks:

- Open the page and confirm the first screen shows Campaign Cockpit, current stage, unified message, key question, and stage track.
- Confirm the Judgement Map centers on the current Campaign judgement and surrounds it with support signals, challenge signals, validation questions, and message bridge.
- Confirm key data appears as judgement evidence rather than a KPI wall.
- Confirm the High-impact Signal clearly links to the Campaign judgement.
- Confirm AI Recommendation uses business reasoning and says AI suggests but does not decide.
- Click `确认判断更新` and confirm the result area changes to updated alignment and next actions.
- Refresh the page and confirm the demo resets to the mock initial state.
- Confirm no real token, API key, App Secret, `.env`, database URL, or private account data is present.

## Data Status

Mock data only.

Mock data lives in:

```text
src/mocks/campaignMemoryMock.js
```

## Risks

- UI is still a local static demo.
- AI reasoning is simulated copy, not a real model output.
- Confirmation state is in-memory only and resets on refresh.
- Stage switching is represented in the data and UI, but there is no full stage-management workflow yet.
- Weekly meeting agenda packs are intentionally deferred to a later small version.

## Next Small Version

- Add a weekly agenda pack view that turns high-impact signals into meeting topics.
- Add light stage switching for `预热期`, `爆发期`, and `增长期`.
- Add mock comments around a high-impact signal before confirming judgement updates.
