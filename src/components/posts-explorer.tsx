"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import type { PostMeta } from "@/lib/content";
import { PostListItem } from "./post-list-item";

interface PostsExplorerProps {
  posts: PostMeta[];
}

export function PostsExplorer({ posts }: PostsExplorerProps) {
  const t = useTranslations("posts");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.description.toLowerCase().includes(q),
    );
  }, [posts, query]);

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
            {filteredPosts.length} / {posts.length}
          </span>
        ) : null}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="py-20 text-center text-base text-muted">
          {t("empty")}
        </div>
      ) : (
        <div className="mt-2 divide-y divide-border">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <PostListItem key={post.slug} post={post} index={index} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
