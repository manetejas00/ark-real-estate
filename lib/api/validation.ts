import type { InquiryInput, ValuationRequestInput, ViewingRequestInput } from "./types";
import { PROPERTY_TYPES } from "./types";

/**
 * Shared validators (browser + server). Errors are message KEYS, translated by the UI
 * through `t.forms.errors[key]` so validation messages follow the active language.
 */
export type ErrorKey = "required" | "email" | "phone" | "consent" | "short" | "long" | "date" | "past" | "number" | "invalid";
export type FieldErrors<T> = Partial<Record<keyof T, ErrorKey>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s.-]{7,20}$/;
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** Keep in sync with MAX_BODY_BYTES in lib/api/http.ts. */
export const LIMITS = { name: 100, email: 254, phone: 20, message: 2000, neighborhood: 120 } as const;

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
const tooLong = (v: string, max: number) => v.length > max;

function common(e: Record<string, ErrorKey>, i: { name?: unknown; email?: unknown; phone?: unknown; consent?: unknown }) {
  const name = text(i.name);
  const email = text(i.email);
  const phone = text(i.phone);
  if (!name) e.name = "required";
  else if (name.length < 2) e.name = "short";
  else if (tooLong(name, LIMITS.name)) e.name = "long";
  if (!email) e.email = "required";
  else if (!EMAIL.test(email)) e.email = "email";
  else if (tooLong(email, LIMITS.email)) e.email = "long";
  if (phone && !PHONE.test(phone)) e.phone = "phone";
  else if (tooLong(phone, LIMITS.phone)) e.phone = "long";
  if (i.consent !== true) e.consent = "consent";
}

function message(e: Record<string, ErrorKey>, value: unknown) {
  const m = text(value);
  if (!m) e.message = "required";
  else if (m.length < 10) e.message = "short";
  else if (tooLong(m, LIMITS.message)) e.message = "long";
}

export function validateInquiry(i: Partial<InquiryInput> = {}): FieldErrors<InquiryInput> {
  const e: Record<string, ErrorKey> = {};
  common(e, i ?? {});
  message(e, i.message);
  if (!["contact", "agent", "details", "seller", "landlord"].includes(String(i.kind))) e.kind = "invalid";
  return e as FieldErrors<InquiryInput>;
}

export function validateViewing(i: Partial<ViewingRequestInput> = {}, today = new Date()): FieldErrors<ViewingRequestInput> {
  const e: Record<string, ErrorKey> = {};
  common(e, i ?? {});
  if (tooLong(text(i.message), LIMITS.message)) e.message = "long";
  const propertyId = text(i.propertyId);
  const date = text(i.date);
  if (!propertyId) e.propertyId = "required";
  else if (tooLong(propertyId, 200)) e.propertyId = "long";
  if (!date) e.date = "required";
  else if (!DATE_ONLY.test(date) || Number.isNaN(Date.parse(date))) e.date = "date";
  else {
    const pad = (n: number) => String(n).padStart(2, "0");
    const todayStr = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
    if (date < todayStr) e.date = "past";
  }
  if (!["morning", "afternoon", "evening"].includes(String(i.time))) e.time = "required";
  if (!["in-person", "video"].includes(String(i.mode))) e.mode = "required";
  return e as FieldErrors<ViewingRequestInput>;
}

export function validateValuation(i: Partial<ValuationRequestInput> = {}): FieldErrors<ValuationRequestInput> {
  const e: Record<string, ErrorKey> = {};
  common(e, i ?? {});
  if (tooLong(text(i.message), LIMITS.message)) e.message = "long";
  const neighborhood = text(i.neighborhood);
  if (!PROPERTY_TYPES.includes(i.type as never)) e.type = "required";
  if (!neighborhood) e.neighborhood = "required";
  else if (tooLong(neighborhood, LIMITS.neighborhood)) e.neighborhood = "long";
  if (i.purpose !== "sale" && i.purpose !== "rent") e.purpose = "required";
  if (!(Number(i.area) > 0)) e.area = "number";
  if (!(Number(i.bedrooms) >= 0) || i.bedrooms === undefined) e.bedrooms = "number";
  return e as FieldErrors<ValuationRequestInput>;
}
