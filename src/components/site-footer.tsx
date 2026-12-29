"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { LOCALE_META, type Locale } from "@/i18n/config";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const locale = useLocale() as Locale;
  const t = useTranslations("footer");
  const meta = LOCALE_META[locale];
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const handleCopy = async (title: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTitle(title);
      setTimeout(() => {
        setCopiedTitle((prev) => (prev === title ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-6 pt-14 pb-[max(3.5rem,env(safe-area-inset-bottom))] text-[13px] text-subtle sm:flex-row sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className="text-muted">{meta.brandName}</span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span>{meta.location}</span>
        </div>

        <nav
          aria-label={t("navAriaLabel")}
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-muted sm:gap-x-6 sm:gap-y-2"
        >
          {siteConfig.linktree.map((item) => {
            const label = item.title === "QQ 邮箱" ? t("qqMail") : item.title;

            if (item.copyText) {
              const isCopied = copiedTitle === item.title;
              return (
                <button
                  key={item.title}
                  type="button"
                  title={item.subtitle}
                  onClick={() => handleCopy(item.title, item.copyText!)}
                  className="cursor-pointer transition-colors hover:text-foreground"
                >
                  {isCopied ? `${label} · ${t("copiedSuffix")}` : label}
                </button>
              );
            }

            const href = item.icon === "rss" ? meta.rssPath : (item.href ?? "#");
            const subtitle = item.icon === "rss" ? meta.rssPath : item.subtitle;
            const isInternal = href.startsWith("/");

            if (isInternal) {
              return (
                <Link
                  key={item.title}
                  href={href}
                  title={subtitle}
                  className="transition-colors hover:text-foreground"
                >
                  {label}
                </Link>
              );
            }

            return (
              <a
                key={item.title}
                href={href}
                title={subtitle}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="transition-colors hover:text-foreground"
              >
                {label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
