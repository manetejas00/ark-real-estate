import { listNeighborhoods } from "@/lib/api/locations";
import { publicJson, upstreamError } from "@/lib/api/http";

export async function GET() {
  try {
    return publicJson(await listNeighborhoods());
  } catch {
    return upstreamError();
  }
}
