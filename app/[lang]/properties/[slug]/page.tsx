import { InquiryForm, ViewingForm } from "@/components/forms/forms";
import { ProjectGuide } from "@/components/property/ProjectGuide";
import { getFeaturedDevelopment } from "@/lib/api/developments";
import { ParkedNotice } from "@/components/ui/ParkedNotice";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { notFound } from "next/navigation";
import { getProperty, getPropertySlugs, getSimilarProperties } from "@/lib/api/properties";
import { getAgent } from "@/lib/api/agents";
import { getNeighborhood } from "@/lib/api/locations";
import { getDevelopment, listFeaturedDevelopments } from "@/lib/api/developments";
import { getDictionary } from "@/lib/i18n";
import { href, isLocale, locales, tr } from "@/lib/i18n/config";
import { PARKED_PROPERTY_SLUGS } from "@/data/demo/properties";
import { PropertyCard } from "@/components/property/PropertyCard";
import { PropertyDetailProvider } from "@/components/property/PropertyDetailContext";
import { PropertyHero } from "@/components/property/PropertyHero";
import { PropertyGallery } from "@/components/property/PropertyGallery";
import { MobileActionBar, SideCard } from "@/components/property/PropertyActions";
import { AgentBlock } from "@/components/property/AgentBlock";
import { DevelopmentLink, EssentialsSection, FinanceSection, NeighborhoodSection, SpecsSection, StorySections, buildSections, sectionNumbers } from "@/components/property/PropertyDetailSections";
import { SectionIndex } from "@/components/property/SectionIndex";
import { JsonLd, breadcrumbJsonLd, listingJsonLd } from "@/lib/seo/jsonld";
import "@/components/property/property-fx.css";

// The whole route must be produced statically. Listed slugs are prerendered at
// build time; for any other slug Next.js waits for the static result instead of
// streaming the loading.tsx fallback with a 200, so notFound() below yields a
// real HTTP 404 on the very first request (dynamicParams is not available with
// Cache Components).
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const slugs = new Set([...PARKED_PROPERTY_SLUGS, ...await getPropertySlugs()]);
  return locales.flatMap((lang) => Array.from(slugs, (slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/properties/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  if ((PARKED_PROPERTY_SLUGS as readonly string[]).includes(slug)) {
    return { title: "Parked listing", robots: { index: false, follow: false } };
  }
  const p = await getProperty(slug);
  const t = getDictionary(lang);
  if (!p) return { title: t.property.notFoundTitle };
  const title = p.unconfirmed ? `${p.purpose === "sell" ? "Sell at " : ""}${tr(p.title, lang)} · ${tr(p.location, lang)}` : tr(p.title, lang);
  const summary = tr(p.summary, lang) || t.property.metaFallback;
  // Developers' names may be real while sizes, prices and availability are samples: say so in both fields.
  const description = p.isDemo ? "Sample property. " + summary : p.unconfirmed ? "Sample listing. " + summary : summary;
  const cover = p.images[0];
  return pageMetadata({
    lang,
    title,
    description,
    path: `/properties/${p.slug}`,
    canonicalWhenConfigured: true,
    index: !p.isDemo,
    socialTitle: `${title} — ARK`,
    images: cover ? [{ url: cover.src, width: cover.width, height: cover.height, alt: tr(cover.alt, lang) }] : undefined,
  });
}

export default async function PropertyRoute({ params }: PageProps<"/[lang]/properties/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  if ((PARKED_PROPERTY_SLUGS as readonly string[]).includes(slug)) {
    return <ParkedNotice title="This listing is parked" />;
  }
  return <RealProperty lang={lang} slug={slug} />;
}

async function RealProperty({ lang, slug }: { lang: "en"; slug: string }) {
  const record = await getProperty(slug);
  if (!record) notFound();
  const p = {
    ...record,
    floorPlan: undefined,
    story: record.images.length > 0 ? {
      ...record.story,
      light: record.story?.light ?? { en: "Move the slider to preview the image from morning to night." },
    } : record.story,
  };

  const project = p.unconfirmed && p.developmentId ? getFeaturedDevelopment(p.developmentId) : undefined;
  const [agent, hood, similar, dev] = await Promise.all([
    p.agentId ? getAgent(p.agentId) : Promise.resolve(null),
    getNeighborhood(p.neighborhood),
    getSimilarProperties(p, 3),
    p.developmentId && !listFeaturedDevelopments().length ? getDevelopment(p.developmentId) : Promise.resolve(null),
  ]);
  const t = getDictionary(lang);
  const sections = buildSections(p, lang, { hasAgent: !!agent });
  const nums = sectionNumbers(sections, lang);

  return (
    <PropertyDetailProvider property={p} agent={agent}>
      <JsonLd
        data={[
          ...(!p.isDemo ? [listingJsonLd(p, lang)] : []),
          breadcrumbJsonLd([
            [t.nav.home, href(lang, "/")],
            [t.nav.listings, href(lang, "/properties")],
            [tr(p.title, lang), href(lang, `/properties/${p.slug}`)],
          ]),
        ]}
      />
      {project ? <ProjectGuide project={project} selling={p.purpose === "sell"} property={p} /> : (
      <article className={`pd-root ${p.availability === "sold" ? "[&_img]:grayscale" : ""}`}>
        <PropertyHero />
        <SectionIndex items={sections} />
        <PropertyGallery />
        {p.slug === "man-opus" && <section className="wrap py-12" aria-labelledby="man-opus-flats">
          <h2 className="display h-md" id="man-opus-flats">MAN Opus flat configurations</h2>
          <p className="mt-3 max-w-prose text-soft">MAN Realty lists 1, 1.5 and 2 BHK flats in Mira Road East. The developer describes a clubhouse, gym, play area and high-speed lifts. The figures below illustrate possible listings. Ask ARK to confirm the carpet area, price and availability of a specific flat.</p>
          <table className="mt-5 w-full max-w-2xl text-start text-sm">
            <thead><tr className="border-b border-line text-start">
              <th className="py-3 text-start" scope="col">Configuration</th>
              <th className="py-3 text-start" scope="col">Sample carpet area</th>
              <th className="py-3 text-start" scope="col">Sample asking price</th>
            </tr></thead>
            <tbody>{[["1 BHK", "420", "75 lakh"], ["1.5 BHK", "530", "92 lakh"], ["2 BHK", "690", "1.15 crore"]].map(([type, area, price]) => (
              <tr key={type} className="border-b border-line"><th scope="row" className="py-3 text-start font-medium">{type}</th><td>{area} sq ft</td><td>{"₹"}{price}</td></tr>
            ))}</tbody>
          </table>
          <a className="mt-5 inline-block underline underline-offset-4" href="https://www.manrealty.in/man_opus.html">See the developer’s project details</a>
        </section>}
        <div className="wrap grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0">
            <EssentialsSection p={p} lang={lang} num={nums.essentials} />
            {dev && <DevelopmentLink dev={dev} lang={lang} />}
            <StorySections p={p} lang={lang} nums={nums} />
            <FinanceSection p={p} lang={lang} num={nums.finance} />
            <NeighborhoodSection p={p} hood={hood} lang={lang} num={nums.neighborhood} />
            <SpecsSection p={p} lang={lang} num={nums.specs} />
          </div>
          <div className="hidden pt-24 lg:block"><SideCard /></div>
        </div>
        {p.purpose === "sale" && p.availability === "available" && !p.unconfirmed && (
          <div className="wrap grid gap-8 py-12 md:grid-cols-2">
            <section className="scroll-mt-28 border border-line bg-surface p-5" id="purchase-enquiry" aria-labelledby="enquiry-heading">
              <h2 className="display h-sm mb-4" id="enquiry-heading">Purchase enquiry</h2>
              {p.isDemo && <p className="mb-4 text-sm text-soft">This listing uses sample details. Form delivery depends on the configured enquiry service.</p>}
              <InquiryForm kind="details" propertyId={p.id} agentId={agent?.id || undefined} />
            </section>
            <section className="scroll-mt-28 border border-line bg-surface p-5" id="site-visit" aria-labelledby="site-visit-heading">
              <h2 className="display h-sm mb-4" id="site-visit-heading">Schedule site visit</h2>
              <p className="mb-4 text-sm text-soft">Choose a preferred date and time. A request does not confirm an appointment.</p>
              <ViewingForm propertyId={p.id} />
            </section>
          </div>
        )}
        <div className="wrap"><AgentBlock /></div>
        {similar.length > 0 && (
          <section aria-labelledby="similar-h" className="wrap section border-t border-line">
            <p className="annot !text-copper">{t.property.similar.eyebrow}</p>
            <h2 id="similar-h" className="display h-lg mt-3 mb-10">{t.property.similar.title}</h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => (
                <PropertyCard key={s.id} p={s} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
          </section>
        )}
      </article>)}
      {p.availability !== "sold" && <MobileActionBar />}
    </PropertyDetailProvider>
  );
}

/* parked: fictional sample home with repeated AI-labelled photos
export default async function PropertyPage({ params }: PageProps<"/[lang]/properties/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const p = await getProperty(slug);
  if (!p) notFound();

  const [agent, hood, similar, dev] = await Promise.all([
    getAgent(p.agentId),
    getNeighborhood(p.neighborhood),
    getSimilarProperties(p, 3),
    p.developmentId && !listFeaturedDevelopments().length ? getDevelopment(p.developmentId) : Promise.resolve(null),
  ]);
  const t = getDictionary(lang);
  const sections = buildSections(p, lang, { hasAgent: !!agent });
  const nums = sectionNumbers(sections, lang);

  return (
    <PropertyDetailProvider property={p} agent={agent}>
      <JsonLd
        data={[
          listingJsonLd(p, lang),
          breadcrumbJsonLd([
            [t.nav.home, `/${lang}`],
            [t.nav.listings, `/${lang}/properties`],
            [tr(p.title, lang), `/${lang}/properties/${p.slug}`],
          ]),
        ]}
      />
      <article className="pd-root">
        <PropertyHero />
        <SectionIndex items={sections} />
        <PropertyGallery />
        <div className="wrap grid gap-x-12 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0">
            <EssentialsSection p={p} lang={lang} num={nums.essentials} />
            {dev && <DevelopmentLink dev={dev} lang={lang} />}
            <StorySections p={p} lang={lang} nums={nums} />
            <FinanceSection p={p} lang={lang} num={nums.finance} />
            <NeighborhoodSection p={p} hood={hood} lang={lang} num={nums.neighborhood} />
            <SpecsSection p={p} lang={lang} num={nums.specs} />
          </div>
          <div className="hidden pt-24 lg:block"><SideCard /></div>
        </div>
        <div className="wrap"><AgentBlock /></div>
        {similar.length > 0 && (
          <section aria-labelledby="similar-h" className="wrap section border-t border-line">
            <p className="annot !text-copper">{t.property.similar.eyebrow}</p>
            <h2 id="similar-h" className="display h-lg mt-3 mb-10">{t.property.similar.title}</h2>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => (
                <PropertyCard key={s.id} p={s} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              ))}
            </div>
          </section>
        )}
      </article>
      <MobileActionBar />
    </PropertyDetailProvider>
  );
}

*/
