import type { Metadata } from "next";
import { getLocalizedPath, LOCALE_META, type Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import type { PostEntry, WorkEntry } from "./content";
import { createSocialImage } from "./og-image";
import { siteConfig } from "./site-config";

export function buildAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: getLocalizedPath(locale, path),
    languages: {
      "zh-CN": getLocalizedPath("zh", path),
      en: getLocalizedPath("en", path),
      "x-default": getLocalizedPath("zh", path),
    },
  };
}

export function buildLayoutMetadata(locale: Locale): Metadata {
  const meta = LOCALE_META[locale];
  const ogUrl = getLocalizedPath(locale, "/og.png");
  const image = createSocialImage(ogUrl, `${meta.brandName} — ${meta.role}`);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: meta.brandName,
      template: `%s | ${meta.brandName}`,
    },
    description: meta.role,
    alternates: buildAlternates(locale, "/"),
    openGraph: {
      type: "website",
      url: getLocalizedPath(locale, "/"),
      siteName: meta.brandName,
      title: meta.brandName,
      description: meta.role,
      locale: meta.ogLocale,
      alternateLocale: [meta.alternateOgLocale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.xHandle,
      creator: siteConfig.xHandle,
      title: meta.brandName,
      description: meta.role,
      images: [image],
    },
  };
}

export function buildPostsIndexMetadata(locale: Locale): Metadata {
  const meta = LOCALE_META[locale];
  const t = getTranslator(locale, "posts");
  const title = t("title");
  const description = t("metaDescription");
  const socialTitle = `${title} | ${meta.brandName}`;
  const ogUrl = getLocalizedPath(locale, "/posts/og.png");
  const image = createSocialImage(ogUrl, socialTitle);

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/posts/"),
    openGraph: {
      type: "website",
      url: getLocalizedPath(locale, "/posts/"),
      siteName: meta.brandName,
      title: socialTitle,
      description,
      locale: meta.ogLocale,
      alternateLocale: [meta.alternateOgLocale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.xHandle,
      creator: siteConfig.xHandle,
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function buildPostDetailMetadata(
  post: PostEntry | undefined,
  locale: Locale,
): Metadata {
  const t = getTranslator(locale, "posts");
  if (!post) {
    return { title: t("notFound") };
  }

  const meta = LOCALE_META[locale];
  const basePath = `/posts/${post.slug}/`;
  const url = getLocalizedPath(locale, basePath);
  const image = createSocialImage(`${url}og.png`, `${post.title} — ${meta.brandName}`);

  return {
    title: post.title,
    description: post.description,
    alternates: buildAlternates(locale, basePath),
    openGraph: {
      type: "article",
      url,
      siteName: meta.brandName,
      title: post.title,
      description: post.description,
      locale: meta.ogLocale,
      alternateLocale: [meta.alternateOgLocale],
      publishedTime: `${post.date}T00:00:00.000Z`,
      authors: [meta.brandName],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.xHandle,
      creator: siteConfig.xHandle,
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export function buildWorksIndexMetadata(locale: Locale): Metadata {
  const meta = LOCALE_META[locale];
  const t = getTranslator(locale, "works");
  const title = t("title");
  const description = t("metaDescription");
  const socialTitle = `${title} | ${meta.brandName}`;
  const ogUrl = getLocalizedPath(locale, "/works/og.png");
  const image = createSocialImage(ogUrl, socialTitle);

  return {
    title,
    description,
    alternates: buildAlternates(locale, "/works/"),
    openGraph: {
      type: "website",
      url: getLocalizedPath(locale, "/works/"),
      siteName: meta.brandName,
      title: socialTitle,
      description,
      locale: meta.ogLocale,
      alternateLocale: [meta.alternateOgLocale],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.xHandle,
      creator: siteConfig.xHandle,
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export function buildWorkDetailMetadata(
  work: WorkEntry | undefined,
  locale: Locale,
): Metadata {
  const t = getTranslator(locale, "works");
  if (!work) {
    return { title: t("notFound") };
  }

  const meta = LOCALE_META[locale];
  const basePath = `/works/${work.slug}/`;
  const url = getLocalizedPath(locale, basePath);
  const image = createSocialImage(`${url}og.png`, `${work.title} — ${meta.brandName}`);

  return {
    title: work.title,
    description: work.summary,
    alternates: buildAlternates(locale, basePath),
    openGraph: {
      type: "article",
      url,
      siteName: meta.brandName,
      title: work.title,
      description: work.summary,
      locale: meta.ogLocale,
      alternateLocale: [meta.alternateOgLocale],
      publishedTime: work.date ? `${work.date}T00:00:00.000Z` : undefined,
      authors: [meta.brandName],
      tags: work.techStack,
      section: work.category,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.xHandle,
      creator: siteConfig.xHandle,
      title: work.title,
      description: work.summary,
      images: [image],
    },
  };
}
