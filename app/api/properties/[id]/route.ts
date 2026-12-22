import { NextResponse } from "next/server";
import { getProperty } from "@/lib/api/properties";
import { publicJson, upstreamError } from "@/lib/api/http";

export async function GET(_req: Request, ctx: RouteContext<"/api/properties/[id]">) {
  const { id } = await ctx.params;
  try {
    const p = await getProperty(id);
    if (!p) return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
    return publicJson(p);
  } catch {
    return upstreamError();
  }
}
