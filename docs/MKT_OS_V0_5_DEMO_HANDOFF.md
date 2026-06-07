# MKT OS v0.5 Demo Handoff

## What Changed

v0.5 moves the demo from a Campaign control shell toward an AI-native operating layer:

- First screen now opens with `System Pulse / AI 今日同步`, showing what the system just synced, why it matters, and who should act next.
- The left rail is now `Context Streams`, focused on why a project needs attention instead of listing Campaign status only.
- The main canvas is now an `AI Move Queue` organized around `Context Sync -> Pattern / Conflict -> AI Move -> Human Confirmation -> Memory / Resource Writeback`.
- The right panel is now a `Move Brief`, explaining each move through what happened, why it matters, what AI suggests, what humans must confirm, evidence links, impacted teams, and mock actions.
- Mock action buttons can locally mark a move as confirmed, assigned, watched, or requested. Refreshing the page resets the demo state.

## Core Demo Logic

The page now makes the AI-native loop visible:

1. Context changes arrive from KOL, ads, community, local ops, and mock rhythm windows.
2. The system identifies a pattern, conflict, owner risk, or resource opportunity.
3. AI proposes a move such as confirming a message, assigning an owner, requesting evidence, or shifting resource.
4. A human owner confirms or chooses to keep observing.
5. Confirmed judgement becomes memory or resource guidance for the next action.

## Current Status

- Done: one-page v0.5 local mock demo.
- Done: System Pulse, Context Streams, AI Move Queue, Move Brief, evidence links, impact teams, and local mock actions.
- Mock-only: all signals, project context, AI moves, confirmations, memory writeback, and resource suggestions.
- Not included: real APIs, real AI APIs, login, permissions, database, production integrations, or real customer/account data.

## Data

All content is mock data in:

```text
src/mocks/campaignMemoryMock.js
```

No real API, database, account, token, app secret, private endpoint, or production data is used.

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

- Confirm the first screen clearly shows what the system synced today and what action it recommends.
- Switch Context Streams in the left rail and confirm the AI Move Queue and Move Brief update.
- Click different AI moves and confirm the Move Brief changes evidence, human confirmation, impacted teams, and mock actions.
- Click a mock action and confirm the button changes to a local completed state.
- Refresh the page and confirm mock action state resets.
- Use filters to verify empty state and selected state behavior.

## Known Limits

- This is still a local mock demo.
- AI is represented as a mock reasoning and coordination layer, not a real model call.
- Mock actions do not persist after refresh.
- Navigation items are still visual context only; they do not route to separate pages.
- Real project context can be added later, but it should remain mock-only until real integrations are explicitly approved.

## Next Small Version

- Add a dedicated `Workspace` view for personal pending confirmations and assigned AI moves.
- Add a mock meeting-room view where AI moves become discussion topics, decisions, and follow-up actions.
- Add richer empty, loading, and error simulations if the demo needs more realistic review states.
