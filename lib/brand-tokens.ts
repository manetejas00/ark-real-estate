/**
 * ARK Infra Group brand palette — centralized literal mirror of `app/globals.css`.
 *
 * Used in contexts where CSS custom properties cannot resolve (Satori OG images,
 * the root-replacing global error boundary, and Three.js fallback colours).
 * For all CSS/DOM styling, update the canonical `--brand-*` tokens in
 * `app/globals.css` and mirror any change here.
 *
 * Extracted from the original approved ARK Infra Group navy-and-orange logo
 * (median of flat-fill pixels across the three supplied logo variants;
 * navy variance #012159–#022361, orange variance #FC5700–#FC6302):
 *   Navy   #012161 · rgb(1, 33, 97)   · hsl(220, 98%, 19%)
 *   Orange #FD6200 · rgb(253, 98, 0)  · hsl(23, 100%, 50%)
 */
export const brandTokens = {
  navy: {
    hex: "#012161",
    rgb: "rgb(1, 33, 97)",
    hsl: "hsl(220, 98%, 19%)",
  },
  navy2: {
    hex: "#022361",
    rgb: "rgb(2, 35, 97)",
    hsl: "hsl(219, 96%, 20%)",
  },
  orange: {
    hex: "#FD6200",
    rgb: "rgb(253, 98, 0)",
    hsl: "hsl(23, 100%, 50%)",
  },
  /** Derived same-hue orange for WCAG AA small text/accent on light papers (5.12–5.58:1). */
  orangeInk: {
    hex: "#A84100",
    rgb: "rgb(168, 65, 0)",
    hsl: "hsl(23, 100%, 33%)",
  },
  /** Derived light navy for dark-theme surfaces (6.65–7.38:1). */
  navyLift: {
    hex: "#77A2F8",
    rgb: "rgb(119, 162, 248)",
    hsl: "hsl(220, 90%, 72%)",
  },
  onNavy: {
    hex: "#F1EDE2",
    rgb: "rgb(241, 237, 226)",
    hsl: "hsl(43, 35%, 92%)",
  },
  onOrange: {
    hex: "#012161",
    rgb: "rgb(1, 33, 97)",
    hsl: "hsl(220, 98%, 19%)",
  },
} as const;
