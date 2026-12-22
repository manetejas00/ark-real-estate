import { listAgents } from "@/lib/api/agents";
import { publicJson, upstreamError } from "@/lib/api/http";

export async function GET() {
  try {
    return publicJson(await listAgents());
  } catch {
    return upstreamError();
  }
}
