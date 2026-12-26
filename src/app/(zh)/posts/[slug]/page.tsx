import type { Metadata } from "next";
import { PostDetailView } from "@/components/pages/post-detail-view";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { buildPostDetailMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts("zh").map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildPostDetailMetadata(getPostBySlug(slug, "zh"), "zh");
}

export default async function ZhPostDetailPage({ params }: Props) {
  const { slug } = await params;
  return <PostDetailView slug={slug} locale="zh" />;
}
