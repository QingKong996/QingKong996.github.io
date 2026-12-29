"use client";

import { useState, useRef, type ComponentPropsWithoutRef } from "react";
import { useTranslations } from "next-intl";
import { Check, Copy } from "lucide-react";

export function CodeBlock({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const t = useTranslations("code");
  const preRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = preRef.current?.innerText ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="group relative my-8 overflow-hidden rounded-lg border border-border bg-surface/75">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={t("copyAriaLabel")}
        className="absolute right-3 top-3 z-10 inline-flex cursor-pointer items-center gap-1.5 rounded border border-border bg-background/90 px-2.5 py-1 text-xs text-muted opacity-85 transition hover:text-foreground focus:opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" />
            <span>{t("copied")}</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            <span>{t("copy")}</span>
          </>
        )}
      </button>
      <pre
        ref={preRef}
        className={`overflow-x-auto p-5 font-mono text-sm leading-relaxed ${className ?? ""}`}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
