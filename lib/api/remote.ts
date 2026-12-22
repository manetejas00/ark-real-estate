import { apiConfig } from "./config";

/**
 * Server-side proxy to the real backend (DATA_SOURCE=remote).
 * The API key stays on the server; browsers only ever talk to our own /api routes.
 */

const TIMEOUT_MS = 10_000;

export class UpstreamError extends Error {
  constructor(readonly status?: number) {
    super(status ? `Backend request failed (${status})` : "Backend request failed");
    this.name = "UpstreamError";
  }
}

/** Only HTTPS (or plain HTTP to a local backend during development) is accepted. */
function checkedUrl(raw: string): URL {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new UpstreamError();
  }
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) throw new UpstreamError();
  if (url.username || url.password) throw new UpstreamError();
  return url;
}

export async function remoteGet<T>(path: string, init?: RequestInit): Promise<T> {
  const base = checkedUrl(apiConfig.backendUrl).toString().replace(/\/+$/, "");
  const headers: Record<string, string> = { Accept: "application/json", ...(init?.headers as Record<string, string> | undefined) };
  if (apiConfig.backendKey) headers.Authorization = `Bearer ${apiConfig.backendKey}`;
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      ...init,
      headers,
      cache: init?.cache ?? "no-store",
      redirect: "manual",
      signal: init?.signal ?? AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new UpstreamError();
  }
  if (!res.ok) throw new UpstreamError(res.status);
  return (await res.json()) as T;
}

export async function remotePost<T>(path: string, body: unknown): Promise<T> {
  return remoteGet<T>(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export const isRemote = () => apiConfig.dataSource === "remote" && !!apiConfig.backendUrl;
