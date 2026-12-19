import { publicAreas } from "@/data/projects/areas";
import Link from "next/link";
import { PropertyCard } from "@/components/property/PropertyCard";
import { HomeDataProvider } from "@/components/home/HomeDataContext";
import { DictScope } from "@/components/providers/DictScope";
import { CoordinateMarquee, StatsBand } from "@/components/fx/AtlasBands";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { href, isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo/metadata";
import { listProperties } from "@/lib/api/properties";
import { listNeighborhoods } from "@/lib/api/locations";
import { listAgents } from "@/lib/api/agents";
import { listDevelopments, listFeaturedDevelopments } from "@/lib/api/developments";
import { listArticles } from "@/lib/api/articles";
import type { HomeData } from "@/components/home/types";
import { JsonLd, siteJsonLd } from "@/lib/seo/jsonld";
import {
  Hero, FindCoordinates, HomeAtlas, PlacesWithPOV, HomesByCharacter, DifferentPerspective,
} from "@/components/home/s1";
import {
  Collection, NewToAtlas, AboveTheCity, SlowerLiving, SpacesTakingShape, FindNeighborhood, NumbersBehind, NextChapter,
} from "@/components/home/s2";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const m = getDictionary(lang).home.meta;
  return pageMetadata({
    lang,
    title: { absolute: m.title },
    description: m.description,
    path: "/",
    canonicalWhenConfigured: true,
  });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const featured = listFeaturedDevelopments();
  const [props, neighborhoods, agents, developments, articles] = await Promise.all([
    listProperties({ pageSize: 100 }),
    listNeighborhoods(),
    listAgents(),
    featured.length ? Promise.resolve([]) : listDevelopments(),
    listArticles(),
  ]);
  const data: HomeData = {
    properties: props.items,
    neighborhoods,
    // parked: agent bios named Juhu, Bandra West and other localities outside the four areas.
    agents: agents.map((agent) => ({ ...agent, bio: { en: "" }, neighborhoods: [] })),
    developments,
    articles,
  };
  // What the interactive (client) sections receive. Long-form fields they never render are stripped so the
  // homepage HTML stays small; server sections below keep the full `data`.
  const slim: HomeData = {
    ...data,
    neighborhoods: featured.length ? publicAreas : neighborhoods,
    properties: data.properties.map((p) => ({
      ...p,
      description: { en: "" },
      floorPlan: p.floorPlan ? { ...p.floorPlan, floors: p.floorPlan.floors.slice(0, 1) } : undefined,
    })),
    articles: data.articles.map((a) => ({ ...a, body: { en: [] } })),
  };

  const d = getDictionary(lang);
  const flatListings = props.items.filter((p) => p.purpose === "sale" && p.type === "apartment" && p.featured);
  return (
    <DictScope ns={{ home: d.home, home2: d.home2, home3: d.home3, property: d.property }}>
      <JsonLd data={siteJsonLd(lang)} />
      <HomeDataProvider data={slim}>
      <Hero />
      {flatListings.length > 0 && (
        <section id="projects" className="wrap section" aria-label="Featured flats">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display h-lg">Featured flats</h2>
            <Link href={href(lang, "/properties?availability=available")} className="btn">See properties for sale</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flatListings.map((p) => <PropertyCard key={p.id} p={p} />)}
          </div>
        </section>
      )}
      {!featured.length && <StatsBand data={data} lang={lang} developmentCount={developments.length} />}
      <FindCoordinates data={data} lang={lang} />
      <HomeAtlas data={data} lang={lang} />
      {!featured.length && <>
      <PlacesWithPOV data={data} lang={lang} />
      <HomesByCharacter data={data} lang={lang} />
      <DifferentPerspective data={data} lang={lang} />
      <Collection data={data} lang={lang} />
      <NewToAtlas data={data} lang={lang} />
      <AboveTheCity data={data} lang={lang} />
      <SlowerLiving data={data} lang={lang} />
      {/* parked: sample “spaces taking shape” block, replaced by the four verified projects above.
      <SpacesTakingShape data={data} lang={lang} />
      */}
      <FindNeighborhood data={data} lang={lang} />
      <NumbersBehind data={data} lang={lang} />
      </>}
      <section className="wrap section" aria-labelledby="what-is-ark">
        <h2 id="what-is-ark" className="display h-sm">What is ARK?</h2>
        <p className="mt-4 max-w-[62ch] leading-relaxed text-soft">
          Explore flats, land and commercial buildings across the Mumbai region.
        </p>
        <Link className="btn mt-5" href={href(lang, "/properties?availability=sold")}>View the sold portfolio</Link>
      </section>
      <NextChapter data={data} lang={lang} />
      <CoordinateMarquee data={data} lang={lang} />
      </HomeDataProvider>
    </DictScope>
  );
}
