# Architecture and Coordination Decisions

Initialized 2026-12-24T17:46:55Z by `website-cto` from master prompt sections 50–95.

| Date | Decision | Rationale | Owner |
|---|---|---|---|
| 2026-12-24 | Three-layer hierarchy: `website-cto` → 28 leads → 252 specialists | OpenCode V2 supports Markdown agents and Markdown agent definitions and `experimental.subagent_depth` (2 in existing project configs, 3 at root and in jio); parent delegates directly to leads and specialists per §50 | website-cto |
| 2026-12-24 | Read-only permissions for reviewer, researcher, analyst, and tester agents | Independent review and evidence requirements; implementers cannot review their own work | website-cto |
| 2026-12-24 | Destructive shell commands denied across all agents | Protect existing user files and prevent unapproved external changes | website-cto |

| 2026-12-26 | Brand colour extraction: navy `#012161`, orange `#FD6200` (median of flat-fill logo pixels) | Source: 4 supplied original logo PNGs; variance navy `#012159`–`#022361`, orange `#FC5700`–`#FC6302` | website-cto |
| 2026-12-26 | Light-theme `--copper` uses AA-safe derived `#A84100`; exact `#FD6200` used for CTA fills, selection, nightfall glow and decorative FX | Raw `#FD6200` fails 4.5:1 for small accent text on light papers (2.53:1) | website-cto |
| 2026-12-26 | Semantic alias names (`--forest`, `--copper`) kept as aliases of `--brand-*` tokens | Zero component markup changes (76+ files untouched) | website-cto |
| 2026-12-27 | Use `@tailwindcss/postcss` 4.1.11 for the Webpack production build | Hostinger serves CSS with empty Tailwind utilities because `next build --webpack` bypasses the Turbopack loader; Next 16.5.1's installed CSS guide prescribes the PostCSS plugin | website-cto |
