"use client";

import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/components/providers/AppProvider";
import { ThemeToggle } from "./Header";
import { Contour } from "@/components/ui/Contour";

/** T — The atlas index: navigation, contact options, legal. */
export function Footer() {
  const { t, href, theme } = useApp();
  // parked: neighbourhood essays, agents, sell, landlords, valuation, about, FAQ, sign in, and admin are off the public footer.
  // ["/neighborhoods", t.nav.neighborhoods], ["/sell", t.nav.sell], ["/landlords", t.nav.landlords], ["/valuation", t.nav.valuation], ["/agents", t.nav.agents], ["/about", t.nav.about], ["/faq", t.nav.faq], ["/login", t.nav.login], ["/admin", t.nav.admin]
  const cols: { title: string; links: [string, string][] }[] = [
    { title: t.nav.explore, links: [["/", t.nav.home], ["/properties", t.nav.listings], ["/map", "Map"]] },
    // parked: rent sample listings and the Projects page.
    // ["/rent", t.nav.rent], ["/properties", "Properties"], ["/developments", "Projects"],
    { title: t.nav.company, links: [["/journal", t.nav.journal], ["/contact", t.nav.contact]] },
    { title: t.nav.tools, links: [["/compare", t.nav.compare], ["/mortgage-calculator", t.nav.mortgage], ["/saved", t.nav.saved], ["/saved-searches", t.nav.savedSearches]] },
  ];
  return (
    <footer className="relative isolate mt-24 overflow-hidden border-t border-line bg-paper2 pb-28 md:pb-10">
      <Contour seed={4} rings={12} animate={false} className="absolute inset-0 -z-10 h-full w-full opacity-40" />
      <div className="wrap pt-14">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="grid content-start gap-5">
            <p className="annot !text-copper">{t.common.brand} · {t.footer.indexTitle}</p>
            <Image src={theme === "dark" ? "/brand/ark-logo-dark.webp" : "/brand/ark-logo-light.webp"} alt="ARK Infra Groups" width={120} height={133} className="rounded-sm" unoptimized />
            <p className="display h-lg">{t.common.tagline}</p>
            {/* parked: footer blurb described the sample-home catalogue.
            <p className="max-w-[42ch] text-sm text-soft">{t.footer.blurb}</p>
            */}
            {/* parked: demo newsletter. It did not send mail. */}
            {/*
            <form className="flex max-w-sm gap-2" onSubmit={(e) => e.preventDefault()} aria-label={t.footer.newsletter}>
              <label className="sr-only" htmlFor="nl">{t.forms.email}</label>
              <input id="nl" type="email" className="field" placeholder={t.forms.email} disabled aria-describedby="nl-hint" />
              <button className="btn" disabled>{t.footer.subscribe}</button>
            </form>
            <p id="nl-hint" className="annot">{t.footer.newsletterHint}</p>
            */}
            {/* Moved from the About page principle “Say what is known”. */}
            <p className="max-w-[46ch] text-sm text-soft">Sample figures, illustrative maps and generated plans are always labelled as such.</p>
          </div>
          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3" aria-label={t.footer.indexTitle}>
            {cols.map((c) => (
              <div key={c.title} className="grid content-start gap-3">
                <p className="annot">{c.title}</p>
                <ul className="grid gap-2 text-sm">
                  {c.links.map(([to, label]) => (
                    <li key={to}><Link href={href(to)} className="underline-offset-4 hover:underline">{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-12 grid gap-4 border-t border-line pt-6 text-sm text-soft md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{t.footer.rights}</span>
            <Link href={href("/privacy")} className="underline-offset-4 hover:underline">{t.nav.privacy}</Link>
            <Link href={href("/terms")} className="underline-offset-4 hover:underline">{t.nav.terms}</Link>
            <span className="annot">{t.footer.coords}</span>
          </div>
          <div className="flex items-center gap-2"><ThemeToggle /></div>
        </div>
        {/* parked: this notice claimed the public catalogue was sample listings and AI-generated images.
        <p className="annot mt-6">{t.common.demoNotice}</p>
        */}
      </div>
    </footer>
  );
}
