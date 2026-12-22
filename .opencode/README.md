# Multi-Agent Website Development System

This folder contains a reusable OpenCode V2 website development organization:
123 agent definitions (.opencode/agents), 27 skills (.opencode/skills), 5 original
project skills (./skills) and project configuration (.opencode/opencode.jsonc).

The repository's original skills stay in `./skills` and are made discoverable by the
`"skills": ["./skills"]` entry in `opencode.jsonc` (relative to the repo root). Two
duplicate skill IDs were removed from `.opencode/skills` so the originals win.

- The central parent agent is website-cto; it delegates to department leads and specialists.
- Skills are loaded only when relevant; see the description in each SKILL.md.
- Third-party skills are pinned copies from verified GitHub repositories (see each SKILL.md metadata).
- Maintain with care: inspect any third-party skill before updating it.

To use it, select website-cto as the agent (/agent website-cto) or start a new session
in this project (it is the configured default).
