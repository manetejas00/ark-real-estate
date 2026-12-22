import { properties as parked } from "@/data/demo/properties";
import { catalogueProperties, referenceProperties } from "@/data/projects/catalogue-properties";
import { filterProperties, serializeQuery } from "@/lib/search";
import { apiConfig } from "./config";
import { isRemote, remoteGet, UpstreamError } from "./remote";
import type { Paged, Property, PropertyQuery } from "./types";

const demo = catalogueProperties;
const detailRecords = [...demo, ...referenceProperties, ...parked];

/** Typed data-access layer. UI code never imports `data/demo/*` directly. */

export async function listProperties(q: PropertyQuery = {}): Promise<Paged<Property>> {
  if (isRemote()) return remoteGet<Paged<Property>>(`/properties?${serializeQuery(q)}`);
  const all = filterProperties(q.ids?.length ? detailRecords : demo, q);
  const pageSize = Math.min(Math.max(q.pageSize ?? apiConfig.pageSize, 1), apiConfig.maxPageSize);
  const totalPages = Math.max(1, Math.ceil(all.length / pageSize));
  const page = Math.min(Math.max(q.page ?? 1, 1), totalPages);
  return {
    items: all.slice((page - 1) * pageSize, page * pageSize),
    total: all.length,
    page,
    pageSize,
    totalPages,
    isDemo: true,
  };
}

export async function getProperty(idOrSlug: string): Promise<Property | null> {
  if (isRemote()) {
    try {
      return await remoteGet<Property>(`/properties/${encodeURIComponent(idOrSlug)}`);
    } catch (error) {
      // A missing listing is a real 404; outages must surface as upstream errors.
      if (error instanceof UpstreamError && error.status === 404) return null;
      throw error;
    }
  }
  return detailRecords.find((p) => p.id === idOrSlug || p.slug === idOrSlug) ?? null;
}

export async function getSimilarProperties(p: Property, limit = 3): Promise<Property[]> {
  const res = await listProperties({ purpose: p.purpose, pageSize: 100 });
  return res.items
    .filter((x) => x.id !== p.id)
    .map((x) => ({
      x,
      s: (x.neighborhood === p.neighborhood ? 3 : 0) + (x.type === p.type ? 2 : 0) + (x.purpose === p.purpose ? 2 : 0) + (p.price > 0 && x.price > 0 ? -Math.abs(Math.log(x.price / p.price)) : 0),
    }))
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((r) => r.x);
}

/** Fetches every page for a filter, so remote mode is not limited to the first page. */
async function allProperties(q: PropertyQuery = {}): Promise<Property[]> {
  const pageSize = apiConfig.maxPageSize;
  const first = await listProperties({ ...q, page: 1, pageSize });
  const items = [...first.items];
  for (let page = 2; page <= first.totalPages; page++) {
    items.push(...(await listProperties({ ...q, page, pageSize })).items);
  }
  return items;
}

export async function getPropertySlugs(): Promise<string[]> {
  if (isRemote()) return (await allProperties()).map((p) => p.slug);
  return detailRecords.map((p) => p.slug);
}

/** Price bounds per purpose, used to scale filter sliders. */
export async function getPriceBounds(): Promise<Record<"sale" | "rent" | "sell", { min: number; max: number }>> {
  const b = (pp: Property[]) => pp.length ? { min: Math.min(...pp.map((p) => p.price)), max: Math.max(...pp.map((p) => p.price)) } : { min: 0, max: 0 };
  if (isRemote()) {
    const [sale, rent, sell] = await Promise.all([
      allProperties({ purpose: "sale" }),
      allProperties({ purpose: "rent" }),
      allProperties({ purpose: "sell" }),
    ]);
    return { sale: b(sale), rent: b(rent), sell: b(sell) };
  }
  return {
    sale: b(demo.filter((p) => p.purpose === "sale")),
    rent: b(demo.filter((p) => p.purpose === "rent")),
    sell: b(demo.filter((p) => p.purpose === "sell")),
  };
}
