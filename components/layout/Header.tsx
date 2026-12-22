"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useHydrated } from "@/lib/hooks";
import { Heart, Menu, Moon, Scale, Search, Sun, X } from "lucide-react";
import { useApp } from "@/components/providers/AppProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, setTheme, t } = useApp();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      className={`icon-btn ${className}`}
      aria-label={dark ? t.common.switchToLight : t.common.switchToDark}
      title={dark ? t.common.switchToLight : t.common.switchToDark}
      onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); setTheme(dark ? "light" : "dark", { x: r.left + r.width / 2, y: r.top + r.height / 2 }); }}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export function Header() {
  const { t, href, favorites, compare, theme } = useApp();
  const stored = useHydrated();
  const compared = stored ? compare.length : 0;
  const pathname = usePathname();
  const path = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const panelEl = panel.current;
    const focusable = () => Array.from(panelEl?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? []);
    focusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    // The overlay is modal: make everything behind it inert while it is open.
    const behind = [document.querySelector("header"), document.querySelector("main"), document.querySelector("footer")].filter((el): el is HTMLElement => !!el);
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => el.removeAttribute("inert"));
      document.body.style.overflow = "";
      (previous ?? trigger.current)?.focus?.();
    };
  }, [open]);

  const primary = [
    { to: "/", label: t.nav.home },
    { to: "/properties", label: t.nav.listings },
    // parked: the Projects page is not public. Use Buy and Sell.
    // { to: "/properties", label: "Properties" },
    // { to: "/rent", label: t.nav.rent },
    // { to: "/developments", label: "Projects" },
    { to: "/map", label: "Map" },
    { to: "/journal", label: t.nav.journal },
    { to: "/contact", label: t.nav.contact },
  ];
  // parked: neighbourhood essays, agents, sell, landlords, valuation, about, FAQ, and sign in are off the public header.
  // { to: "/neighborhoods", label: t.nav.neighborhoods },
  // { to: "/agents", label: t.nav.agents },
  // { to: "/sell", label: t.nav.sell },
  // { to: "/landlords", label: t.nav.landlords },
  // { to: "/valuation", label: t.nav.valuation },
  // { to: "/about", label: t.nav.about },
  // { to: "/faq", label: t.nav.faq },
  // { to: "/login", label: t.nav.login },
  const secondary = [
    { to: "/compare", label: t.nav.compare },
    { to: "/mortgage-calculator", label: t.nav.mortgage },
    { to: "/saved", label: t.nav.saved },
    { to: "/saved-searches", label: t.nav.savedSearches },
  ];
  const isActive = (to: string) => to === "/" ? path === "/" : path === href(to) || path.startsWith(href(to) + "/");

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper safe-t" style={{ height: "var(--header-h)" }}>
        <div className="wrap flex h-full items-center justify-between gap-4">
          <Link href={href("/")} className="flex shrink-0 items-center" aria-label={`ARK Infra Groups - ${t.nav.home}`}>
            <Image src={theme === "dark" ? "/brand/ark-logo-dark.webp" : "/brand/ark-logo-light.webp"} alt="" width={50} height={56} className="h-12 w-auto sm:h-14" unoptimized />
          </Link>

          <nav aria-label={t.nav.primary} className="hidden items-center gap-6 lg:flex">
            {primary.map((n) => (
              <Link key={n.to} href={href(n.to)} aria-current={isActive(n.to) ? "page" : undefined} className="group relative py-2 text-sm font-medium">
                {n.label}
                <span className={`absolute inset-x-0 -bottom-px h-px origin-left bg-copper transition-transform duration-300  ${isActive(n.to) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link href={href("/properties")} className="icon-btn hidden sm:inline-grid" aria-label={t.common.search}><Search size={18} /></Link>
            <Link href={href("/saved")} className="icon-btn relative" aria-label={`${t.nav.saved} (${favorites.length})`}>
              <Heart size={18} />
              {favorites.length > 0 && <span className="num absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center bg-copper px-1 text-[10px] font-bold text-oncopper">{favorites.length}</span>}
            </Link>
            <Link href={href("/compare")} className="icon-btn relative hidden sm:inline-grid" aria-label={`${t.nav.compare} (${compared})`}>
              <Scale size={18} />
              {compared > 0 && <span className="num absolute -end-1.5 -top-1.5 grid h-5 min-w-5 place-items-center bg-copper px-1 text-[10px] font-bold text-oncopper">{compared}</span>}
            </Link>

            <ThemeToggle />
            <button ref={trigger} type="button" className="icon-btn lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={t.common.menu} onClick={() => setOpen(true)}><Menu size={18} /></button>
          </div>
        </div>
      </header>

      {/* mobile / full menu */}
      <div ref={panel} id="mobile-nav" hidden={!open} className="fixed inset-0 z-[100] overflow-auto bg-paper safe-t safe-b" role="dialog" aria-modal="true" aria-label={t.common.menu}>
        <div className="wrap flex h-16 items-center justify-between">
          <span className="annot">{t.footer.indexTitle}</span>
          <div className="flex gap-1.5"><button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label={t.common.close}><X size={18} /></button></div>
        </div>
        <nav className="wrap grid gap-8 pb-16 pt-4 md:grid-cols-2" aria-label={t.nav.primary}>
          <ol className="grid gap-1">
            {primary.map((n, i) => (
              <li key={n.to}>
                <Link onClick={() => setOpen(false)} href={href(n.to)} className="group flex items-baseline gap-4 border-b border-line py-3">
                  <span className="annot !text-copper">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display h-md">{n.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <ul className="grid content-start gap-1">
            {secondary.map((n) => (
              <li key={n.to}><Link onClick={() => setOpen(false)} href={href(n.to)} className="block py-2.5 text-lg">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
