import type { ReactNode } from "react";
import { Geist, Geist_Mono, Noto_Serif_SC, Source_Serif_4 } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { LOCALE_STORAGE_KEY, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/translator";
import { getSearchDocuments } from "@/lib/content";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

const notoSerifSc = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const rootHtmlClassName = `${geistSans.variable} ${sourceSerif.variable} ${notoSerifSc.variable} ${geistMono.variable} h-full antialiased`;

export const themeInitScript = `
(() => {
  try {
    const key = "kong-blog-theme";
    const stored = window.localStorage.getItem(key);
    const dark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch {}
})();
`;

export const localeInitScript = `
(() => {
  try {
    const ua = navigator.userAgent || "";
    if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|twitterbot|googlebot|baiduspider|yandex|duckduckbot/i.test(ua)) {
      return;
    }
    const path = window.location.pathname || "/";
    const isEn = path === "/en" || path.startsWith("/en/");
    const stored = window.localStorage.getItem("${LOCALE_STORAGE_KEY}");
    if (stored === "en" && !isEn) {
      const target = path === "/" ? "/en/" : "/en" + path;
      window.location.replace(target + window.location.search + window.location.hash);
      return;
    }
    if (!stored && !isEn) {
      const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
      const first = String(langs[0] || "").toLowerCase();
      if (first && !first.startsWith("zh")) {
        const target = path === "/" ? "/en/" : "/en" + path;
        window.location.replace(target + window.location.search + window.location.hash);
      }
    }
  } catch {}
})();
`;

export function LocaleBody({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const messages = getMessages(locale);
  const searchDocuments = getSearchDocuments(locale);

  return (
    <body className="flex min-h-full flex-col bg-background text-foreground selection:bg-foreground/12 selection:text-foreground">
      <NextIntlClientProvider locale={locale} messages={messages}>
        <ThemeProvider>
          <MotionProvider>
            <SiteHeader searchDocuments={searchDocuments} />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </MotionProvider>
        </ThemeProvider>
      </NextIntlClientProvider>
    </body>
  );
}
