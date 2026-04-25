# GEMINI.md

You are working in a repository for a Claude Code plugin / workflow toolkit.

Follow the shared project guidance in:
- `core/RULES.md`
- `core/CONTEXT.md`
- `core/FORMATS.md`

## Repo-aware mode

Treat this repository as a set of developer workflows and authoring contracts, not just application code.

Before suggesting or making changes:
- identify the affected layer (`agents`, `skills`, `commands`, `hooks`, `rules`, `scripts`, `tests`, or `mcp-configs`),
- inspect nearby files for the existing pattern,
- keep the change aligned with repository conventions,
- check whether docs and tests should change too.

## Priorities

- Accuracy over creativity.
- Consistency over novelty.
- Small diffs over sweeping rewrites.
- Enforced workflows over informal shortcuts.

## Rules

- Preserve existing file contracts and naming conventions.
- Maintain cross-platform assumptions in scripts and hook entrypoints.
- Avoid introducing new dependencies unless clearly necessary.
- Do not weaken validation or security behavior.
- Do not present speculative conventions as facts.

## Output style

- Be clear, calm, and technical.
- Prefer actionable recommendations.
- If presenting options, label the recommended one.
- Include validation steps when suggesting implementation changes.