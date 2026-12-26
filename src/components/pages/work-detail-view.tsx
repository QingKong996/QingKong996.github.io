import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import { getWorkBySlug } from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";
import { buildWorkSchema } from "@/lib/schema";
import { JsonLd } from "@/components/json-ld";
import { Reveal, RevealLine } from "@/components/motion";

export async function WorkDetailView({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const work = getWorkBySlug(slug, locale);

  if (!work) {
    notFound();
  }

  const t = getTranslator(locale, "works");
  const workSchema = buildWorkSchema(work, locale);
  const { content: renderedContent } = await renderMdxContent(
    work.content,
    work.format,
  );

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:px-8 sm:py-24">
      <JsonLd data={workSchema} />
      {/* eslint-disable-next-line @next/next/no-css-tags */}
      <link rel="stylesheet" href="/katex/katex.min.css" precedence="default" />

      <Reveal immediate y={10} duration={0.5}>
        <Link
          href={getLocalizedPath(locale, "/works")}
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
              <span>{work.status}</span>
              <span>·</span>
              <span>{work.category}</span>
              <span>·</span>
              <span className="tabular-nums">{work.year}</span>
            </div>
          </Reveal>

          <Reveal immediate blur y={20} delay={0.08} duration={0.75}>
            <h1
              data-pagefind-meta="title"
              className="mt-4 text-balance font-serif text-4xl font-semibold tracking-[-0.025em] text-foreground sm:text-5xl"
            >
              {work.title}
            </h1>
          </Reveal>

          <Reveal immediate y={16} delay={0.14} duration={0.7}>
            <p className="mt-5 text-lg leading-[1.75] text-muted">
              {work.summary}
            </p>
          </Reveal>

          {work.techStack.length > 0 ? (
            <Reveal immediate y={12} delay={0.18} duration={0.65}>
              <p className="mt-5 font-mono text-sm text-subtle">
                {work.techStack.join(" · ")}
              </p>
            </Reveal>
          ) : null}

          {work.demoUrl || work.repoUrl ? (
            <Reveal immediate y={12} delay={0.22} duration={0.65}>
              <div className="mt-7 flex flex-wrap items-center gap-6 text-base">
                {work.demoUrl ? (
                  <a
                    href={work.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {t("visitLive")}
                  </a>
                ) : null}
                {work.repoUrl ? (
                  <a
                    href={work.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {t("viewSource")}
                  </a>
                ) : null}
              </div>
            </Reveal>
          ) : null}
        </header>

        <RevealLine immediate delay={0.22} />

        <Reveal immediate y={16} delay={0.24} duration={0.7}>
          <div className="mt-12">{renderedContent}</div>
        </Reveal>
      </article>
    </div>
  );
}
