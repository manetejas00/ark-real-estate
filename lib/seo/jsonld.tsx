import { toSquareFeet } from "@/lib/i18n/format";
import { apiConfig } from "@/lib/api/config";
import type { Article, Property } from "@/lib/api/types";
import { href, tr, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

type Json = Record<string, unknown>;

/** Renders schema.org structured data. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const abs = (path: string) => `${apiConfig.siteUrl}${path}`;
/** Matches the sentence shown in the footer. Do not add offices, phones or awards that are not on the page. */
const LABEL_NOTE = "Sample figures, illustrative maps and generated plans are always labelled as such.";

/** Organization + WebSite for the home page. Contact details stay empty until they are published. */
export function siteJsonLd(lang: Locale): Json[] {
  const t = getDictionary(lang);
  const orgId = abs("/#organization");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": orgId,
      name: t.common.brand,
      url: abs(href(lang, "/")),
      description: t.home.meta.definition,
      disambiguatingDescription: LABEL_NOTE,
      image: abs("/brand/ark-logo-light.webp"),
      logo: { "@type": "ImageObject", url: abs("/brand/ark-logo-light.webp") },
      areaServed: ["Mira Road", "Bhayandar", "Borivali", "Kandivali"].map((name) => ({ "@type": "Place", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": abs("/#website"),
      name: t.common.brand,
      url: abs(href(lang, "/")),
      description: t.home.meta.description,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: abs(`${href(lang, "/properties")}?q={search_term_string}`) },
        "query-input": "required name=search_term_string",
      },
    },
  ];
}

const ACCOMMODATION: Record<Property["type"], string> = {
  villa: "House", house: "House", townhouse: "House", apartment: "Apartment",
  penthouse: "Apartment", residence: "Residence", land: "Place", commercial: "Place",
};

/** RealEstateListing for a property detail page, built only from the (sample) listing data. */
export function listingJsonLd(p: Property, lang: Locale): Json {
  const url = abs(href(lang, `/properties/${p.slug}`));
  if (p.unconfirmed) return {
    "@context": "https://schema.org", "@type": "WebPage", url,
    name: tr(p.title, lang), description: tr(p.summary, lang),
    about: { "@type": "ApartmentComplex", name: tr(p.title, lang), address: tr(p.location, lang) },
  };
  const isLand = p.type === "land";
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    "@id": url,
    url,
    name: tr(p.title, lang),
    description: tr(p.summary, lang),
    disambiguatingDescription: p.isDemo ? "Illustrative sample property." : undefined,
    inLanguage: "en-IN",
    datePosted: p.addedAt,
    image: p.images.map((i) => i.src.startsWith("/") ? abs(i.src) : i.src),
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: p.currency,
      businessFunction: p.purpose === "rent" ? "http://purl.org/goodrelations/v1#LeaseOut" : "http://purl.org/goodrelations/v1#Sell",
      availability: p.availability === "sold" ? "https://schema.org/SoldOut" : p.availability === "available" ? "https://schema.org/InStock" : p.availability === "coming-soon" ? "https://schema.org/PreOrder" : "https://schema.org/LimitedAvailability",
      ...(p.purpose === "rent" && p.pricePeriod
        ? { priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: p.currency, unitCode: p.pricePeriod === "year" ? "ANN" : "MON" } }
        : {}),
    },
    about: {
      "@type": ACCOMMODATION[p.type],
      name: tr(p.title, lang),
      address: { "@type": "PostalAddress", addressLocality: tr(p.location, lang), addressCountry: p.isDemo ? "IN" : undefined },
      ...(isLand
        ? {}
        : {
            numberOfBedrooms: p.bedrooms,
            numberOfBathroomsTotal: p.bathrooms,
            floorSize: { "@type": "QuantitativeValue", value: toSquareFeet(p.area), unitCode: "FTK" },
          }),
    },
  };
}

/** FAQPage. Pass only questions that are visible on the same page. */
export function faqJsonLd(items: { q: string; a: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** BlogPosting for a journal essay. The author string already says when the byline is a sample. */
export function articleJsonLd(article: Article, lang: Locale): Json {
  const url = abs(href(lang, `/journal/${article.slug}`));
  const image = article.image.src.startsWith("/") ? abs(article.image.src) : article.image.src;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": url,
    mainEntityOfPage: url,
    headline: tr(article.title, lang),
    description: tr(article.excerpt, lang),
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: "en-IN",
    image,
    author: { "@type": "Person", name: tr(article.author, lang) },
    // Inline the entities: journal pages do not render the home page's Organization/WebSite nodes,
    // so an @id-only reference would dangle.
    publisher: {
      "@type": "Organization",
      "@id": abs("/#organization"),
      name: getDictionary(lang).common.brand,
      url: abs(href(lang, "/")),
      logo: { "@type": "ImageObject", url: abs("/brand/ark-logo-light.webp") },
    },
    isPartOf: { "@type": "WebSite", "@id": abs("/#website"), name: getDictionary(lang).common.brand, url: abs(href(lang, "/")) },
    disambiguatingDescription: "Sample editorial content from ARK. It is not professional advice.",
  };
}

/** HowTo for a procedure that is written out on the page. */
export function howToJsonLd(input: { name: string; description: string; steps: { name: string; text: string }[] }): Json {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    step: input.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
    })),
  };
}

/** ItemList of public URLs. Names and links only — no prices. */
export function itemListJsonLd(name: string, items: { name: string; path: string }[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: abs(item.path),
    })),
  };
}

/** BreadcrumbList from [name, path] pairs (paths are public, e.g. "/properties"). */
export function breadcrumbJsonLd(items: [string, string][]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
  };
}
