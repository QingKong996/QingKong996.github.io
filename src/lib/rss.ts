import { Feed } from "feed";
import {
  DEFAULT_LOCALE,
  getLocalizedPath,
  LOCALE_META,
  type Locale,
} from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import { getAllPosts } from "./content";
import { siteConfig } from "./site-config";

export function createRssFeed(locale: Locale = DEFAULT_LOCALE): string {
  const meta = LOCALE_META[locale];
  const t = getTranslator(locale, "rss");
  const posts = getAllPosts(locale);
  const feedUrl = new URL(meta.rssPath, siteConfig.url).toString();
  const siteUrl = new URL(getLocalizedPath(locale, "/"), siteConfig.url).toString();
  const updated = posts[0]
    ? new Date(`${posts[0].date}T00:00:00.000Z`)
    : new Date();

  const feed = new Feed({
    title: t("title", { brand: meta.brandName }),
    description: t("description"),
    id: siteUrl,
    link: siteUrl,
    feedLinks: {
      rss: feedUrl,
    },
    language: meta.htmlLang,
    copyright: `${meta.brandName} · ${siteConfig.licenseName}`,
    updated,
    author: {
      name: meta.brandName,
      link: siteUrl,
    },
  });

  for (const post of posts) {
    const url = new URL(
      getLocalizedPath(locale, `/posts/${post.slug}/`),
      siteConfig.url,
    ).toString();

    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.description,
      date: new Date(`${post.date}T00:00:00.000Z`),
      author: [{ name: meta.brandName, link: siteUrl }],
    });
  }

  return feed.rss2();
}
