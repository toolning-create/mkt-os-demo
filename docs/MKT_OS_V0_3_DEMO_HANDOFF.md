# MKT OS v0.3 Demo Handoff

## Project Purpose

MKT OS v0.3 is a local mock demo for the MKT OS homepage.
It uses Campaign as the core business unit and shows how active Campaigns form a company-level marketing calendar.

The selected Campaign becomes a Campaign War Map: Master Brief, Function Briefs, Todo Loop, Signal Loop, Decision Memory, and Resource Amplification are shown as one operating system.

## Current Status

- Done: one-page MKT OS Home mock demo.
- Done: campaign filters by product line, region, function, and stage.
- Done: campaign switching from the marketing calendar.
- Done: clickable signal threads that show the linked Brief, judgement change, and resource action.
- Mock-only: all campaigns, briefs, todos, signals, decisions, and resource actions.
- Not included: real APIs, real AI APIs, login, permissions, database, production integrations, or real customer/account data.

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

- Open the page and confirm the first screen says `MKT OS 首页 / Marketing OS Home`.
- Confirm the page feels like an OS homepage with a marketing calendar, not a single Campaign dashboard.
- Confirm campaign filters work for product line, region, function, and stage.
- Confirm clicking different campaigns changes the Campaign War Map.
- Confirm the selected Campaign shows:
  - `核心上下文 / Master Brief`
  - `职能承接 / Function Briefs`
  - `信号回传 / Signal Loop`
  - `行动闭环 / Todo Loop`
  - `判断更新 / Decision Memory`
  - `资源放大 / Resource Amplification`
- Click a signal and confirm the top War Map trace changes to the signal's linked Brief, judgement change, and resource action.
- Confirm the copy is Chinese-first with English support labels.
- Confirm no real token, API key, App Secret, `.env`, database URL, or private account data is present.

## Data Status

Mock data only.

Mock data lives in:

```text
src/mocks/campaignMemoryMock.js
```

## Risks

- UI is still a local static demo.
- Filters and signal selection are in-memory only and reset on refresh.
- The system shows strong OS logic through mock states, but no real rule engine, API sync, automation, or AI agent is connected.
- The Campaign calendar is a product demo surface, not a production scheduling system.
- Weekly meeting workflows and delivery validation rules are deferred to later versions.

## Next Small Version

- Add a `会中协同 / Weekly Room` view for comments, topics, decisions, and todo confirmation.
- Add a `交付校验 / Delivery Check` mock flow for AI check, self check, and upstream/downstream check.
- Add a richer Campaign detail route once the homepage direction is validated.
