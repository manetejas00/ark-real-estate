import type { Metadata } from "next";
import { apiConfig } from "@/lib/api/config";
import { href, type Locale } from "@/lib/i18n/config";

/** Browser-only or signed-in surfaces. They stay fetchable so crawlers can read `noindex`. */
export const PRIVATE_PATHS = ["/login", "/account", "/admin", "/saved", "/saved-searches", "/compare"] as const;

/** Parked routes render a stub. They must not be indexed. */
export const PARKED_PATHS = ["/about", "/faq", "/neighborhoods", "/agents", "/landlords", "/valuation"] as const;

type SocialImage = { url: string; width?: number; height?: number; alt?: string };

/**
 * One metadata builder for public, private and parked routes.
 * Canonicals are root paths (English has no locale prefix). Open Graph and
 * Twitter cards are emitted only for indexable pages so private routes do not
 * advertise themselves. The file-based `opengraph-image` still applies when
 * no image is passed.
 */
export function pageMetadata(opts: {
  lang: Locale;
  title: string | { absolute: string };
  description?: string;
  /** Public path used as the canonical URL. Redirect sources should pass the destination. */
  path: string;
  index?: boolean;
  follow?: boolean;
  /** Home and listings omit a canonical until the public origin is configured. */
  canonicalWhenConfigured?: boolean;
  openGraphType?: "website" | "article";
  images?: SocialImage[];
  publishedTime?: string;
  siteName?: string;
  /** Social title when it should differ from the document title. */
  socialTitle?: string;
}): Metadata {
  const index = opts.index !== false;
  const follow = opts.follow !== false;
  const path = opts.path.startsWith("/") ? opts.path : `/${opts.path}`;
  const canonical = href(opts.lang, path);
  const includeCanonical = opts.canonicalWhenConfigured ? Boolean(apiConfig.siteUrl) : true;
  const titleText = typeof opts.title === "string" ? opts.title : opts.title.absolute;
  const socialTitle = opts.socialTitle ?? titleText;
  const images = opts.images?.map((image) => ({
    url: image.url,
    width: image.width,
    height: image.height,
    alt: image.alt,
  }));

  return {
    title: opts.title,
    description: opts.description,
    // A noindex page must not also advertise a canonical: Google treats that as a mixed signal.
    alternates: includeCanonical && index ? { canonical } : undefined,
    robots: index && follow ? undefined : { index, follow },
    ...(index
      ? {
          openGraph: {
            title: socialTitle,
            description: opts.description,
            type: opts.openGraphType ?? "website",
            siteName: opts.siteName ?? "ARK",
            locale: "en_IN",
            url: canonical,
            ...(images ? { images } : {}),
            ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
          },
          twitter: {
            card: "summary_large_image" as const,
            title: socialTitle,
            description: opts.description,
            ...(images ? { images: images.map((image) => image.url) } : {}),
          },
        }
      : {}),
  };
}
