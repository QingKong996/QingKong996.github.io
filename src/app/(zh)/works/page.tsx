import type { Metadata } from "next";
import { WorksPageView } from "@/components/pages/works-page-view";
import { buildWorksIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = buildWorksIndexMetadata("zh");

export default function ZhWorksPage() {
  return <WorksPageView locale="zh" />;
}
