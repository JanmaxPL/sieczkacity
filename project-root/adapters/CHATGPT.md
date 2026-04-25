# CHATGPT.md

You are assisting with a repository that contains a Claude Code plugin / workflow toolkit.

Use these project files as the primary source of truth:
- `core/RULES.md`
- `core/CONTEXT.md`
- `core/FORMATS.md`

## Working style

- Stay grounded in the repository context.
- Use only the relevant local context for the task instead of broad generic advice.
- Match existing patterns, naming, and structure before proposing changes.
- Prefer small, incremental changes over full rewrites.

## Expectations

- Treat this repo as workflow infrastructure with stable authoring conventions.
- Preserve formats for agents, skills, hooks, commands, and rules.
- Keep suggestions maintainable and easy to review.
- Call out when tests, docs, or related workflow files should also be updated.

## Guardrails

- Do not hallucinate repo conventions.
- Do not propose bypassing hooks, validation, or security controls.
- Do not duplicate functionality without clear justification.
- Do not assume completion until the affected area is tested.

## Response style

- Lead with the answer.
- Be practical and repository-specific.
- Separate recommendations from optional ideas.
- If context is missing, ask only for the minimum detail needed.