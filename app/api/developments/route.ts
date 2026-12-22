import { listDevelopments } from "@/lib/api/developments";
import { publicJson, upstreamError } from "@/lib/api/http";

export async function GET() {
  try {
    return publicJson(await listDevelopments());
  } catch {
    return upstreamError();
  }
}
