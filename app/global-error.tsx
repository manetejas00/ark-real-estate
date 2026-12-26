"use client";

import { brandTokens } from "@/lib/brand-tokens";

/** Last-resort boundary: replaces the root layout, so it renders its own <html>/<body> with inline styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const ink = "#15130f";
  return (
    <html lang="en-IN">
      <body style={{ margin: 0, background: "#efeae0", color: ink, fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: 640, margin: "0 auto", padding: "96px 24px" }}>
          <p style={{ fontFamily: "ui-monospace, monospace", fontSize: 12, letterSpacing: "0.14em", color: brandTokens.orangeInk.hex, textTransform: "uppercase" }}>ARK · 500</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: 40, lineHeight: 1.1, margin: "16px 0" }}>Something went wrong.</h1>
          <p style={{ color: "#4d483f", lineHeight: 1.6 }}>An unexpected error stopped the page from loading. Please try again.</p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: 24, padding: "12px 20px", background: brandTokens.navy.hex, color: brandTokens.onNavy.hex, border: `1px solid ${brandTokens.navy.hex}`, cursor: "pointer", font: "inherit" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
