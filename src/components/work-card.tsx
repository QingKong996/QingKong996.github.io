"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { WorkMeta } from "@/lib/content";
import { EASE_APPLE } from "./motion";

export function WorkCard({ work, index = 0 }: { work: WorkMeta; index?: number }) {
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
        <h3 className="text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">
          <Link
            href={`/works/${work.slug}`}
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

      <div className="mt-4 flex items-center justify-between gap-4 text-[13px] text-subtle">
        <span className="min-w-0 flex-1 truncate">{work.category}</span>

        {work.repoUrl || work.demoUrl ? (
          <div className="flex shrink-0 items-center gap-5">
            {work.demoUrl ? (
              <a
                href={work.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                访问
              </a>
            ) : null}
            {work.repoUrl ? (
              <a
                href={work.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                源码
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
