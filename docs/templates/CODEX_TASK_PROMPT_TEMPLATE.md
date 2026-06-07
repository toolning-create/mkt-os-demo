# Codex Task Prompt Template

Copy and adapt this.

```text
Please read AGENTS.md first.

Task:
[Describe one small version.]

Context:
[Explain the user and business goal.]

Scope:
- In scope:
- Out of scope:

Rules:
1. Use mock data first.
2. Do not ask me for token, API key, App Secret, .env, or .env.local.
3. Do not hardcode real secrets, real endpoints, or private account data.
4. Do not refactor unrelated files.
5. If this is complex, plan first before coding.

After completion:
- List changed files.
- Explain why they changed.
- Explain how to run.
- Explain how to verify.
- List risks and next small version.
```
