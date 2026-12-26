import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LOCALE_META } from "@/i18n/config";
import { buildSiteSchema } from "@/lib/schema";
import { buildLayoutMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import {
  LocaleBody,
  localeInitScript,
  rootHtmlClassName,
  themeInitScript,
} from "@/components/locale-shell";

export const metadata: Metadata = buildLayoutMetadata("zh");

const meta = LOCALE_META.zh;
const siteSchema = buildSiteSchema("zh");

export default function ZhRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  setRequestLocale("zh");
  return (
    <html lang={meta.htmlLang} suppressHydrationWarning className={rootHtmlClassName}>
      <head>
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${meta.brandName} RSS`}
          href={meta.rssPath}
        />
        <JsonLd data={siteSchema} />
        <script dangerouslySetInnerHTML={{ __html: localeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <LocaleBody locale="zh">{children}</LocaleBody>
    </html>
  );
}
