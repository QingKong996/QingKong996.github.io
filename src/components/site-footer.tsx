"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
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
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-5 px-6 py-16 text-[13px] text-subtle sm:flex-row sm:px-8 sm:py-24">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span className="text-muted">{siteConfig.displayName}</span>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <span>{siteConfig.location}</span>
        </div>

        <nav
          aria-label="联系与订阅"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-muted"
        >
          {siteConfig.linktree.map((item) => {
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
                  {isCopied ? `${item.title} · 已复制` : item.title}
                </button>
              );
            }

            const href = item.href ?? "#";
            const isInternal = href.startsWith("/");

            if (isInternal) {
              return (
                <Link
                  key={item.title}
                  href={href}
                  title={item.subtitle}
                  className="transition-colors hover:text-foreground"
                >
                  {item.title}
                </Link>
              );
            }

            return (
              <a
                key={item.title}
                href={href}
                title={item.subtitle}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className="transition-colors hover:text-foreground"
              >
                {item.title}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
