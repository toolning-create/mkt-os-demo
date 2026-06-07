# Simple Mode

Simple Mode is the default mode for non-technical users.

## Goal

Make Codex work in small, safe, understandable steps.

## Rules for Codex

- Use plain language.
- Avoid technical jargon unless necessary.
- Explain what will change before complex work.
- Do not do broad refactors without approval.
- Use mock data first.
- Build one small version at a time.
- Keep output short enough for a busy marketer to understand.
- End each task with run steps, verification steps, and risks.

## Rules for Users

Ask for one clear outcome at a time.

Good:

```text
Build the first mock version of the campaign overview page.
```

Risky:

```text
Build the whole marketing operating system.
```

## Small Version Definition

A small version should be something that can be:

- explained in one sentence
- reviewed in one page or one workflow
- verified in a few minutes
- reverted or adjusted without breaking the whole project

## When to Stop

Stop and ask for a plan when:

- More than five files may change.
- A new integration is involved.
- A database or authentication change is involved.
- A page is failing to load.
- Performance gets worse.
- The task sounds like a full redesign or rebuild.
