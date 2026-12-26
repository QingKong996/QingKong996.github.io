"use client";

import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import type { WorkMeta } from "@/lib/content";
import { WorkCard } from "./work-card";

interface WorksExplorerProps {
  works: WorkMeta[];
}

export function WorksExplorer({ works }: WorksExplorerProps) {
  const [query, setQuery] = useState("");

  const filteredWorks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return works;
    return works.filter(
      (work) =>
        work.title.toLowerCase().includes(q) ||
        work.summary.toLowerCase().includes(q) ||
        work.category.toLowerCase().includes(q) ||
        work.techStack.some((t) => t.toLowerCase().includes(q))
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
        {query ? (
          <span className="shrink-0 font-mono text-sm tabular-nums text-subtle">
            {filteredWorks.length} / {works.length}
          </span>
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
