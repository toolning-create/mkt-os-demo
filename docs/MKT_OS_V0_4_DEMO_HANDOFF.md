# MKT OS v0.4 Demo Handoff

## What Changed

v0.4 turns the demo from a Marketing OS home page into a more tangible operating shell:

- Left side: system navigation for Workspace, Campaign Center, Marketing Calendar, Data Hub, and Role Setting.
- Middle: filtered Campaign list as the marketing calendar entry point.
- Right side: a clickable Campaign Operating Tree.
- Detail panel: selected node explains what happened, why it matters, and what should happen next.

## Core Demo Logic

The page now makes the loop visible:

1. Master Brief locks context.
2. Function Briefs split the context for KOL, Ads, Community, and Local Ops.
3. Todo items execute and return results.
4. Signal nodes show high-impact feedback.
5. Decision Memory records PCT judgement updates.
6. Resource Amplification shows how validated actions get more budget, content, or people.

## Data

All content is mock data in `src/mocks/campaignMemoryMock.js`.

No real API, database, account, token, app secret, or production endpoint is used.

## How To Run

```bash
npm run check
npm run dev
```

Open:

```text
http://localhost:5173
```

## How To Review

- Switch Campaigns in the middle rail.
- Change product, region, function, and stage filters.
- Click any node in the Operating Tree.
- Confirm the detail panel changes and keeps the Brief -> Function -> Todo -> Signal -> Decision -> Resource chain understandable.

## Known Limits

- This is still a local mock demo.
- Navigation items are visual context only; they do not route to separate pages yet.
- Nothing is saved after refresh.
- AI is represented as system-level signal organization, not as a real model call.
