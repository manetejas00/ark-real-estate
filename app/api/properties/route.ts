import { listProperties } from "@/lib/api/properties";
import { parseQuery } from "@/lib/search";
import { publicJson, upstreamError } from "@/lib/api/http";

export async function GET(request: Request) {
  try {
    return publicJson(await listProperties(parseQuery(new URL(request.url).searchParams)));
  } catch {
    return upstreamError();
  }
}
