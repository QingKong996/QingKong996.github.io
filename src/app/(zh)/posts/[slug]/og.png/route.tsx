import { getAllPosts } from "@/lib/content";
import { renderPostDetailOgResponse } from "@/lib/og-routes";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getAllPosts("zh").map((post) => ({ slug: post.slug }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return renderPostDetailOgResponse(slug, "zh");
}
