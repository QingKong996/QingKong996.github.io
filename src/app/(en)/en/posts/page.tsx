import type { Metadata } from "next";
import { PostsPageView } from "@/components/pages/posts-page-view";
import { buildPostsIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPostsIndexMetadata("en");

export default function EnPostsPage() {
  return <PostsPageView locale="en" />;
}
