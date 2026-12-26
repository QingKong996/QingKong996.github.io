export type Locale = "zh" | "en";

export const LOCALES: readonly Locale[] = ["zh", "en"] as const;
export const DEFAULT_LOCALE: Locale = "zh";
export const LOCALE_STORAGE_KEY = "kong-blog-locale";

export interface LocaleMeta {
  htmlLang: string;
  hreflang: string;
  ogLocale: string;
  alternateOgLocale: string;
  brandName: string;
  role: string;
  location: string;
  rssPath: string;
  licenseUrl: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  zh: {
    htmlLang: "zh-CN",
    hreflang: "zh-CN",
    ogLocale: "zh_CN",
    alternateOgLocale: "en_US",
    brandName: "青空",
    role: "探索 AI 前沿 · 不断求索",
    location: "中国广东深圳",
    rssPath: "/rss.xml",
    licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/deed.zh-hans",
  },
  en: {
    htmlLang: "en",
    hreflang: "en",
    ogLocale: "en_US",
    alternateOgLocale: "zh_CN",
    brandName: "QingKong",
    role: "Exploring the AI frontier",
    location: "Shenzhen, China",
    rssPath: "/en/rss.xml",
    licenseUrl: "https://creativecommons.org/licenses/by-nc/4.0/",
  },
};

export function isLocale(value: string): value is Locale {
  return value === "zh" || value === "en";
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "zh" ? "en" : "zh";
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") {
    return "/";
  }
  if (pathname.startsWith("/en/")) {
    return pathname.slice(3);
  }
  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

export function getLocalizedPath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) {
    return normalized;
  }
  if (normalized === "/") {
    return "/en/";
  }
  return `/en${normalized}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(pathname || "/");
  return getLocalizedPath(targetLocale, basePath);
}
