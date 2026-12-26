import type { Metadata } from "next";
import { WorkDetailView } from "@/components/pages/work-detail-view";
import { getAllWorks, getWorkBySlug } from "@/lib/content";
import { buildWorkDetailMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllWorks("zh").map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildWorkDetailMetadata(getWorkBySlug(slug, "zh"), "zh");
}

export default async function ZhWorkDetailPage({ params }: Props) {
  const { slug } = await params;
  return <WorkDetailView slug={slug} locale="zh" />;
}
