# MKT OS v0.6.38 Demo Handoff

## What Changed

- Added a local-only copy edit mode to the existing v0.6.37 workbench.
- Users can turn on `文案编辑`, click visible mock-data copy on the page, edit wording in place, and save changes.
- Saved wording goes into `src/mocks/campaignCopyEdits.json` as an override table instead of rewriting the full mock source file.

## How To Run

```bash
npm run dev
```

Open:

```text
http://localhost:5174
```

## How To Use

1. Click `文案编辑` in the top bar.
2. Click a highlighted wording field and adjust the text.
3. Click `保存到底表`.
4. Refresh the page and confirm the updated wording is still visible.

## Data Status

- Mock-only.
- Local save endpoint only: `GET/POST /__mkt-os-copy-edits`.
- The endpoint only writes to `src/mocks/campaignCopyEdits.json`.
- No real database, API, AI service, account system, token, key, or production credential is connected.

## Known Limits

- v0.6.38 focuses on visible text coming from `mktOsHome` mock data.
- Fixed component copy such as button labels, helper placeholders, and empty-state text is not yet centralized into a UI copy table.
- Existing non-copy workflows remain demo behavior and should not be treated as production data persistence.

## Next Small Version

- After wording stabilizes, merge approved overrides back into the main mock source or add a structured copy management view.
