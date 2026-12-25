"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import type { WorkMeta } from "@/lib/content";
import { WorkCard } from "./work-card";
import { EASE_APPLE } from "./motion";

interface WorksExplorerProps {
  works: WorkMeta[];
  categories: string[];
}

export function WorksExplorer({ works, categories }: WorksExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("全部");

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return works.filter((work) => {
      const matchesCat =
        selectedCategory === "全部" || work.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        work.title.toLowerCase().includes(q) ||
        work.summary.toLowerCase().includes(q) ||
        work.category.toLowerCase().includes(q) ||
        work.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [works, query, selectedCategory]);

  return (
    <div>
      <div className="space-y-4 border-b border-border pb-5">
        <div className="flex items-center gap-3 border-b border-border/70 pb-3 transition-colors focus-within:border-foreground">
          <Search className="h-4 w-4 shrink-0 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索作品或技术栈..."
            aria-label="检索作品"
            className="w-full bg-transparent text-base text-foreground placeholder:text-subtle focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="清空作品搜索"
              className="rounded p-1 text-subtle transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {categories.length > 1 ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px]">
            {["全部", ...categories].map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative cursor-pointer pb-1 transition-colors ${
                    active
                      ? "font-medium text-foreground"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {category}
                  {active ? (
                    <motion.span
                      layoutId="works-category-underline"
                      transition={{ duration: 0.34, ease: EASE_APPLE }}
                      className="absolute inset-x-0 bottom-0 h-[1.5px] bg-foreground"
                    />
                  ) : null}
                </button>
              );
            })}
            {query || selectedCategory !== "全部" ? (
              <span className="ml-auto font-mono text-sm tabular-nums text-subtle">
                {filteredWorks.length} / {works.length}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {filteredWorks.length === 0 ? (
        <div className="py-20 text-center text-base text-muted">
          没有符合条件的作品。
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
