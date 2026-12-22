import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DictScope } from "@/components/providers/DictScope";
import { getDictionary } from "@/lib/i18n";
import { isLocale } from "@/lib/i18n/config";
import { isRemote } from "@/lib/api/remote";

/** Private section: every route under it stays out of the index by default. */
export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Adds the "admin: d.admin" copy to the client dictionary for this route only (see DictScope). */
export default async function Layout({ children, params }: LayoutProps<"/[lang]/admin">) {
  const { lang } = await params;
  // The console has no authentication yet. Hide it entirely once a real backend is configured,
  // so it cannot become an unauthenticated admin surface by accident.
  if (isRemote()) notFound();
  if (!isLocale(lang)) return <>{children}</>;
  const d = getDictionary(lang);
  return <DictScope ns={{ admin: d.admin }}>{children}</DictScope>;
}
