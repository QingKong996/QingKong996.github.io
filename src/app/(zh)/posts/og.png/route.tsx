import { renderPostsSectionOgResponse } from "@/lib/og-routes";

export const dynamic = "force-static";

export async function GET() {
  return renderPostsSectionOgResponse("zh");
}
