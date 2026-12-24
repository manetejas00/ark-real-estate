<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## ARK development workflow

Read the project guidance and inspect the affected route, component, service, or workflow before editing. Use [WEBSITE_SKILLS_REGISTRY.md](WEBSITE_SKILLS_REGISTRY.md) to select guidance for the task and [WEBSITE_SKILLS_USAGE_GUIDE.md](WEBSITE_SKILLS_USAGE_GUIDE.md) for project-specific validation. If a relevant skill is installed, read its complete `skills/<name>/SKILL.md` and the references it calls for. Follow the installed Next.js documentation for framework behavior. The registry lists the local fallbacks for unavailable skills.

Keep app changes within the requested scope. Preserve the App Router and `lib/api` boundaries, the demo and remote data paths, and locale behavior. Use the existing CI and Playwright checks for the affected flows. Review the diff and report which checks ran and what blocked any remaining checks.

Project skills live in `skills/<name>/SKILL.md`. Read the matching skill before frontend, UI, SEO, or Git work. Git, branch, and pull-request work follows [skills/git-workflow/SKILL.md](skills/git-workflow/SKILL.md) and [GIT_WORKFLOW.md](GIT_WORKFLOW.md). Do not push, merge, or deploy unless the user asks. Architecture and operating docs are listed in [DEVELOPMENT.md](DEVELOPMENT.md).

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Multi-Agent Organization (master prompt §50–95)

This project uses the OpenCode V2 multi-agent organization defined in the master prompt (sections 50–95):
- 281 discoverable agents in `.opencode/agents/` (`website-cto` primary, 28 department leads, 252 specialists).
- Reusable workflows in `.opencode/skills/`, with 27+ project/vendor skills already installed and preserved.
- Central task register in `.opencode/workflow/`; documentation in `docs/agent-system/`.
- `website-cto` is the default agent and sole final quality authority; it activates only relevant departments per request.
- For every substantial section assign researcher (A), implementer (B), independent reviewer (C), tester (D), and department lead (E).
- Follow the independent review loop; no success claim without evidence; preserve existing user files.
- Config changes apply live; `/reload` forces a full reload. See `docs/agent-system/verification-procedures.md`.
