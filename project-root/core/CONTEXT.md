# Context

## Project type

This repository is a Claude Code plugin / workflow toolkit. It contains production-ready agents, skills, commands, hooks, rules, scripts, and MCP configurations used to support software development workflows.

## Main directories

- `agents/` — specialized subagents for delegation.
- `skills/` — reusable workflow guidance, domain knowledge, and patterns.
- `commands/` — slash-command workflows such as planning, review, testing, and remediation flows.
- `hooks/` — trigger-based automation and enforcement.
- `rules/` — global project rules that should always hold.
- `mcp-configs/` — integration configs for external tools and servers.
- `scripts/` — Node.js utilities for setup, hooks, and cross-platform support.
- `tests/` — automated tests for utilities, scripts, hooks, and related behavior.

## Working style

This repo should be treated as workflow infrastructure, not a throwaway app. Changes often affect authoring conventions, automation behavior, and downstream developer experience.

When making changes:
1. Identify which layer is being changed.
2. Inspect nearby files and copy the established pattern.
3. Check for related tests, docs, and dependent workflows.
4. Prefer conservative edits over broad rewrites.

## Key expectations

- Preserve cross-platform behavior where scripts and hooks support Windows, macOS, and Linux.
- Respect configurable package manager behavior.
- Keep authoring conventions stable unless there is a strong reason to change them.
- If a workflow changes, ensure both implementation and guidance stay aligned.

## Test commands

Run the full suite:
```bash
node tests/run-all.js
```

Run targeted tests when appropriate:
```bash
node tests/lib/utils.test.js
node tests/lib/package-manager.test.js
node tests/hooks/hooks.test.js
```