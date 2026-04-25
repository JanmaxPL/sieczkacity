# Formats

This file defines the expected repository formats and authoring conventions.

## General naming

- Use lowercase file names with hyphens.
- Prefer descriptive names that match the artifact purpose.
- Keep naming consistent with nearby files in the same directory.

## Agents

Location:
- `agents/*.md`

Requirements:
- Markdown file with YAML frontmatter.
- Required frontmatter fields:
  - `name`
  - `description`
  - `tools`
  - `model`

Conventions:
- File name should match the agent name in lowercase kebab-case.
- `description` should explain when the agent should be used, not just what it is.
- Agent scope should be clear and narrow enough to justify delegation.

## Skills

Location:
- `skills/<name>/SKILL.md`

Requirements:
- Markdown file with YAML frontmatter.
- Required frontmatter fields:
  - `name`
  - `description`
  - `origin`

Origin values:
- `ECC` for first-party skills.
- `community` for imported or community skills.

Conventions:
- Include practical, reusable guidance.
- Include a clear “When to Use” section.
- Include tested or realistic examples.
- Prefer concise, operational guidance over long theory.

## Commands

Location:
- `commands/`

Requirements:
- Markdown-based command definitions.
- Include description frontmatter where the repo expects it.

Conventions:
- Commands should represent explicit user-invoked workflows.
- Reuse existing command structure and tone.
- Keep command behavior aligned with tests and docs.

## Hooks

Location:
- `hooks/`

Requirements:
- JSON registration with matcher-driven behavior.
- Shell or Node.js entrypoints depending on the existing pattern.

Conventions:
- Matchers should be specific, not overly broad.
- Exit with code `1` only when blocking behavior is intentional.
- Exit with code `0` for non-blocking informational behavior.
- Error and info messages should be actionable.

## Rules

Location:
- `rules/`

Conventions:
- Keep rules short, global, and durable.
- Do not duplicate long workflow guidance better stored in skills or docs.
- Rules should express constraints, not essays.

## Scripts

Location:
- `scripts/`

Conventions:
- Preserve cross-platform compatibility.
- Avoid assumptions about a single package manager or shell environment.
- Keep scripts predictable and composable.

## Tests

Location:
- `tests/`

Conventions:
- Add or update tests when behavior changes.
- Prefer targeted tests for local iteration, full suite for broader changes.
- If a critical workflow changes, verify the relevant path end-to-end.

## Commits

Preferred style:
- `feat(skills): ...`
- `fix(hooks): ...`
- `docs: ...`
- `refactor(commands): ...`

Keep commits modular and describe user-facing or maintainer-facing impact clearly.