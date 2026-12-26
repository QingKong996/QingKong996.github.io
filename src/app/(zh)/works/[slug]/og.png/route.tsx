import { getAllWorks } from "@/lib/content";
import { renderWorkDetailOgResponse } from "@/lib/og-routes";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getAllWorks("zh").map((work) => ({ slug: work.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return renderWorkDetailOgResponse(slug, "zh");
}
