"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { TocHeading } from "@/lib/mdx";
import { EASE_APPLE } from "./motion";

interface TocContextValue {
  activeId: string;
  jumpTo: (id: string) => void;
}

const TocContext = createContext<TocContextValue | null>(null);

function useTocState(headings: TocHeading[]) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const trackedHeadings = headings
      .map((heading) => ({
        heading,
        element: document.getElementById(heading.id),
      }))
      .filter(
        (entry): entry is { heading: TocHeading; element: HTMLElement } =>
          entry.element !== null,
      );
    let animationFrame = 0;
    let updateQueued = false;

    const updateActiveHeading = () => {
      updateQueued = false;
      const scrollTop = window.scrollY;
      const offset = 128;
      const scrollHeight = document.documentElement.scrollHeight;

      if (window.innerHeight + scrollTop >= scrollHeight - 24) {
        const lastHeadingId = headings[headings.length - 1].id;
        setActiveId((prev) => (prev === lastHeadingId ? prev : lastHeadingId));
        return;
      }

      let current = headings[0].id;
      for (const { heading, element } of trackedHeadings) {
        if (element.getBoundingClientRect().top <= offset) {
          current = heading.id;
        } else {
          break;
        }
      }
      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (updateQueued) return;
      updateQueued = true;
      animationFrame = requestAnimationFrame(updateActiveHeading);
    };

    updateActiveHeading();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [headings]);

  const jumpTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${encodeURIComponent(id)}`);
  }, []);

  return useMemo(() => ({ activeId, jumpTo }), [activeId, jumpTo]);
}

function useTocContext() {
  const context = useContext(TocContext);
  if (!context) {
    throw new Error("TOC components must be rendered within TocProvider");
  }
  return context;
}

export function TocProvider({
  headings,
  children,
}: {
  headings: TocHeading[];
  children: ReactNode;
}) {
  const value = useTocState(headings);
  return <TocContext.Provider value={value}>{children}</TocContext.Provider>;
}

export function SidebarToc({ headings }: { headings: TocHeading[] }) {
  const t = useTranslations("posts");
  const { activeId, jumpTo } = useTocContext();

  if (headings.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.16, ease: EASE_APPLE }}
    >
      <p className="mb-3 text-[13px] font-medium text-subtle">{t("tocTitle")}</p>

      <nav aria-label={t("tocAriaLabel")} className="relative border-l border-border">
        <ul className="space-y-1">
          {headings.map((heading) => {
            const isActive = heading.id === activeId;
            const indent =
              heading.level === 2
                ? "pl-3"
                : heading.level === 3
                  ? "pl-5"
                  : "pl-7";

            return (
              <li key={heading.id} className="relative">
                {isActive ? (
                  <motion.span
                    layoutId="toc-active-bar"
                    transition={{ duration: 0.3, ease: EASE_APPLE }}
                    className="absolute -left-px top-1 bottom-1 w-[1.5px] bg-foreground"
                  />
                ) : null}
                <a
                  href={`#${heading.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    jumpTo(heading.id);
                  }}
                  className={`block py-1 text-[13px] leading-snug transition-colors ${indent} ${
                    isActive
                      ? "font-medium text-foreground"
                      : "text-subtle hover:text-foreground"
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </motion.div>
  );
}

export function MobileToc({ headings }: { headings: TocHeading[] }) {
  const t = useTranslations("posts");
  const { activeId, jumpTo } = useTocContext();
  const [open, setOpen] = useState(false);

  if (headings.length === 0) return null;

  const activeHeading = headings.find((h) => h.id === activeId) ?? headings[0];

  return (
    <div data-pagefind-ignore className="border-b border-border py-3.5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 text-left text-sm"
      >
        <span className="shrink-0 text-subtle">{t("tocTitle")}</span>
        <span className="truncate text-muted">{activeHeading?.text}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-subtle transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_APPLE }}
            aria-label={t("tocAriaLabel")}
            className="overflow-hidden"
          >
            <ul className="mt-3 space-y-1.5 border-l border-border pl-3.5">
              {headings.map((heading) => {
                const isActive = heading.id === activeId;
                const indent =
                  heading.level === 2
                    ? "pl-0.5"
                    : heading.level === 3
                      ? "pl-3.5"
                      : "pl-6";
                return (
                  <li key={heading.id}>
                    <a
                      href={`#${heading.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        jumpTo(heading.id);
                      }}
                      className={`block py-1 text-sm leading-relaxed transition-colors ${indent} ${
                        isActive
                          ? "font-medium text-foreground"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      {heading.text}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
