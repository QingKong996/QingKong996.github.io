"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import {
  getLocalizedPath,
  LOCALE_META,
  stripLocalePrefix,
  type Locale,
} from "@/i18n/config";
import type { SearchDocument } from "@/lib/content";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";
import { SearchModal } from "./search-modal";
import { EASE_APPLE } from "./motion";

export function SiteHeader({ searchDocuments }: { searchDocuments: SearchDocument[] }) {
  const pathname = usePathname();
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const basePath = stripLocalePrefix(pathname || "/");
  const isHome = basePath === "/";
  const homeHref = getLocalizedPath(locale, "/");

  const navItems = [
    { baseHref: "/works", href: getLocalizedPath(locale, "/works"), label: t("works") },
    { baseHref: "/posts", href: getLocalizedPath(locale, "/posts"), label: t("posts") },
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (baseHref: string) =>
    basePath === baseHref || basePath.startsWith(`${baseHref}/`);

  const showChrome = !isHome || scrolled;

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-14 border-b transition-colors duration-300 ${
          showChrome
            ? "border-border/60 bg-background/75 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
          <Link
            href={homeHref}
            className="inline-flex items-center gap-2.5 text-[15px] font-medium tracking-tight text-foreground transition-opacity hover:opacity-70"
          >
            {/* Brand mark adapted from qingkong-mark-49-graphite.svg */}
            <svg
              width="20"
              height="20"
              viewBox="55 55 250 250"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                fillRule="evenodd"
                d="M123 55H231A70 70 0 0 1 299 123V231A70 70 0 0 1 231 299H123A70 70 0 0 1 55 231V123A70 70 0 0 1 123 55ZM239 177A62 62 0 1 1 115 177A62 62 0 1 1 239 177Z"
                className="fill-foreground"
              />
              <rect
                x="228"
                y="228"
                width="77"
                height="77"
                rx="6"
                className="fill-emerald-600 dark:fill-emerald-400"
              />
            </svg>
            <span>{LOCALE_META[locale].brandName}</span>
          </Link>

          <div className="flex items-center gap-0.5 sm:gap-2">
            <nav aria-label={t("ariaLabel")} className="mr-1.5 flex h-14 items-center gap-3.5 sm:mr-2 sm:gap-5">
              {navItems.map((item) => {
                const active = isActive(item.baseHref);
                return (
                  <Link
                    key={item.baseHref}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative inline-flex h-full items-center text-[14px] transition-colors ${
                      active
                        ? "font-medium text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="header-nav-underline"
                        transition={{ duration: 0.34, ease: EASE_APPLE }}
                        className="absolute inset-x-0 bottom-0 h-[1.5px] bg-foreground"
                      />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t("searchLabel")}
              title={t("searchTitle")}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground sm:h-8 sm:w-8"
            >
              <Search className="h-4 w-4" />
            </button>

            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        documents={searchDocuments}
      />
    </>
  );
}
