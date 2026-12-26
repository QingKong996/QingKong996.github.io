"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import type { WorkMeta } from "@/lib/content";
import { WorkCard } from "./work-card";

interface WorksExplorerProps {
  works: WorkMeta[];
}

export function WorksExplorer({ works }: WorksExplorerProps) {
  const t = useTranslations("works");
  const [query, setQuery] = useState("");

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return works;
    return works.filter(
      (work) =>
        work.title.toLowerCase().includes(q) ||
        work.summary.toLowerCase().includes(q) ||
        work.category.toLowerCase().includes(q) ||
        work.techStack.some((tech) => tech.toLowerCase().includes(q)),
    );
  }, [works, query]);

  return (
    <div>
      <div className="flex items-center gap-3 border-b border-border pb-3.5 transition-colors focus-within:border-foreground">
        <Search className="h-4 w-4 shrink-0 text-subtle" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchAriaLabel")}
          className="w-full bg-transparent text-base text-foreground placeholder:text-subtle focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={t("clearSearch")}
            className="rounded p-1 text-subtle transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
        {query ? (
          <span className="shrink-0 font-mono text-sm tabular-nums text-subtle">
            {filteredWorks.length} / {works.length}
          </span>
        ) : null}
      </div>

      {filteredWorks.length === 0 ? (
        <div className="py-20 text-center text-base text-muted">
          {t("empty")}
        </div>
      ) : (
        <div className="mt-2 divide-y divide-border">
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work, index) => (
              <WorkCard key={work.slug} work={work} index={index} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
