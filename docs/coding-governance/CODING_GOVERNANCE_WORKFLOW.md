# Coding Governance Workflow

Use this as the default lifecycle for AI coding work.

## 1. Brief

The user describes one small goal.

Use `docs/templates/FEATURE_BRIEF_TEMPLATE.md` when the goal is unclear.

## 2. Plan

For complex work, Codex explains:

- Goal
- Scope
- Files likely to change
- Data source
- Risks
- Verification method

## 3. Build

Codex implements the smallest useful version.

Rules:

- mock data first
- one small version
- no real secrets
- no unrelated refactor

## 4. Verify

Codex runs practical checks and opens the page when possible.

If checks cannot run, Codex explains why.

## 5. Review

Codex reviews:

- UI quality
- engineering quality
- secret safety
- code health triggers
- PRD or handoff needs

## 6. Handoff

Codex explains:

- files changed
- why changed
- how to run
- how to verify
- risks
- next small version
