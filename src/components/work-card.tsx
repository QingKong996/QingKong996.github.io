"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "motion/react";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import type { WorkMeta } from "@/lib/content";
import { EASE_APPLE } from "./motion";

export function WorkCard({ work, index = 0 }: { work: WorkMeta; index?: number }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("works");

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{
        duration: 0.6,
        delay: Math.min(index * 0.06, 0.24),
        ease: EASE_APPLE,
      }}
      className="py-8 sm:py-10"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-2xl">
          <Link
            href={getLocalizedPath(locale, `/works/${work.slug}`)}
            className="transition-opacity hover:opacity-70"
          >
            {work.title}
          </Link>
        </h3>
        <span className="shrink-0 text-sm tabular-nums text-subtle">
          {work.year}
        </span>
      </div>

      <p className="mt-2.5 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">
        {work.summary}
      </p>

      {work.repoUrl || work.demoUrl ? (
        <div className="mt-4 flex items-center gap-5 text-[13px] text-subtle">
          {work.demoUrl ? (
            <a
              href={work.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {t("visit")}
            </a>
          ) : null}
          {work.repoUrl ? (
            <a
              href={work.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              {t("source")}
            </a>
          ) : null}
        </div>
      ) : null}
    </motion.article>
  );
}
