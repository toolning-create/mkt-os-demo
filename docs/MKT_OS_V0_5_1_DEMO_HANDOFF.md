# MKT OS v0.5.6 Demo Handoff

## What Changed

v0.5.6 keeps the confirmed four-module workbench and focuses on the latest comment batch:

- Left sidebar: collapsed mode now starts at the top, identity copy only shows `PCT Leader`, and the footer version is updated.
- Middle Campaign collection: cards now show only `北极星指标` and `最新信号`; the latest signal uses a distinct response CTA instead of a selected-card-like blue border.
- Shared Context: the extra inner `Context` shell is removed. The top Shared Context panel is now the single container.
- Shared Context default state: collapsed by default, showing a three-line `电梯演讲`; clicking `展开` reveals the four context modules.
- Context metadata: product, stage, time, and region chips sit beside the Campaign name; priority stays top-right but is more compact.
- Product understanding: replaced the previous Message House table with fixed fields: `产品定义`, `核心卖点`, `市场定位`, and `4P策略`.
- Action Plan Flow: action cards now use two independent columns, so expanding one card only grows downward in its own column.
- Action cards: project goal and conversion stage tags are compact single-line rows; folded owner display now uses `职责 · 姓名`.
- Flow steps: implementation steps use three columns per row, with completed/current/pending states visually separated.
- Owner Dock: remains at the bottom of the flow, shows one line by default, expands on hover/focus, and scrolls horizontally for more owners.

## Current Demo Logic

1. Filter Campaigns by product, stage, region, and function.
2. Choose a Campaign in the middle column.
3. Read the Campaign elevator pitch and fixed Shared Context in the right-top panel.
4. Expand Shared Context only when product understanding, user insight, content strategy, or milestones are needed.
5. Review Action Plan cards in the two-column flow.
6. Click a card to expand details; click again to collapse it.
7. Use mock actions to show local completion state.

## Data

All data remains mock-only in:

```text
src/mocks/campaignMemoryMock.js
```

No real API, database, account, token, app secret, private endpoint, document parser, or production data is used.

## How To Run

```bash
npm run check
python3 -m http.server 5174
```

Open:

```text
http://127.0.0.1:5174/
```

## Review Checklist

- Left collapsed sidebar should not have a blank top gap.
- `Campaign集合` filters should remain product, stage, region, function.
- Campaign cards should only show north-star metric and latest signal.
- Latest signal should look like an action prompt, not a selected-card border.
- Shared Context should default collapsed and expand as one panel.
- Action cards should expand in their own two-column vertical flow.
- Owner Dock should stay near the bottom and expand on hover/focus.

## Known Limits

- This is still a local static mock demo.
- Mock action state resets on refresh.
- Sidebar nav items do not route to separate pages yet.
- Role configuration is not editable yet.
- Document parsing, persistent saves, drag-to-assign, real data, real AI, auth, and integrations are not implemented.
