"use client";

import Link from "next/link";
import { useLocale } from "next-intl";
import { motion } from "motion/react";
import { getLocalizedPath, type Locale } from "@/i18n/config";
import type { PostMeta } from "@/lib/content";
import { EASE_APPLE } from "./motion";

export function PostListItem({ post, index = 0 }: { post: PostMeta; index?: number }) {
  const locale = useLocale() as Locale;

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
    >
      <Link
        href={getLocalizedPath(locale, `/posts/${post.slug}`)}
        className="group block py-8 transition-opacity hover:opacity-80 sm:py-10"
      >
        <div className="flex flex-col-reverse gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <h3 className="font-serif text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-[22px]">
            {post.title}
          </h3>
          <time
            dateTime={post.date}
            className="shrink-0 font-mono text-xs tabular-nums text-subtle sm:font-sans sm:text-sm"
          >
            {post.date}
          </time>
        </div>

        <p className="mt-2.5 line-clamp-2 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">
          {post.description}
        </p>
      </Link>
    </motion.article>
  );
}
