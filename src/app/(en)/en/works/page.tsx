import type { Metadata } from "next";
import { WorksPageView } from "@/components/pages/works-page-view";
import { buildWorksIndexMetadata } from "@/lib/seo";

export const metadata: Metadata = buildWorksIndexMetadata("en");

export default function EnWorksPage() {
  return <WorksPageView locale="en" />;
}
