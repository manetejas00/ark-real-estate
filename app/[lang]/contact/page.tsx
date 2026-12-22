import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryForm } from "@/components/forms/forms";
import { PageHeader } from "@/components/ui/SectionHead";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale } from "@/lib/i18n/config";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = getDictionary(lang).pages.contact.meta;
  return pageMetadata({ lang, title: m.title, description: m.description, path: "/contact" });
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const p = t.pages.contact;
  const faq = [t.pages.faq.items[1], t.pages.faq.items[2], t.pages.faq.items[4], t.pages.faq.items[8]];
  const crumbs: [string, string][] = [[t.nav.home, href(lang, "/")], [p.title, href(lang, "/contact")]];

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd(crumbs), faqJsonLd(faq)]} />
      <Breadcrumbs label={t.property.breadcrumb} items={crumbs.map(([name, href]) => ({ name, href }))} />
      <PageHeader eyebrow={p.eyebrow} title={p.title} intro={p.intro} />
      <div className="wrap grid gap-14 pb-24 lg:grid-cols-12">
        <section className="lg:col-span-7" aria-labelledby="contact-form">
          <h2 id="contact-form" className="display h-md mb-6">{t.forms.agencyTitle}</h2>
          <p className="mb-4 max-w-[52ch] text-sm text-soft">This form checks your details. It does not send email. Nothing is delivered to an agent.</p>
          <InquiryForm kind="contact" />
        </section>

        <aside className="grid content-start gap-10 lg:col-span-4 lg:col-start-9">
          {(p.officeName || p.address || p.phone || p.email) && (
            <section>
              <p className="annot mb-3 !text-copper">{p.officeTitle}</p>
              <address className="grid gap-4 border-t border-line pt-4 not-italic">
                {p.officeName && <p className="display h-sm">{p.officeName}</p>}
                {p.address && <p className="text-soft">{p.address}</p>}
                {p.phone && <p className="grid gap-1 text-sm">
                  <span className="annot">{p.phoneLabel}</span>
                  <a className="num hover:underline" dir="ltr" href={`tel:${p.phone.replace(/\s/g, "")}`}>{p.phone}</a>
                </p>}
                {p.email && <p className="grid gap-1 text-sm">
                  <span className="annot">{p.emailLabel}</span>
                  <a className="hover:underline" dir="ltr" href={`mailto:${p.email}`}>{p.email}</a>
                </p>}
              </address>
              <p className="mt-4 text-xs text-mute">{p.notice}</p>
            </section>
          )}
          {p.hours.length > 0 && (
            <section>
              <p className="annot mb-3 !text-copper">{p.hoursTitle}</p>
              <dl className="border-t border-line">
                {p.hours.map((h) => (
                  <div key={h.d} className="flex items-baseline justify-between gap-4 border-b border-linesoft py-3 text-sm">
                    <dt className="text-soft">{h.d}</dt>
                    <dd className="num">{h.h}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </aside>

        <section className="lg:col-span-12" aria-labelledby="contact-faq">
          <h2 id="contact-faq" className="display h-md mb-4">Questions about searching and estimates</h2>
          <p className="mb-4 max-w-[62ch] text-soft">ARK answers cover how to search, what the mortgage estimate is, and what happens when you submit a form.</p>
          <div className="border-t border-line">
            {faq.map((item) => (
              <details key={item.q} className="border-b border-line">
                <summary className="cursor-pointer py-4 text-lg">{item.q}</summary>
                <p className="max-w-[62ch] pb-4 text-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
        <nav className="lg:col-span-12" aria-label="Related pages">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li><Link className="hover:underline" href={href(lang, "/properties")}>{t.nav.listings}</Link></li>
            <li><Link className="hover:underline" href={href(lang, "/map")}>{t.nav.map}</Link></li>
            <li><Link className="hover:underline" href={href(lang, "/mortgage-calculator")}>{t.nav.mortgage}</Link></li>
            <li><Link className="hover:underline" href={href(lang, "/journal")}>{t.nav.journal}</Link></li>
          </ul>
        </nav>
        {/* parked: sample eight-area map.
        <MapView markers={[]} areas={areas} interactive={false} controls={false} cluster={false} label={p.mapLabel} />
        */}
      </div>
    </>
  );
}
