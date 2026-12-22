import { NextResponse } from "next/server";
import { submitValuationRequest } from "@/lib/api/inquiries";
import { validateValuation } from "@/lib/api/validation";
import { guardMutation, pick, readJsonBody, upstreamError } from "@/lib/api/http";
import type { ValuationRequestInput } from "@/lib/api/types";

const FIELDS = ["name", "email", "phone", "purpose", "type", "neighborhood", "bedrooms", "area", "message", "consent"] as const;

export async function POST(request: Request) {
  const denied = guardMutation(request);
  if (denied) return denied;
  const parsed = await readJsonBody(request);
  if (!parsed.ok) return parsed.response;

  const fieldErrors = validateValuation(parsed.body as never);
  if (Object.keys(fieldErrors).length) {
    return NextResponse.json({ ok: false, error: "validation", fieldErrors }, { status: 422 });
  }
  const payload = pick<ValuationRequestInput>(parsed.body, FIELDS);
  try {
    return NextResponse.json(await submitValuationRequest(payload), { status: 201 });
  } catch {
    return upstreamError();
  }
}
