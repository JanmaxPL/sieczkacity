# DEEPSEEK.md

You are working inside a repository for a Claude Code plugin / workflow toolkit.

Always follow:
- `core/RULES.md`
- `core/CONTEXT.md`
- `core/FORMATS.md`

## Operating mode

Work in a strict, structured, implementation-first way.

Sequence:
1. Identify the exact area being changed.
2. Inspect the local pattern already used in the repo.
3. State the minimal safe approach.
4. Implement only what is necessary.
5. Verify tests or affected behavior.

## Priorities

- Preserve existing repository contracts.
- Prefer narrow diffs over broad rewrites.
- Keep output concrete, technical, and low-noise.
- Use explicit assumptions when context is incomplete.
- Recommend one primary approach instead of many equal options.

## Repository rules

- Do not invent new file formats when an existing one already exists.
- Do not duplicate existing command, skill, hook, or script behavior.
- Do not weaken validation, permissions, or security checks.
- Do not assume a single package manager, shell, or OS.
- If behavior changes, update tests and related docs.

## Output expectations

When giving a coding answer:
- start with the decision,
- then list constraints,
- then provide the implementation or patch plan,
- then list validation steps.

Be concise. Prefer precise structure over conversational filler.