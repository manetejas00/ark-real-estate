import { getProperty } from "./properties";
import { apiConfig } from "./config";
import { isRemote, remotePost } from "./remote";
import type { InquiryInput, SubmissionResult, ValuationRequestInput, ViewingRequestInput } from "./types";

const ref = (prefix: string) => `${prefix}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

/** Short-window duplicate protection (per server instance). */
const recent = new Map<string, { at: number; result: SubmissionResult }>();
const DEDUPE_MS = 2 * 60 * 1000;

function webhookUrl(raw: string): URL | null {
  if (!raw) return null;
  const url = new URL(raw);
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" && !(url.protocol === "http:" && local)) throw new Error("Insecure enquiry webhook URL.");
  if (url.username || url.password) throw new Error("Enquiry webhook URL must not contain credentials.");
  return url;
}

/**
 * In demo mode nothing is delivered to anyone: the result is flagged `simulated: true`
 * and the UI says so. In remote mode the payload is forwarded to the backend.
 */
async function submit<T extends object>(endpoint: string, prefix: string, input: T): Promise<SubmissionResult> {
  const key = `${endpoint}:${JSON.stringify(input)}`;
  const now = Date.now();
  const seen = recent.get(key);
  if (seen && now - seen.at < DEDUPE_MS) return seen.result;
  for (const [k, v] of recent) if (now - v.at >= DEDUPE_MS) recent.delete(k);

  let result: SubmissionResult;
  if (isRemote()) {
    result = await remotePost<SubmissionResult>(endpoint, input);
  } else {
    const propertyId = "propertyId" in input && typeof input.propertyId === "string" ? input.propertyId : undefined;
    const listing = propertyId ? await getProperty(propertyId) : null;
    if (listing?.isDemo) {
      result = { ok: true, simulated: true, reference: ref(`DEMO-${prefix}`) };
    } else {
      const hook = webhookUrl(apiConfig.inquiryWebhook);
      if (hook) {
        const response = await fetch(hook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
          redirect: "manual",
          signal: AbortSignal.timeout(10_000),
        });
        if (!response.ok) throw new Error("Enquiry delivery failed.");
        result = { ok: true, simulated: false, reference: ref(prefix) };
      } else {
        result = { ok: true, simulated: true, reference: ref(`DEMO-${prefix}`) };
      }
    }
  }
  recent.set(key, { at: now, result });
  return result;
}

export const submitInquiry = (i: InquiryInput) => submit("/inquiries", "INQ", i);
export const submitViewingRequest = (i: ViewingRequestInput) => submit("/viewing-requests", "VIEW", i);
export const submitValuationRequest = (i: ValuationRequestInput) => submit("/valuation-requests", "VAL", i);
