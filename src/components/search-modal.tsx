"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { Search, FileText, Layers, X, CornerDownLeft } from "lucide-react";
import { stripLocalePrefix, type Locale } from "@/i18n/config";
import type { SearchDocument } from "@/lib/content";
import { EASE_APPLE } from "./motion";

type SearchScope = "all" | "post" | "work";

interface SearchResultItem {
  id: string;
  type: "post" | "work";
  title: string;
  description: string;
  url: string;
  tags: string[];
  dateOrYear: string;
}

interface PagefindSearchHit {
  id: string;
  data: () => Promise<{
    url: string;
    excerpt?: string;
    meta?: { title?: string; type?: string };
  }>;
}

interface PagefindModule {
  init?: () => Promise<void>;
  search: (query: string) => Promise<{ results: PagefindSearchHit[] }>;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  documents: SearchDocument[];
}

function searchLocalDocuments(
  documents: SearchDocument[],
  query: string,
  scope: SearchScope,
): SearchResultItem[] {
  const scoped =
    scope === "all" ? documents : documents.filter((doc) => doc.type === scope);

  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return scoped.slice(0, 8);
  }

  const terms = normalized.split(/\s+/).filter(Boolean);

  return scoped
    .map((doc) => {
      const title = doc.title.toLowerCase();
      const desc = doc.description.toLowerCase();
      const tags = doc.tags.join(" ").toLowerCase();
      const category = (doc.category ?? "").toLowerCase();
      const excerpt = doc.excerpt.toLowerCase();

      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 10;
        if (tags.includes(term)) score += 6;
        if (category.includes(term)) score += 5;
        if (desc.includes(term)) score += 4;
        if (excerpt.includes(term)) score += 2;
      }

      return { doc, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(({ doc }) => doc);
}

function matchesLocaleUrl(cleanUrl: string, locale: Locale): boolean {
  const isEnUrl = cleanUrl === "/en" || cleanUrl.startsWith("/en/");
  return locale === "en" ? isEnUrl : !isEnUrl;
}

export function SearchModal({ open, onClose, documents }: SearchModalProps) {
  const router = useRouter();
  const locale = useLocale() as Locale;
  const t = useTranslations("search");
  const inputRef = useRef<HTMLInputElement>(null);
  const pagefindRef = useRef<PagefindModule | null | "unavailable">(null);

  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<SearchScope>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [pagefindResults, setPagefindResults] = useState<SearchResultItem[] | null>(null);
  const keyboardStateRef = useRef({ results: [] as SearchResultItem[], activeIndex: 0 });

  const localResults = useMemo(
    () => searchLocalDocuments(documents, query, scope),
    [documents, query, scope],
  );

  const results = useMemo(() => {
    if (query.trim() && pagefindResults && pagefindResults.length > 0) {
      return scope === "all"
        ? pagefindResults
        : pagefindResults.filter((item) => item.type === scope);
    }
    return localResults;
  }, [localResults, pagefindResults, query, scope]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open || !query.trim()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPagefindResults(null);
      return;
    }

    let cancelled = false;

    const runPagefind = async () => {
      if (pagefindRef.current === "unavailable") return;

      try {
        if (!pagefindRef.current) {
          const dynamicImport = new Function("p", "return import(p)") as (
            p: string,
          ) => Promise<PagefindModule>;
          const mod = await dynamicImport("/pagefind/pagefind.js");
          await mod.init?.();
          pagefindRef.current = mod;
        }

        const res = await pagefindRef.current.search(query);
        const topHits = await Promise.all(res.results.slice(0, 12).map((r) => r.data()));
        if (cancelled) return;

        const mapped: SearchResultItem[] = topHits
          .map((hit, idx) => {
            const cleanUrl =
              hit.url.replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/$/, "") || "/";
            if (!matchesLocaleUrl(cleanUrl, locale)) {
              return null;
            }
            const matchedDoc = documents.find((d) => d.url === cleanUrl);
            const basePath = stripLocalePrefix(cleanUrl);
            const inferredType: "post" | "work" =
              matchedDoc?.type ?? (basePath.startsWith("/works") ? "work" : "post");

            return {
              id: `pf-${idx}-${cleanUrl}`,
              type: inferredType,
              title: matchedDoc?.title ?? hit.meta?.title ?? cleanUrl,
              description:
                matchedDoc?.description ??
                (hit.excerpt ? hit.excerpt.replace(/<[^>]+>/g, "") : ""),
              url: cleanUrl,
              tags: matchedDoc?.tags ?? [],
              dateOrYear: matchedDoc?.dateOrYear ?? "",
            };
          })
          .filter((item): item is SearchResultItem => item !== null)
          .slice(0, 10);

        setPagefindResults(mapped);
      } catch {
        pagefindRef.current = "unavailable";
      }
    };

    runPagefind();
    return () => {
      cancelled = true;
    };
  }, [open, query, documents, locale]);

  const navigateTo = (url: string) => {
    onClose();
    setQuery("");
    router.push(url);
  };

  useEffect(() => {
    keyboardStateRef.current = { results, activeIndex };
  }, [results, activeIndex]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const keyboardState = keyboardStateRef.current;
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) =>
          keyboardState.results.length
            ? (prev + 1) % keyboardState.results.length
            : 0,
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          keyboardState.results.length
            ? (prev - 1 + keyboardState.results.length) %
              keyboardState.results.length
            : 0,
        );
      } else if (event.key === "Enter" && keyboardState.results[keyboardState.activeIndex]) {
        event.preventDefault();
        const url = keyboardState.results[keyboardState.activeIndex].url;
        onClose();
        setQuery("");
        router.push(url);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, router]);

  const safeActiveIndex = activeIndex < results.length ? activeIndex : 0;

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-4 sm:px-4 sm:pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label={t("dialogLabel")}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_APPLE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_APPLE }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-subtle" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={t("placeholder")}
                className="w-full bg-transparent text-base text-foreground placeholder:text-subtle focus:outline-none sm:text-[15px]"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={t("clear")}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-subtle transition-colors hover:text-foreground sm:h-auto sm:w-auto sm:p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={onClose}
                aria-label={t("hintClose")}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded text-subtle transition-colors hover:text-foreground sm:h-auto sm:w-auto"
              >
                <span className="hidden font-mono text-xs sm:inline">ESC</span>
                <X className="h-4 w-4 sm:hidden" />
              </button>
            </div>

            <div className="flex items-center gap-5 border-b border-border/70 px-4 py-2.5">
              {(
                [
                  { id: "all", label: t("scopeAll") },
                  { id: "post", label: t("scopePost") },
                  { id: "work", label: t("scopeWork") },
                ] as const
              ).map((tab) => {
                const active = scope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setScope(tab.id);
                      setActiveIndex(0);
                    }}
                    className={`relative py-0.5 text-sm transition-colors ${
                      active
                        ? "font-medium text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                    {active ? (
                      <motion.span
                        layoutId="search-scope-indicator"
                        transition={{ duration: 0.3, ease: EASE_APPLE }}
                        className="absolute inset-x-0 -bottom-[10px] h-[1.5px] bg-foreground"
                      />
                    ) : null}
                  </button>
                );
              })}
              <span className="ml-auto font-mono text-xs tabular-nums text-subtle">
                {t("resultCount", { count: results.length })}
              </span>
            </div>

            <div className="max-h-[60dvh] overflow-y-auto p-1.5 sm:max-h-[55vh]">
              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-muted">
                  {t("empty", { query })}
                </div>
              ) : (
                <ul>
                  {results.map((item, index) => {
                    const active = index === safeActiveIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(index)}
                          onClick={() => navigateTo(item.url)}
                          className={`flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors ${
                            active ? "bg-surface" : ""
                          }`}
                        >
                          <span className="mt-0.5 shrink-0 text-subtle">
                            {item.type === "post" ? (
                              <FileText className="h-4 w-4" />
                            ) : (
                              <Layers className="h-4 w-4" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-2">
                              <span className="line-clamp-2 text-[15px] font-medium leading-snug text-foreground sm:truncate">
                                {item.title}
                              </span>
                              <div className="flex shrink-0 items-center gap-2 text-xs text-subtle sm:ml-auto">
                                <span>
                                  {item.type === "post" ? t("typePost") : t("typeWork")}
                                </span>
                                {item.dateOrYear ? (
                                  <>
                                    <span aria-hidden="true" className="sm:hidden">
                                      ·
                                    </span>
                                    <span className="font-mono tabular-nums">
                                      {item.dateOrYear}
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </div>
                            <p className="mt-1 line-clamp-1 text-sm text-muted sm:mt-0.5">
                              {item.description}
                            </p>
                          </div>
                          {active ? (
                            <CornerDownLeft className="mt-1 hidden h-3.5 w-3.5 shrink-0 text-muted sm:block" />
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="hidden items-center justify-between border-t border-border/70 px-4 py-2.5 font-mono text-xs text-subtle sm:flex">
              <span>{t("hintNavigate")}</span>
              <span>{t("hintClose")}</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
