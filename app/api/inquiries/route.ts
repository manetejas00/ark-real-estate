import { NextResponse } from "next/server";
import { getProperty } from "@/lib/api/properties";
import { submitInquiry } from "@/lib/api/inquiries";
import { validateInquiry } from "@/lib/api/validation";
import { guardMutation, pick, readJsonBody, upstreamError } from "@/lib/api/http";
import type { InquiryInput } from "@/lib/api/types";

const FIELDS = ["kind", "propertyId", "agentId", "name", "email", "phone", "message", "consent"] as const;

export async function POST(request: Request) {
  const denied = guardMutation(request);
  if (denied) return denied;
  const parsed = await readJsonBody(request);
  if (!parsed.ok) return parsed.response;

  const fieldErrors = validateInquiry(parsed.body as never);
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ ok: false, error: "validation", fieldErrors }, { status: 422 });
  }
  const payload = pick<InquiryInput>(parsed.body, FIELDS);
  try {
    if (payload.propertyId) {
      const listing = await getProperty(payload.propertyId);
      if (!listing) return NextResponse.json({ ok: false, error: "property_not_found" }, { status: 404 });
      if (listing.availability === "sold") return NextResponse.json({ ok: false, error: "property_sold" }, { status: 409 });
    }
    return NextResponse.json(await submitInquiry(payload), { status: 201 });
  } catch {
    return upstreamError();
  }
}
