import { NextResponse } from "next/server";
import { apiConfig } from "./config";

/** Shared request hardening for Route Handlers (server-only). */

export const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_MAX = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

/**
 * Best-effort in-memory limiter. It protects a single server instance; a
 * multi-instance deployment should add a platform WAF or shared store.
 */
const hits = new Map<string, number[]>();

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "local";
}

function rateLimited(key: string, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 1000) {
    for (const [k, v] of hits) if (!v.some((time) => now - time < RATE_LIMIT_WINDOW_MS)) hits.delete(k);
  }
  return false;
}

/** Same-origin enforcement for state-changing requests. Returns an error response or null. */
export function guardMutation(request: Request): NextResponse | null {
  const origin = request.headers.get("origin");
  if (origin) {
    const allowed = new Set([new URL(request.url).origin]);
    if (apiConfig.siteUrl) allowed.add(new URL(apiConfig.siteUrl).origin);
    if (!allowed.has(origin)) return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
  } else {
    const site = request.headers.get("sec-fetch-site");
    if (site && site !== "same-origin" && site !== "none") {
      return NextResponse.json({ ok: false, error: "forbidden_origin" }, { status: 403 });
    }
  }
  if (rateLimited(`${new URL(request.url).pathname}:${clientIp(request)}`)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429, headers: { "Retry-After": "600" } });
  }
  return null;
}

type BodyResult = { ok: true; body: Record<string, unknown> } | { ok: false; response: NextResponse };

/** Content-type, size and shape checks before any JSON parsing. */
export async function readJsonBody(request: Request): Promise<BodyResult> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().startsWith("application/json")) {
    return { ok: false, response: NextResponse.json({ ok: false, error: "unsupported_media_type" }, { status: 415 }) };
  }
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    return { ok: false, response: NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 }) };
  }
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return { ok: false, response: NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 }) };
  }
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return { ok: false, response: NextResponse.json({ ok: false, error: "payload_too_large" }, { status: 413 }) };
  }
  try {
    const payload: unknown = JSON.parse(raw);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new Error("Expected an object");
    return { ok: true, body: payload as Record<string, unknown> };
  } catch {
    return { ok: false, response: NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 }) };
  }
}

export const cacheHeaders = (seconds = 60) => ({
  "Cache-Control": `public, s-maxage=${seconds}, stale-while-revalidate=${seconds * 5}`,
});

export const publicJson = (data: unknown, seconds = 60) => NextResponse.json(data, { headers: cacheHeaders(seconds) });

export const upstreamError = () => NextResponse.json({ ok: false, error: "upstream" }, { status: 502 });

/** Copies only allow-listed, defined fields from an untrusted body. */
export function pick<T extends object>(body: Record<string, unknown>, keys: readonly (keyof T & string)[]): T {
  const out: Record<string, unknown> = {};
  for (const key of keys) if (body[key] !== undefined) out[key] = body[key];
  return out as T;
}
