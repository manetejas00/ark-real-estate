# ARK Infra Group — Brand Colour Update Report (colour-only)

Scope: mandatory brand colour update. The original approved ARK Infra Group navy-and-orange
logo is not stored in the project (`public/brand/` holds legacy copper/limestone raster
variants). Exact colours were extracted from the four original logo PNGs supplied with the
request (see "Extraction" below). No UI/UX, layout, component, typography, spacing, radius,
navigation, image, icon or animation behaviour was changed; only colour values were updated.

## 1. Original logo colour palette (extracted)

Method: pixel analysis of the four supplied original logo PNGs (1080×1080 with tagline,
1254×1254 with/without tagline). Opaque pixels with the dominant flat fill were bucketed by
hue; the median of each bucket is the exact brand value. Variance across variants:

| Colour | HEX | RGB | HSL | Notes |
| --- | --- | --- | --- | --- |
| Navy | `#012161` | `rgb(1, 33, 97)` | `hsl(220, 98%, 19%)` | variants `#012159–#022361` |
| Orange | `#FD6200` | `rgb(253, 98, 0)` | `hsl(23, 100%, 50%)` | variants `#FC5700–#FC6302` |

Derived (same hue, computed, documented in `app/globals.css`):
`--brand-navy-2: #022361`, `--brand-orange-ink: #A84100`, `--brand-on-navy: #F1EDE2`,
`--brand-on-orange: #012161`, `--brand-navy-lift: #77A2F8`, `--brand-navy-lift-2: #9EBDFA`.

## 2. Previous → updated colour values

Semantic aliases (all other neutral/semantic tokens unchanged: paper, paper-2, surface,
ink, ink-soft, ink-mute, line, line-soft, shadow, scrim, map tokens, error `#b3321f` / dark
`#ff8f7a`, map pin `#1d4ed8`):

| Token | Light (before → after) | Dark (before → after) |
| --- | --- | --- |
| `--forest` | `#1f3b2d` → `#012161` | `#7fb192` → `#77A2F8` |
| `--forest-2` | `#2e5441` → `#022361` | `#9cc8ad` → `#9EBDFA` |
| `--on-forest` | `#f1ede2` (unchanged) | `#0f1a14` (unchanged) |
| `--copper` (accent text/icons/focus/borders) | `#914a21` → `#A84100` | `#e0955d` → `#FD6200` (exact logo orange) |
| `--on-copper` (light) | `#fff` (unchanged) | `#15130f` (unchanged) |
| `.btn-copper` / `.icon-btn[aria-pressed="true"]` (fills) | `#914a21` / `#e0955d` → `#FD6200` (exact logo orange), text `#012161` | same (text `#15130f`) |
| `::selection`, `.nightfall` glow, scroll-ruler thumb, progress-tower fill, skyline lit windows, `fxb` orb/wash, `LightStudy` sun, `pd-dot`/`pd-qmark`/range thumb | legacy copper → exact logo orange | exact logo orange |
| `AtlasMap` marker label on hot marker | `#fff` → `var(--on-copper)` (white on light AA orange; dark navy on exact orange) | same |

Neutral tokens, typography, spacing, radius, borders, animations and all component/layout
geometry are unchanged.

## 3. Centralized theme configuration

- `app/globals.css` — canonical `--brand-*` primitives + semantic aliases; existing
  `--forest` / `--forest-2` / `--on-forest` / `--copper` / `--on-copper` names are kept as
  aliases so the ~75 existing Tailwind class usages keep working unchanged.
- `lib/brand-tokens.ts` — literal mirror (HEX/RGB/HSL) used by non-CSS contexts: Satori OG
  image (`app/[lang]/opengraph-image.tsx`) and the root-replacing global error
  boundary (`app/global-error.tsx`).
- `@theme inline` additions: `--color-brandnavy`, `--color-brandnavy2`,
  `--color-brandnavylift`, `--color-brandorange`, `--color-brandorangeink`,
  `--color-accent`, `--color-onaccent`.

## 4. Modified files

`app/globals.css`, `app/global-error.tsx`, `app/[lang]/opengraph-image.tsx`,
`components/atlas/AtlasMap.tsx`, `components/home/s1/HeroScene.tsx`,
`components/home/s2/fx-b/ProgressTower.tsx`, `components/home/s2/fx-b/Skyline.tsx`,
`components/home/s2/fx-b/fxb.css`, `components/property/LightStudy.tsx`,
`components/property/property-fx.css`, `lib/brand-tokens.ts` (new).
No logo/image file was modified or replaced.

## 5. Screenshots

Before/after captured at mobile 390, tablet 768, desktop 1440 (+ dark desktop home),
routes home, properties, contact, about. Files: `docs/qa/brand-colour/before/`,
`docs/qa/brand-colour/after/`.

## 6. Accessibility verification

- axe (serious/critical, WCAG2 A/AA + WCAG21 A/AA) on `/en/properties`,
  `/en/properties/skyline-one-penthouse`, `/en/contact`, `/en/faq`: 4/4 passed.
- Measured token pairings: `#A84100` on light papers 4.63–5.58:1 (AA normal); `#012161`
  on `#FD6200` 4.98:1; `#fff` on `#A84100` 6.14:1; `#15130f` on `#FD6200` 6.11:1;
  exact `#FD6200` on dark surfaces 5.54–6.14:1; `#15130f` on `#77A2F8` 7.34:1;
  `#0f1a14` on `#77A2F8` ≥6:1.
- Semantic colours unchanged and compliant: `#b3321f` 4.67–5.63:1; dark `#ff8f7a`
  7.57–8.40:1.

## 7. Build and test results

- `next typecheck`: pass. `eslint`: 0 errors (97 pre-existing warnings). `next build`: pass.
- Playwright E2E: 69 passed / 10 failed / 17 skipped on the changed tree.
- The same specs fail on the untouched baseline (robots.txt, sitemap.xml, canonical link,
  contact form, flows) — pre-existing/environmental, unrelated to this change.
- Console/page errors: 0 before and 0 after.

## 8. Layout verification (before vs after)

Measured element geometry (x/y/width/height), font sizes, border radius, document height/width
for header, footer, main, h1, `.btn-primary`, `.btn-copper` on all 13 captures: 0 mismatches.
Pixel diff is confined to colour changes (only expected token changes appear).

## 9. Confirmation

No UI/UX redesign was performed: no layout, component, structure, typography, spacing,
radius, navigation, image, icon-position, animation or route changes. Only colour values
changed.

## 10. Known limitations / assumptions

- Exact logo files were not in the repo; values come from the supplied PNGs (median of flat
  fill pixels). Project raster logos in `public/brand/` were intentionally left untouched
  (no image replacement authorized).
- Small accent text (`--copper` = `#A84100`) on navy (`bg-forest`) sections is 2.46:1,
  pre-existing (was 1.86:1 with `#914a21`); exact logo orange `#FD6200` passes AA there
  (4.98:1).
- Pre-existing E2E failures (robots/sitemap/canonical/contact-form/flows) are unchanged.
