import type { Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import { getAllWorks } from "@/lib/content";
import { Reveal } from "@/components/motion";
import { WorksExplorer } from "@/components/works-explorer";

export function WorksPageView({ locale }: { locale: Locale }) {
  const t = getTranslator(locale, "works");
  const works = getAllWorks(locale).map((work) => ({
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
            {t("metaDescription")}
          </p>
        </Reveal>
      </header>

      <WorksExplorer works={works} />
    </div>
  );
}
