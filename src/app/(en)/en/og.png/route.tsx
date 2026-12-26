import { renderHomeOgResponse } from "@/lib/og-routes";

export const dynamic = "force-static";

export async function GET() {
  return renderHomeOgResponse("en");
}
