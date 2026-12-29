import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getLocalizedPath, LOCALE_META, type Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import { getAllPosts, getPostBySlug } from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";
import { buildPostSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/motion";
import {
  MobileToc,
  SidebarToc,
  TocProvider,
} from "@/components/table-of-contents";

export async function PostDetailView({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const post = getPostBySlug(slug, locale);

  if (!post) {
    notFound();
  }

  const t = getTranslator(locale, "posts");
  const meta = LOCALE_META[locale];
  const postSchema = buildPostSchema(post, locale);
  const allPosts = getAllPosts(locale);
  const currentIndex = allPosts.findIndex((item) => item.slug === post.slug);
  const prevPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < allPosts.length - 1
      ? allPosts[currentIndex + 1]
      : null;

  const { content: renderedContent, headings } = await renderMdxContent(
    post.content,
    post.format,
  );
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
                aria-label={t("tocAriaLabel")}
                className="pointer-events-none absolute top-0 bottom-0 right-full mr-12 hidden w-44 xl:block"
              >
                <div className="pointer-events-auto sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
                  <SidebarToc headings={headings} />
                </div>
              </aside>
            ) : null}

            <Reveal immediate y={10} duration={0.5}>
              <Link
                href={getLocalizedPath(locale, "/posts")}
                className="group inline-flex items-center gap-2 text-[15px] text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-1" />
                <span>{t("backLabel")}</span>
              </Link>
            </Reveal>

            <article
              data-pagefind-body
              data-pagefind-filter={`type:${t("title")}`}
              className="mt-10"
            >
              <header className="pb-10">
                <Reveal immediate y={14} delay={0.04} duration={0.6}>
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-sm text-subtle">
                    <time dateTime={post.date} className="tabular-nums">
                      {post.date}
                    </time>
                    <span>·</span>
                    <span>{t("readingTime", { minutes: post.readingTimeMinutes })}</span>
                  </div>
                </Reveal>

                <Reveal immediate blur y={20} delay={0.08} duration={0.75}>
                  <h1
                    data-pagefind-meta="title"
                    className="mt-4 text-balance font-serif text-3xl font-semibold tracking-[-0.02em] text-foreground sm:text-4xl md:text-[42px] md:leading-[1.22]"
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
                <div className="xl:hidden">
                  <MobileToc headings={headings} />
                </div>
              ) : null}

              <Reveal immediate y={16} delay={0.2} duration={0.7}>
                <div className="mt-10 sm:mt-12">{renderedContent}</div>
              </Reveal>

              <footer
                data-pagefind-ignore
                className="mt-16 border-t border-border pt-6 text-sm leading-relaxed text-subtle"
              >
                {t("licensePrefix")}{" "}
                <a
                  href={meta.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer license"
                  className="text-muted underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground"
                >
                  {siteConfig.licenseName}
                </a>{" "}
                {t("licenseSuffix")}
              </footer>
            </article>

            {prevPost || nextPost ? (
              <nav
                aria-label={t("adjacentNav")}
                className="mt-14 grid grid-cols-1 gap-8 border-t border-border pt-8 sm:grid-cols-2"
              >
                {prevPost ? (
                  <Link
                    href={getLocalizedPath(locale, `/posts/${prevPost.slug}`)}
                    className="group flex flex-col items-start"
                  >
                    <span className="text-sm text-subtle">{t("prev")}</span>
                    <span className="mt-1.5 line-clamp-2 text-base font-medium text-foreground decoration-border underline-offset-4 group-hover:underline sm:line-clamp-1">
                      {prevPost.title}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}
                {nextPost ? (
                  <Link
                    href={getLocalizedPath(locale, `/posts/${nextPost.slug}`)}
                    className="group flex flex-col items-start text-left sm:items-end sm:text-right"
                  >
                    <span className="text-sm text-subtle">{t("next")}</span>
                    <span className="mt-1.5 line-clamp-2 text-base font-medium text-foreground decoration-border underline-offset-4 group-hover:underline sm:line-clamp-1">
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
