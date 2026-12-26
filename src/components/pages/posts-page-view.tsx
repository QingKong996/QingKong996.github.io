import { LOCALE_META, type Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import { getAllPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { Reveal } from "@/components/motion";
import { PostsExplorer } from "@/components/posts-explorer";

export function PostsPageView({ locale }: { locale: Locale }) {
  const t = getTranslator(locale, "posts");
  const meta = LOCALE_META[locale];
  const posts = getAllPosts(locale).map((post) => ({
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
          <h1 className="font-serif text-4xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl">
            {t("title")}
          </h1>
        </Reveal>
        <Reveal immediate delay={0.08} y={14}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {t("introPrefix")}{" "}
            <a
              href={meta.licenseUrl}
              target="_blank"
              rel="noopener noreferrer license"
              className="text-foreground transition-opacity hover:opacity-70"
            >
              {siteConfig.licenseName}
            </a>
            {locale === "zh" ? ` ${t("introSuffix")}` : t("introSuffix")}
          </p>
        </Reveal>
      </header>

      <PostsExplorer posts={posts} />
    </div>
  );
}
