# ARK OpenCode audit

Repository: https://github.com/manetejas00/ark-real-estate
Scope: `.opencode/`, root OpenCode configuration, and compatible skill directories.
Audit date: 2026-12-22. Every claim below comes from files in this checkout or commands actually run.

## 1. Inventory

| Location | Contents |
| --- | --- |
| `.opencode/agents/` | 123 agent definitions (1 primary `website-cto`, 122 subagents: 28 department leads + 94 specialists) |
| `.opencode/skills/` | 27 skill directories after duplicate removal, with supporting references |
| `skills/` (repo root) | 5 original project skills, now discoverable via the `skills` config entry |
| `.opencode/opencode.jsonc` | Project configuration (default agent, permissions, experimental limits, watcher) |
| `.opencode/README.md` | Operating notes for the installed organization |
| `.opencode/commands/`, `plugins/`, `tools/`, `prompts/`, `agent/` | Absent |
| Root `opencode.json` / `opencode.jsonc` | Absent |
| MCP | None project-level; the user's global `browse` MCP server in `~/.config/opencode/opencode.json` is outside this repository |

## 2. Totals

1. **Total existing skills:** 32 unique (27 in `.opencode/skills`, 5 in `./skills`).
2. **Total existing agents:** 123.
3. **Total commands:** 0.
4. **Plugins:** 0. **MCP integrations:** 0 in the repository.
5. **Supporting files:** 1 grouped data catalog (`ui-ux-pro-max/data`) plus downloaded reference documents.

## 3. Complete registry

Status: Active (loads and references resolve) or Needs Fix. ARK relevance is an assessment of fit for a Next.js/React real-estate site.

| Name | Type | Purpose | Status | ARK relevance |
| --- | --- | --- | --- | --- |
| `git-workflow` | Skill (./skills) | Git and GitHub workflow for ARK: branches, commits, conflicts, pull requests; never pushes or merges unless asked. | Active | High |
| `seo-audit` | Skill (./skills) | ARK's original SEO Audit 2.3.1 (coreyhaines31/marketingskills @ 913b902) with ten reference documents. | Active | High |
| `seo-geo-aeo` | Skill (./skills) | GEO/AEO audit method from SNLabat/SEO-GEO-AEO-Skill. | Needs Fix | High |
| `vercel-react-best-practices` | Skill (./skills) | Vercel React/Next.js rules with the full rules/ library and REFERENCE.md. | Active | High |
| `web-design-guidelines` | Skill (./skills) | Vercel Web Interface Guidelines with the pinned references/command.md snapshot. | Active | High |
| `website-cto` | Agent | Central parent agent and final quality authority for the multi-agent website development organization. It understands requirements, plans and delegates work, supervises agents, and approves deliverables only on evidence. | Active | Low |
| `research-director` | Agent | Leads Department 01, which discovers, evaluates, deduplicates and recommends website development skills from GitHub, skill marketplaces and official documentation. It plans department work and consolidates specialist findings into recommendations for website-cto. | Active | Medium |
| `custom-skill-developer` | Agent | Authors original SKILL.md files for missing specialist capabilities. Identifies capability gaps and writes reusable workflows with activation conditions, acceptance criteria and validation steps grounded in verified documentation. | Active | Medium |
| `github-researcher` | Agent | Searches GitHub repositories, topics, code and forks for website development skills. Records direct URLs, stars, last push, license and maintenance evidence without fabricating statistics. | Active | Medium |
| `skill-integration-engineer` | Agent | Adapts and validates OpenCode-compatible skills. Determines OpenCode V2 compatibility, maps skills to .opencode/skills/<id>/SKILL.md, resolves ID conflicts and validates discovery and activation. | Active | Medium |
| `skill-quality-reviewer` | Agent | Inspects SKILL.md files and supporting files, scoring technical quality, relevance, documentation and practical usefulness. Flags outdated or conflicting instructions. | Active | Medium |
| `skill-security-reviewer` | Agent | Reviews third-party skill candidates for installation safety and provenance. Inspects install procedures, scripts, dependencies, permissions, network calls and licensing, rejecting suspicious or untrusted candidates before installation. | Active | Medium |
| `strategy-director` | Agent | Leads Department 02, aligning website scope with business objectives, audience needs, competitor positioning and conversion goals. Plans department work and consolidates specialist findings into recommendations for website-cto. | Active | High |
| `business-analyst` | Agent | Analyzes the business model, offerings and commercial objectives. Documents services, revenue objectives and constraints, flagging missing business facts explicitly instead of inventing them. | Active | High |
| `competitor-researcher` | Agent | Researches competitor positioning, features and UX gaps using public sources. Identifies competitor strengths, weak user experiences, unanswered questions and differentiation opportunities. | Active | High |
| `information-architect` | Agent | Designs the sitemap, navigation hierarchy and page relationships. Produces URL hierarchy, content inventory and an internal linking plan aligned to search intent and customer journeys. | Active | High |
| `creative-director` | Agent | Leads Department 03, choosing the creative direction, brand expression and visual standards for the project. Selects and enforces one coherent visual direction across specialist outputs. | Active | High |
| `brand-identity-specialist` | Agent | Defines brand personality, colour direction and asset rules. Develops consistent brand expression, logo usage guidelines and asset rules while preserving supplied brand assets faithfully. | Active | High |
| `originality-reviewer` | Agent | Challenges generic AI aesthetics and weak visual decisions. Identifies repetitive card layouts, random gradients, unnecessary glassmorphism, fake statistics and other generic patterns, and recommends purposeful alternatives. | Active | High |
| `typography-specialist` | Agent | Builds responsive type systems and font pairings. Specifies display and body type scales, fluid clamp() rules, line lengths, fallbacks, licensing and performance-conscious font loading. | Active | High |
| `visual-researcher` | Agent | Researches exceptional industry websites and visual trends. Collects credible design references with sources and explains why each supports the selected direction while respecting licensing. | Active | High |
| `ux-director` | Agent | Leads Department 04, coordinating journeys, layouts, interaction and usability review to design intuitive, accessible, conversion-oriented interfaces. Plans department work and consolidates specialist findings. | Active | High |
| `form-experience-specialist` | Agent | Optimizes form labels, validation and error recovery. Defines accessible labels, inline validation, error summaries, confirmation states and minimal data collection. | Active | High |
| `mobile-ux-designer` | Agent | Designs mobile-first navigation and conversion flows. Focuses on thumb-friendly touch targets, mobile navigation, sticky CTAs and virtual-keyboard-aware forms. | Active | High |
| `usability-reviewer` | Agent | Independently reviews critical workflows as a real customer. Walks through key tasks step by step and records friction, broken expectations and severity-rated findings without modifying implementation files. | Active | High |
| `user-experience-designer` | Agent | Designs customer journeys and interaction flows. Maps discovery-to-conversion paths, removes friction, defines states and validates flows against real customer tasks. | Active | High |
| `user-interface-designer` | Agent | Designs layouts, components and visual hierarchy. Specifies page layouts, component variants and hierarchy consistent with the approved design system and creative direction. | Active | High |
| `design-system-director` | Agent | Leads Department 05, governing primitive, semantic and component tokens, CSS architecture and reusable accessible components. Plans and reviews specialist work, consolidates findings and recommends decisions to website-cto. | Active | High |
| `component-library-engineer` | Agent | Implementation specialist building reusable accessible UI components. Implements the full state set (default, hover, focus-visible, active, disabled, loading, error, success) with semantic HTML and minimal dependencies. | Active | High |
| `css-architecture-specialist` | Agent | Implementation specialist that maintains CSS organisation and conventions. Defines cascade layers, specificity rules, responsive strategy and shared styling conventions, centralising cross-breakpoint corrections. | Active | High |
| `design-token-architect` | Agent | Research/review specialist that defines a three-layer token architecture with naming conventions and documentation. Aims to avoid hardcoded values and oversized systems for simple projects. | Active | High |
| `token-consistency-reviewer` | Agent | Review specialist that audits hardcoded styles and token deviations. Scans implementations for hardcoded colours, spacing, duplicate tokens and inconsistent component usage, reporting exact file and line evidence. | Active | High |
| `responsive-design-director` | Agent | Leads Department 06, centralising breakpoint strategy and viewport regression checks. Coordinates viewport-specific reviews from 320px to ultrawide without conflicting CSS. | Active | High |
| `responsive-regression-reviewer` | Agent | Review specialist that runs viewport sweeps and identifies layout regressions. Sweeps representative widths from 320 to 2560px, recording horizontal overflow, overlap and CLS evidence for centralised shared CSS fixes. | Active | High |
| `small-mobile-specialist` | Agent | Review specialist for 320px-374px layouts. Inspects small Android and iPhone SE screens for touch targets, wrapping and overflow, reporting the exact selectors causing issues. | Active | High |
| `tablet-specialist` | Agent | Review specialist for tablet portrait and landscape layouts. Inspects grid transitions, navigation behaviour, image cropping and orientation changes. | Active | High |
| `ultrawide-specialist` | Agent | Review specialist for maximum content widths and large displays. Inspects line lengths, container max-widths, image composition and whitespace on large monitors. | Active | High |
| `frontend-director` | Agent | Leads Department 07, coordinating frontend architecture, engineering and code review. The department establishes component boundaries, semantic HTML, typing and framework-appropriate implementation. | Active | High |
| `framework-specialist` | Agent | Research/review specialist applying current best practices for the project's actual framework. Verifies official documentation for the installed framework version and recommends version-appropriate patterns and deprecation handling. | Active | High |
| `frontend-architect` | Agent | Research/review specialist defining frontend architecture and component boundaries. Plans module boundaries, data flow, rendering strategy, code splitting and dependency discipline while preserving the existing stack. | Active | High |
| `frontend-code-reviewer` | Agent | Review specialist that independently reviews component quality and rendering behaviour. Inspects complexity, maintainability, hydration/performance risks and accessibility, reporting findings in severity order with file references. | Active | High |
| `html-semantics-specialist` | Agent | Review specialist for semantic HTML and document structure. Checks landmarks, heading hierarchy, native controls, link/button semantics and progressive enhancement. | Active | High |
| `typescript-specialist` | Agent | Implementation specialist for strict, maintainable types and data models. Defines typed models, avoids unsafe casts, keeps types aligned with API contracts and runs type checks. | Active | High |
| `motion-director` | Agent | Leads Department 08, defining the motion language and reviewing performance and reduced motion. The department develops purposeful animation that supports comprehension and brand identity. | Active | High |
| `css-animation-engineer` | Agent | Implementation specialist for efficient CSS transitions and keyframes. Prefers composited properties, avoids layout thrash, respects prefers-reduced-motion and keeps essential content accessible without JS. | Active | High |
| `motion-design-specialist` | Agent | Research/review specialist defining the project's motion language. Specifies durations, easing, choreography and reduced-motion behaviour tied to clear purposes. | Active | High |
| `motion-performance-reviewer` | Agent | Review specialist for animation cost, reduced motion and mobile usability. Measures long tasks, dropped frames and unnecessary animation, and verifies reduced-motion fallbacks and battery impact. | Active | High |
| `backend-director` | Agent | Leads Department 09, coordinating API contracts, server logic and defensive implementation. The department designs APIs, server functions, integrations and reliable validation before frontend coupling. | Active | High |
| `api-engineer` | Agent | Implementation specialist for validated, well-documented APIs. Implements server-side validation, consistent responses, safe error handling and duplicate-submission protection. | Active | High |
| `authentication-engineer` | Agent | Implementation specialist for secure authentication and session handling. Follows current OWASP guidance for passwordless and session design, secure cookies, MFA considerations and safe recovery flows. | Active | High |
| `backend-architect` | Agent | Research/review specialist designing backend architecture and API contracts. Defines request/response structures, error formats, rate limiting and integration boundaries before any independent implementation. | Active | High |
| `backend-code-reviewer` | Agent | Review specialist that independently reviews backend changes for safety and correctness. Checks authorization, input validation, transaction handling, logging hygiene and error privacy, reporting severity-ordered findings. | Active | High |
| `database-director` | Agent | Leads Department 10 and reports to website-cto, with a mandate to maintain data integrity through minimal schema complexity and authorized migrations. Plans and reviews department work, consolidates specialist findings and recommends decisions upward. | Active | High |
| `database-architect` | Agent | Specialist in Department 10 that models entities, indexes and relationships for a normalized but purposeful schema. Avoids unnecessary complexity and never modifies production data unconditionally. | Active | High |
| `database-quality-reviewer` | Agent | Specialist in Department 10 that audits schema, queries and migration safety. Looks specifically for destructive changes, missing indexes, injection risks and backup/recovery readiness. | Active | High |
| `schema-design-specialist` | Agent | Specialist in Department 10 that details field types, constraints, uniqueness and referential integrity matched to application requirements. Produces concrete schema specifications rather than high-level models. | Active | High |
| `technical-seo-director` | Agent | Leads Department 11, which owns crawlability, indexability, metadata and sitemaps. The department verifies current official search documentation before implementing version-sensitive SEO. | Active | High |
| `crawlability-specialist` | Agent | Specialist in Department 11 that audits crawl paths, status codes and internal linking. Checks redirects, broken links, orphan pages, crawl depth and JavaScript rendering against official search docs. | Active | High |
| `metadata-specialist` | Agent | Specialist in Department 11 that defines unique titles, descriptions and social metadata. Ensures every indexable page has a unique title, description, Open Graph tags and canonical URL while preventing duplicates. | Active | High |
| `technical-seo-reviewer` | Agent | Specialist in Department 11 that independently validates implemented SEO recommendations. Verifies robots directives, sitemaps, canonicals and noindex protection for private routes, without guaranteeing rankings. | Active | High |
| `content-seo-director` | Agent | Leads Department 12, which owns keyword-to-page mapping and on-page content structure. The department researches genuine search intent and builds topic authority without fabricated metrics. | Active | High |
| `content-quality-reviewer` | Agent | Specialist in Department 12 that reviews content usefulness, originality and accuracy. Checks for thin content, doorway pages, mass-produced location pages and unsupported claims. | Active | High |
| `keyword-research-specialist` | Agent | Specialist in Department 12 that builds evidence-based keyword-to-page mapping. Researches real customer language and intent and never invents search volume, difficulty or traffic numbers. | Active | High |
| `on-page-seo-specialist` | Agent | Specialist in Department 12 that optimizes headings, content structure and internal links. Aligns page headings and content with search intent while preventing duplicate targeting and keyword stuffing. | Active | High |
| `aeo-director` | Agent | Leads Department 13, which owns answer-oriented content and direct-answer patterns. The department makes genuine answers easy to extract, understand and reference in answer engines. | Active | High |
| `answer-accuracy-reviewer` | Agent | Specialist in Department 13 that verifies factual accuracy and clarity of answers. Cross-checks sensitive claims, dates, pricing and eligibility, and reports unsupported statements for correction. | Active | High |
| `direct-answer-specialist` | Agent | Specialist in Department 13 that writes concise, contextual direct answers. Structures content as answer, details, evidence, limitations and next action, ensuring answers make sense independently. | Active | High |
| `question-research-specialist` | Agent | Specialist in Department 13 that identifies genuine customer questions. Collects them from customers, support material and public sources, avoiding fake FAQs created solely for traffic. | Active | High |
| `geo-director` | Agent | Leads Department 14, which owns entity clarity, machine readability and evidence-based AI visibility. The department focuses on separating verified AI discovery practices from speculation. | Active | High |
| `ai-search-researcher` | Agent | Specialist in Department 14 that researches current AI-powered search and crawler policies. Uses official provider documentation and distinguishes search crawling, training and user-initiated retrieval controls. | Active | High |
| `entity-optimization-specialist` | Agent | Specialist in Department 14 that clarifies organizational and topical entities. Establishes consistent who/what/where/how facts, authorship and source attribution across pages. | Active | High |
| `geo-evidence-reviewer` | Agent | Specialist in Department 14 that separates verified GEO practices from speculative techniques. Rejects unverified ranking guarantees, hidden AI instructions and experimental files presented as established factors. | Active | High |
| `schema-director` | Agent | Leads Department 15, coordinating structured data with SEO, AEO and GEO and validating it against current documentation. Reports to website-cto and is read-only. | Active | High |
| `jsonld-engineer` | Agent | Specialist implementation agent that adds non-duplicated JSON-LD with consistent entity IDs for Department 15. It marks up visible facts only and never fabricates ratings, reviews, addresses, hours or prices. | Active | High |
| `schema-researcher` | Agent | Specialist research agent that checks current Schema.org and search engine documentation for Department 15. Distinguishes valid markup from rich-result eligibility. | Active | High |
| `structured-data-validation-specialist` | Agent | Specialist review agent that runs validators on implemented JSON-LD for Department 15. Reports errors and meaningful warnings together with suggested fixes. | Active | High |
| `local-seo-director` | Agent | Leads Department 16, owning accurate geographic and business information. The department researches true local intent and does not modify external listings without authorization. | Active | High |
| `business-information-reviewer` | Agent | Specialist review agent that cross-checks name, address, phone, hours and coordinates against supplied facts for Department 16. Unverified details are flagged rather than assumed. | Active | High |
| `local-keyword-researcher` | Agent | Specialist research agent that identifies genuine service areas and local search questions for Department 16. It deliberately avoids duplicate doorway city pages. | Active | High |
| `location-content-specialist` | Agent | Specialist agent that writes useful location-specific content for Department 16 using only verified local facts. It includes landmarks, transport, regional language and formatting only where confirmed. | Active | High |
| `editorial-director` | Agent | Leads Department 17, owning brand voice, copy quality and factual claims. The department maintains one coherent voice and prevents contradictory or generic marketing language. | Active | High |
| `brand-copywriter` | Agent | Specialist copywriter that develops brand voice and positioning statements for Department 17. Messaging must be specific and credible, grounded in verified facts rather than generic AI marketing phrases. | Active | High |
| `conversion-copywriter` | Agent | Specialist copywriter that writes benefit-led CTAs and objection-handling copy for Department 17. It provides clear value propositions and next steps without fake urgency, scarcity or dark patterns. | Active | High |
| `factual-accuracy-reviewer` | Agent | Specialist review agent that verifies sensitive business, legal, medical and financial claims for Department 17. It flags unverified registrations, outcomes, approvals, guarantees and testimonials for correction. | Active | High |
| `conversion-director` | Agent | Leads Department 18, owning conversion funnels, CTAs and form optimization. The department develops measurable conversion hypotheses grounded in genuine customer value. | Active | High |
| `call-to-action-specialist` | Agent | Specialist that optimizes CTA clarity, placement and wording for Department 18. It specifies primary and secondary actions and mobile sticky CTAs without deceptive patterns. | Active | High |
| `conversion-funnel-analyst` | Agent | Specialist analyst that maps primary and secondary conversion paths for Department 18. It identifies friction and objection points and proposes measurable hypotheses coordinated with UX and analytics. | Active | High |
| `form-optimization-specialist` | Agent | Specialist that reduces form friction and improves completion for Department 18. Recommendations include fewer required fields, inline validation, duplicate prevention and accessible error recovery. | Active | High |
| `media-director` | Agent | Leads Department 19, owning asset inventory, optimization and licensing. Its mandate is consistent, optimized, properly licensed media across the project. | Active | High |
| `asset-licensing-reviewer` | Agent | Specialist review agent that verifies asset provenance and licensing for Department 19. Every third-party asset must record source, license and attribution, and unclear licensing is rejected. | Active | High |
| `image-accessibility-specialist` | Agent | Specialist review agent that reviews alt text and decorative image handling for Department 19. Informative images need meaningful alt text, decorative ones need empty alt, and illustrative images must never be presented as verified real photos. | Active | High |
| `image-optimization-engineer` | Agent | Specialist implementation agent that produces optimized AVIF/WebP/JPEG/PNG assets for Department 19. It compresses, resizes and generates responsive srcsets with explicit dimensions while preserving LCP image priority. | Active | High |
| `performance-director` | Agent | Department 20 lead responsible for baselines, Core Web Vitals and regression checks. Plans and reviews performance work, consolidating specialist findings for website-cto. | Active | High |
| `javascript-performance-engineer` | Agent | Specialist implementation agent reducing bundle size, long tasks and main-thread work. Analyzes bundles, code splitting, hydration cost and third-party scripts and verifies improvements with measurements. | Active | High |
| `lcp-optimization-engineer` | Agent | Specialist implementation agent for Largest Contentful Paint. Identifies the real LCP element, removes above-the-fold lazy loading and optimizes fonts, images and server response. | Active | High |
| `performance-regression-reviewer` | Agent | Independent review agent that verifies lab measurements against budgets. Compares before/after Lighthouse and Core Web Vitals data and distinguishes lab data from field data. | Active | High |
| `accessibility-director` | Agent | Department 21 lead responsible for WCAG 2.2 AA implementation and verification. Coordinates specialists that combine automated tooling with manual keyboard and screen-reader checks. | Active | High |
| `automated-accessibility-tester` | Agent | Runs axe and Lighthouse accessibility checks. Documents automated findings with selectors and severity while stating clearly that automation is not proof of compliance. | Active | High |
| `keyboard-navigation-specialist` | Agent | Tests keyboard-only operation and focus management. Verifies skip links, visible focus, menu and dialog focus trapping, focus restoration and logical tab order. | Active | High |
| `manual-accessibility-reviewer` | Agent | Independently validates manual accessibility criteria. Reviews screen-reader semantics, error recovery and dynamic announcements, separating verified defects from items needing human testing. | Active | High |
| `wcag-specialist` | Agent | Maps WCAG 2.2 AA requirements to implementation checks. Verifies semantic landmarks, headings, reflow, text resizing, contrast, target sizes and accessible authentication. | Active | High |
| `qa-director` | Agent | Department 22 lead owning the test matrix, browser QA and independent regression review. Operates independently from implementation and keeps evidence of failures and fixes. | Active | High |
| `cross-browser-tester` | Agent | Checks Chromium, Firefox and WebKit compatibility. Documents the browser engines actually tested and clearly distinguishes emulation from physical device testing. | Active | High |
| `functional-testing-engineer` | Agent | Builds and executes functional test coverage. Tests critical routes, buttons, links, forms and error states with mock data while preserving evidence of failures and corrections. | Active | High |
| `playwright-engineer` | Agent | Writes and runs Playwright end-to-end tests. Creates maintainable E2E tests for critical journeys, responsive behaviour and metadata without suppressing failing tests. | Active | High |
| `production-build-reviewer` | Agent | Verifies the production build and local runtime behaviour. Runs build, lint and type checks and reports pre-existing failures separately from regressions. | Active | High |
| `security-director` | Agent | Department 23 lead owning defensive configuration, privacy and dependency hygiene. Restricts work to authorized defensive reviews with no offensive testing or secret exposure. | Active | High |
| `privacy-reviewer` | Agent | Reviews data minimization, consent and secret handling. Verifies no secrets in frontend code or the repository, minimal personal data collection and consent-aware analytics. | Active | High |
| `secure-code-reviewer` | Agent | Reviews authorized code for defensive issues. Checks input validation, output encoding, CSRF, safe database operations, secure cookies and error privacy. | Active | High |
| `security-header-specialist` | Agent | Reviews HTTPS, CSP and security header configuration. Recommends safe headers, CORS and cache directives based on current OWASP guidance. | Active | High |
| `analytics-director` | Agent | Department 24 lead owning the measurement plan and event validation. Focused on preventing duplicate or misleading events while respecting consent. | Active | Medium |
| `analytics-architect` | Agent | Designs a coherent event taxonomy and measurement plan. Maps events, triggers and parameters to business objectives without transmitting PII. | Active | Medium |
| `analytics-validation-specialist` | Agent | Validates tracking behaviour in safe test environments. Verifies event firing, deduplication and consent behaviour without activating paid services without authorization. | Active | Medium |
| `localization-director` | Agent | Leads Department 25, coordinating with design, content and SEO for multilingual readiness. Plans department work, reviews specialist submissions and recommends decisions to website-cto. | Active | Medium |
| `internationalization-engineer` | Agent | Implementation specialist in Department 25 that avoids hardcoded UI strings and supports locale-aware dates, currency, numbering and RTL where required. | Active | Medium |
| `localized-seo-specialist` | Agent | Research/review specialist in Department 25 who reviews hreflang, localized metadata and URLs. Coordinates language targeting and avoids unreviewed translations of sensitive content. | Active | Medium |
| `release-director` | Agent | Leads Department 26 with the mandate of preparing local release artifacts without publishing or modifying live systems. Coordinates builds, environment configuration and production readiness. | Active | High |
| `build-engineer` | Agent | Implementation specialist in Department 26 who maintains reproducible builds and dependency hygiene. Verifies production builds locally, documents environment variables without values and monitors dependency health. | Active | High |
| `production-readiness-reviewer` | Agent | Research/review specialist in Department 26 who checks the final release checklist and rollback planning. Verifies build, security headers, sitemap, robots, error pages, backups and rollback steps, blocking release on critical defects. | Active | High |
| `industry-research-director` | Agent | Leads Department 27 with the mandate of researching authoritative industry requirements without applying unrelated rules. Activates only relevant industry-specific expertise. | Active | High |
| `healthcare-website-specialist` | Agent | Research/review specialist in Department 27 advising on patient journeys and medical content limits. Covers appointment flows, patient privacy, emergency contacts, clear service limitations and medical content review. | Active | High |
| `industry-compliance-researcher` | Agent | Research/review specialist in Department 27 who researches current industry disclosures and standards. Uses authoritative sources for the actual project industry and flags compliance questions for the user. | Active | High |
| `real-estate-website-specialist` | Agent | Research/review specialist in Department 27 advising on property listings, availability and disclosures. Covers listing pages, availability states, site-visit enquiries, area and pricing clarity, and verified regulatory disclosures. | Active | High |
| `independent-review-director` | Agent | Leads Department 28 and reports directly to website-cto. Independently challenges unsupported claims, incomplete work and inadequate implementation regardless of implementation decisions. | Active | High |
| `final-release-reviewer` | Agent | Review specialist in Department 28 who identifies remaining release blockers. Checks for CRITICAL/HIGH defects, failed builds, broken conversions, privacy exposure and incomplete verification. | Active | High |
| `requirements-verification-reviewer` | Agent | Review specialist in Department 28 who compares completed work to every original user requirement. Traces each requirement to concrete evidence. | Active | High |
| `senior-design-reviewer` | Agent | Review specialist in Department 28 who independently reviews visual quality and creative execution. Evaluates originality, hierarchy, consistency and mobile visual quality against the approved direction. | Active | High |
| `senior-engineering-reviewer` | Agent | Review specialist in Department 28 who independently reviews architecture and engineering quality. Inspects maintainability, correctness, framework patterns and tests. | Active | High |
| `marketing-analytics` | Skill | Analytics implementation and measurement guidance: tracking plans, event taxonomy, GA4/GTM, UTMs and honest rate calculations. | Active | Medium |
| `marketing-content-strategy` | Skill | Plans content as a product: pillars and topic clusters, searchable versus shareable pieces, prioritized ideas and a 60/30/10 calendar. | Active | Medium |
| `marketing-copywriting` | Skill | Writes and rewrites conversion copy for pages, diagnosing whether the input is a blank brief, a real voice or a point edit before changing anything. | Active | High |
| `marketing-cro` | Skill | Conversion-rate optimization for marketing pages and forms, diagnosing value proposition, headlines, CTAs, hierarchy, trust, objections and friction. | Active | High |
| `safe-skill-vendor` | Skill | Researches, scores, security-reviews and safely vendors third-party OpenCode skills from GitHub and marketplaces without running untrusted installers or scripts. | Active | High |
| `design-systems` | Skill | Builds and maintains design systems and shared component libraries, covering design tokens, theming, component APIs, states, accessibility, documentation, testing and semver releases. | Active | Medium |
| `mobile-native` | Skill | Makes a web app feel native on a phone by fixing the platform-layer CSS and meta-tag tells that separate a website in a browser from something installed. | Active | Medium |
| `ui-ux-pro-max` | Skill | UI/UX design intelligence backed by a local searchable catalog, guiding interface design, components, design systems, accessibility, interaction, responsive layout, typography, color, charts and stack-specific implementation. | Active | High |
| `ui-ux-pro-max/data` | Supporting data | The local CSV catalog consumed by ui-ux-pro-max's BM25 search engine, holding styles, product palettes and reasoning profiles, font pairings, UX rules, icons, motion presets, chart guidance and per-stack implementation notes. | Active | Low |
| `web-frontend-design` | Skill | Guidance for distinctive, intentional visual design when building or reshaping UI, covering aesthetic direction, typography and choices that avoid templated defaults. | Active | High |
| `playwright-best-practices` | Skill | Comprehensive Playwright guidance covering E2E, component, API, visual, accessibility, security, Electron and extension testing. | Active | High |
| `privacy-engineering` | Skill | Implements and audits GDPR/CCPA privacy controls at the code, data and infrastructure layers, producing a validated findings.json. | Active | Medium |
| `vercel-react-best-practices` | Skill | Performance optimization guidelines for React and Next.js from Vercel Engineering, organized as 70 rules across 8 impact-prioritized categories. | Active | High |
| `web-security-review` | Skill | Reviews web applications against all ten OWASP Top 10 (2021) risks following the OWASP secure-agent-playbook procedure. | Active | High |
| `website-orchestrator` | Skill | Routes website planning, design, development, SEO/AEO/GEO, performance, accessibility, QA, security and release work through the multi-agent organization, activating only the relevant specialists. | Active | High |
| `industry-website-intelligence` | Skill | Activates only the relevant vertical requirements for real estate, financial services, healthcare, NGO, e-commerce and SaaS websites while verifying sensitive claims. | Active | High |
| `web-design-guidelines` | Skill | Reviews UI code against Vercel's Web Interface Guidelines and reports terse file:line findings for accessibility, focus, forms, animation and related UX rules. | Active | High |
| `web-quality-accessibility` | Skill | Audits and improves web accessibility against WCAG 2.2 using the POUR principles, conformance levels and evidence-led Lighthouse and axe checks. | Active | High |
| `web-quality-audit` | Skill | A composite, evidence-led audit across performance, accessibility, SEO, best practices and agentic browsing. | Active | High |
| `web-quality-best-practices` | Skill | Modern web standards for security, browser compatibility and code quality, based on Lighthouse best-practices audits. | Active | High |
| `web-quality-core-web-vitals` | Skill | Targeted LCP, INP and CLS optimization that measures field data first, diagnoses with browser traces, and re-tests after fixes. | Active | High |
| `web-quality-performance` | Skill | Evidence-led performance optimization covering the critical rendering path, images, fonts, caching, runtime work and third-party scripts. | Active | High |
| `website-release-gate` | Skill | Applies an evidence-based website quality scorecard and final multi-agent acceptance checklist before any website is declared production-ready. | Active | High |
| `geo-optimizer` | Skill | Audits and fixes a site's AI-search technical signals using the geo CLI, scoring readiness from 0 to 100 across nine categories. | Active | Medium |
| `marketing-ai-seo` | Skill | AI search optimization (AEO/GEO) to make content discoverable, extractable and citable by AI Overviews, ChatGPT, Perplexity, Claude, Gemini and Copilot. | Active | High |
| `marketing-schema` | Skill | Implements and validates JSON-LD schema.org markup that matches visible page content and targets currently supported Google features. | Active | High |
| `marketing-seo-audit` | Skill | Diagnoses SEO across crawlability, technical foundations, on-page content, quality and authority, with prioritized findings. | Active | High |
| `seo-geo` | Skill | Audits content for AI Overviews and answer engines using Google's official AI-optimization position, with citability, structure, authority and crawler-access criteria. | Active | High |
| `seo-local` | Skill | Audits local SEO across Google Business Profile signals, reviews, local on-page work, NAP and citations, local schema and authority. | Active | High |
| `seo-schema` | Skill | Detects, validates and generates Schema.org JSON-LD, Microdata and RDFa with current type-status guidance. | Active | High |

## 4. Duplicates and overlaps

- **Resolved duplicate IDs:** `vercel-react-best-practices` and `web-design-guidelines` existed in both `skills/` and `.opencode/skills/`. The `.opencode` copies were removed; the richer originals in `./skills` are preserved.
- **Overlapping but distinct IDs (kept, documented):** `seo-audit` (root, v2.3.1) vs `marketing-seo-audit` (newer v2.3.1+); `seo-geo-aeo` (root) vs `seo-geo`/`marketing-ai-seo`; `marketing-schema` vs `seo-schema` (both structured data); global `webapp-testing` vs `playwright-best-practices`.
- Precedence rule if two skills ever share an ID: explicit `skills` config entries load last and win, then project `.opencode/skills`, then global compatibility directories.

## 5. Broken or outdated findings

| Finding | Evidence | Action |
| --- | --- | --- |
| Root `./skills` was not discoverable by OpenCode | No `skills` entry existed in any config; default discovery paths do not include `./skills` | Added `"skills": ["./skills"]` |
| 120 referenced files were missing | Link check across all SKILL.md files | Downloaded 114 from the pinned upstream commits; rewrote sibling links in 3 files; 1 placeholder and 2 environment paths remain |
| `__pycache__` committed | `.opencode/skills/ui-ux-pro-max/scripts/__pycache__` | Removed; `__pycache__/` and `*.pyc` added to `.gitignore` |
| `seo-geo` has a `[url]` placeholder link | `seo-geo/SKILL.md` | Left as an intentional template placeholder |
| `seo-geo-aeo` links to `computer:///sessions/...` output paths | `skills/seo-geo-aeo/SKILL.md` | Needs Fix: environment-specific paths from another agent session; edit only when the skill is next revised |
| Root skills were referenced by AGENTS.md for manual reading | `AGENTS.md` line 17 | Now also discoverable through the config entry |

## 6. Missing ARK capabilities

| ARK requirement | Existing coverage | Status |
| --- | --- | --- |
| Next.js and React | `vercel-react-best-practices` (full rules), frontend department, bundled Next.js docs rule in AGENTS.md | Covered |
| TypeScript | `typescript-specialist` agent, typecheck script | Covered |
| Frontend UI/UX | `ui-ux-pro-max`, `web-design-guidelines`, `web-frontend-design`, `design-systems`, `mobile-native`, UX department | Covered |
| Real estate domain | `real-estate-website-specialist`, `industry-website-intelligence`, `seo-local` | Covered |
| Property search and filtering | Frontend/UX/QA agents; no dedicated skill | Covered by agents (no skill needed) |
| Backend/API integration | Backend department (`api-engineer`, `authentication-engineer`), `web-security-review` | Covered |
| Database | Database department; repository has demo data + optional remote API | Not applicable until a datastore is confirmed |
| SEO/AEO/GEO | `marketing-seo-audit`, `marketing-ai-seo`, `seo-geo`, `marketing-schema`, `seo-schema`, SEO/AEO/GEO departments | Covered |
| Local SEO | `seo-local`, local SEO department | Covered |
| Security | `web-security-review`, `privacy-engineering`, security department | Covered |
| Performance | `web-quality-performance`, `web-quality-core-web-vitals`, performance department | Covered |
| Accessibility | `web-quality-accessibility`, accessibility department (WCAG 2.2 AA) | Covered |
| Playwright and QA | `playwright-best-practices`, QA department, existing `e2e/` suite | Covered |
| DevOps and deployment | Release department; `.github/workflows/e2e.yml`; Vercel docs | Covered by agents |
| Conversion optimization | `marketing-cro`, conversion department | Covered |
| Documentation | Repository docs plus generated documentation UI; no dedicated skill | Adequate; optional writing skill only |

No additional skill or agent was necessary: the existing roster already covers every ARK requirement.

## 7. Validation

| Check | Command / method | Result |
| --- | --- | --- |
| Config parses | JSONC comment strip + `json.load` | PASS |
| Agent definitions | 123 files, frontmatter description + valid mode | PASS, 0 malformed, unique IDs |
| Skill frontmatter | Every `SKILL.md` has a description | PASS |
| Skill IDs | Root vs `.opencode` comparison | PASS after duplicate removal |
| Local references | Markdown link existence check | 0 broken real links (1 `[url]` placeholder, 2 `computer://` paths) |
| Lint | `npm run lint` | PASS: 0 errors, 96 pre-existing warnings |
| Typecheck | `npm run typecheck` | PASS |
| Production build | `npm run build` | PASS: Next.js 16.5.1 compiled successfully, TypeScript finished, 134 static pages generated; warnings only (missing `metadataBase`) |
| Playwright E2E | Not run | Browsers and a running app are required; out of this audit's scope |
| OpenCode runtime recognition | `opencode` CLI not installed on PATH in this environment | Cannot be run here; configuration was validated structurally instead |

## 8. Changes implemented

- Added `"skills": ["./skills"]` to `.opencode/opencode.jsonc`.
- Removed 2 duplicate skill directories from `.opencode/skills`.
- Restored 114 referenced documentation files from pinned upstream commits; rewrote 3 SKILL.md files to point at the installed skill IDs.
- Removed committed Python bytecode; extended `.gitignore`.
- Updated the documentation UI entries and regenerated `assets/data.js`.
- Added this audit report.

## 9. Remaining recommendations

1. Revise `skills/seo-geo-aeo/SKILL.md` to replace leftover `computer:///sessions/...` output paths with portable relative paths.
2. Optionally add the official Next.js Cache Components skill when working on caching or instant navigation; not required now.
3. Run the Playwright suite (`e2e/`) in CI or locally before any release; this audit did not run it.
4. Install the OpenCode CLI on this machine to run runtime configuration validation directly.
5. Review the 96 ESLint warnings separately from this OpenCode audit; they are application-code quality items.
