import type { Metadata } from "next";
import { getAllWorkCategories, getAllWorks } from "@/lib/content";
import { createSocialImage } from "@/lib/og-image";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion";
import { WorksExplorer } from "@/components/works-explorer";

const description = "开源项目、桌面应用与全栈工程实践。";
const socialTitle = `作品 | ${siteConfig.displayName}`;
const socialImage = createSocialImage("/works/og.png", socialTitle);

export const metadata: Metadata = {
  title: "作品",
  description,
  alternates: {
    canonical: "/works/",
  },
  openGraph: {
    type: "website",
    url: "/works/",
    siteName: siteConfig.displayName,
    title: socialTitle,
    description,
    locale: "zh_CN",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    site: siteConfig.xHandle,
    creator: siteConfig.xHandle,
    title: socialTitle,
    description,
    images: [socialImage],
  },
};

export default function WorksPage() {
  const works = getAllWorks().map((work) => ({
    slug: work.slug,
    format: work.format,
    title: work.title,
    summary: work.summary,
    year: work.year,
    category: work.category,
    status: work.status,
    techStack: work.techStack,
    accent: work.accent,
    repoUrl: work.repoUrl,
    demoUrl: work.demoUrl,
    featured: work.featured,
    order: work.order,
  }));
  const categories = getAllWorkCategories();

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 sm:px-8 sm:py-28">
      <header className="mb-14 sm:mb-16">
        <Reveal immediate blur y={18}>
          <h1 className="text-4xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
            作品
          </h1>
        </Reveal>
        <Reveal immediate delay={0.08} y={14}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {description}
          </p>
        </Reveal>
      </header>

      <WorksExplorer works={works} categories={categories} />
    </div>
  );
}
