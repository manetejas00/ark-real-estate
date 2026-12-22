import { NextResponse } from "next/server";
import { getProperty } from "@/lib/api/properties";
import { submitViewingRequest } from "@/lib/api/inquiries";
import { validateViewing } from "@/lib/api/validation";
import { guardMutation, pick, readJsonBody, upstreamError } from "@/lib/api/http";
import type { ViewingRequestInput } from "@/lib/api/types";

const FIELDS = ["propertyId", "name", "email", "phone", "date", "time", "mode", "message", "consent"] as const;

export async function POST(request: Request) {
  const denied = guardMutation(request);
  if (denied) return denied;
  const parsed = await readJsonBody(request);
  if (!parsed.ok) return parsed.response;

  const fieldErrors = validateViewing(parsed.body as never);
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ ok: false, error: "validation", fieldErrors }, { status: 422 });
  }
  const payload = pick<ViewingRequestInput>(parsed.body, FIELDS);
  try {
    const listing = await getProperty(payload.propertyId);
    if (!listing) return NextResponse.json({ ok: false, error: "property_not_found" }, { status: 404 });
    if (listing.availability === "sold") return NextResponse.json({ ok: false, error: "property_sold" }, { status: 409 });
    return NextResponse.json(await submitViewingRequest(payload), { status: 201 });
  } catch {
    return upstreamError();
  }
}
