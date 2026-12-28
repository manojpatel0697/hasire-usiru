import { readEnv } from "@/server/env";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ status: "ok", version: readEnv().version }, { headers: { "Cache-Control": "no-store" } });
}
