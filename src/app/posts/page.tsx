import type { Metadata } from "next";
import { getAllPosts } from "@/lib/content";
import { createSocialImage } from "@/lib/og-image";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion";
import { PostsExplorer } from "@/components/posts-explorer";

const description = "技术文章、AI 前沿观察与工程实践笔记。";
const socialTitle = `文章 | ${siteConfig.displayName}`;
const socialImage = createSocialImage("/posts/og.png", socialTitle);

export const metadata: Metadata = {
  title: "文章",
  description,
  alternates: {
    canonical: "/posts/",
  },
  openGraph: {
    type: "website",
    url: "/posts/",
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

export default function PostsPage() {
  const posts = getAllPosts().map((post) => ({
    slug: post.slug,
    format: post.format,
    title: post.title,
    description: post.description,
    date: post.date,
    draft: post.draft,
    featured: post.featured,
    readingTimeMinutes: post.readingTimeMinutes,
  }));

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 sm:px-8 sm:py-28">
      <header className="mb-14 sm:mb-16">
        <Reveal immediate blur y={18}>
          <h1 className="text-4xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
            文章
          </h1>
        </Reveal>
        <Reveal immediate delay={0.08} y={14}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            软件工程、AI 与技术笔记，以{" "}
            <a
              href={siteConfig.licenseUrl}
              target="_blank"
              rel="noopener noreferrer license"
              className="text-foreground transition-opacity hover:opacity-70"
            >
              {siteConfig.licenseName}
            </a>{" "}
            发布。
          </p>
        </Reveal>
      </header>

      <PostsExplorer posts={posts} />
    </div>
  );
}
