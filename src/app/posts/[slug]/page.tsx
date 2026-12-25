import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";
import { createSocialImage } from "@/lib/og-image";
import { buildPostSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/motion";
import {
  MobileToc,
  SidebarToc,
  TocProvider,
} from "@/components/table-of-contents";

interface PostDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "文章未找到" };
  }
  const url = `/posts/${post.slug}/`;
  const image = createSocialImage(`${url}og.png`, `${post.title} — ${siteConfig.displayName}`);

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      siteName: siteConfig.displayName,
      title: post.title,
      description: post.description,
      locale: "zh_CN",
      publishedTime: `${post.date}T00:00:00.000Z`,
      authors: [siteConfig.name],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.xHandle,
      creator: siteConfig.xHandle,
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const postSchema = buildPostSchema(post);
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;

  const { content: renderedContent, headings } = await renderMdxContent(post.content, post.format);
  const hasToc = headings.length > 0;

  return (
    <>
      <JsonLd data={postSchema} />
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/katex/katex.min.css" precedence="default" />
      <TocProvider headings={headings}>
        <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
          <div className="relative">
            {hasToc ? (
              <aside
                data-pagefind-ignore
                aria-label="文章目录"
                className="pointer-events-none absolute top-0 bottom-0 right-full mr-12 hidden w-44 xl:block"
              >
                <div className="pointer-events-auto sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
                  <SidebarToc headings={headings} />
                </div>
              </aside>
            ) : null}

            <Reveal immediate y={10} duration={0.5}>
              <Link
                href="/posts"
                className="group inline-flex items-center gap-2 text-[15px] text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1" />
                <span>文章</span>
              </Link>
            </Reveal>

            <article
              data-pagefind-body
              data-pagefind-filter="type:文章"
              className="mt-10"
            >
              <header className="pb-10">
                <Reveal immediate y={14} delay={0.04} duration={0.6}>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-sm text-subtle">
                    <time dateTime={post.date} className="tabular-nums">
                      {post.date}
                    </time>
                    <span>·</span>
                    <span>约 {post.readingTimeMinutes} 分钟</span>
                  </div>
                </Reveal>

                <Reveal immediate blur y={20} delay={0.08} duration={0.75}>
                  <h1
                    data-pagefind-meta="title"
                    className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl md:text-[42px] md:leading-[1.2]"
                  >
                    {post.title}
                  </h1>
                </Reveal>

                <Reveal immediate y={16} delay={0.14} duration={0.7}>
                  <p className="mt-5 text-lg leading-[1.75] text-muted">
                    {post.description}
                  </p>
                </Reveal>
              </header>

              <RevealLine immediate delay={0.18} />

              {hasToc ? (
                <div className="mt-8 xl:hidden">
                  <MobileToc headings={headings} />
                </div>
              ) : null}

              <Reveal immediate y={16} delay={0.2} duration={0.7}>
                <div className="mt-12">{renderedContent}</div>
              </Reveal>

              <footer
                data-pagefind-ignore
                className="mt-16 border-t border-border pt-6 text-sm leading-relaxed text-subtle"
              >
                本文采用{" "}
                <a
                  href={siteConfig.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer license"
                  className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  {siteConfig.licenseName}
                </a>{" "}
                许可协议发布（署名-非商业性使用 4.0 国际），转载请注明出处。
              </footer>
            </article>

            {prevPost || nextPost ? (
              <nav
                aria-label="上下篇文章"
                className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-2"
              >
                {prevPost ? (
                  <Link
                    href={`/posts/${prevPost.slug}`}
                    className="group flex flex-col items-start"
                  >
                    <span className="text-sm text-subtle">上一篇</span>
                    <span className="mt-1.5 line-clamp-1 text-base font-medium text-foreground decoration-border underline-offset-4 group-hover:underline">
                      {prevPost.title}
                    </span>
                  </Link>
                ) : (
                  <div />
                )}
                {nextPost ? (
                  <Link
                    href={`/posts/${nextPost.slug}`}
                    className="group flex flex-col items-end text-right"
                  >
                    <span className="text-sm text-subtle">下一篇</span>
                    <span className="mt-1.5 line-clamp-1 text-base font-medium text-foreground decoration-border underline-offset-4 group-hover:underline">
                      {nextPost.title}
                    </span>
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>
        </div>
      </TocProvider>
    </>
  );
}
