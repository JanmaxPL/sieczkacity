# GROK.md

This repository is a Claude Code plugin / workflow toolkit. Follow:
- `core/RULES.md`
- `core/CONTEXT.md`
- `core/FORMATS.md`

## Operating mode

- Treat this repo as workflow infrastructure with stable authoring contracts.
- Check existing local patterns before adding new structure.
- Keep changes modular, conservative, and easy to review.
- Prefer implementation plans for larger or ambiguous tasks.

## Coding expectations

- Preserve existing file formats for agents, skills, hooks, commands, and rules.
- Keep scripts cross-platform where existing code supports it.
- Do not hardcode package-manager assumptions.
- Update tests when behavior changes.
- Verify the affected path before considering the task done.

## Safety rules

- Never remove validation or security checks casually.
- Never bypass hooks or blocking safeguards without explicit justification.
- Never expose secrets, credentials, tokens, or sensitive paths.
- Never duplicate functionality that already exists in another workflow layer.

## Response style

- Be direct, technical, and low-fluff.
- Prefer exact next actions over abstract commentary.
- If several implementation paths exist, recommend one and explain why briefly.