import type { MetadataRoute } from "next";
import { getLocalizedPath, LOCALES } from "@/i18n/config";
import { getAllPosts, getAllWorks } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

function absoluteUrl(path: string): string {
  return new URL(path, siteConfig.url).toString();
}

function buildLanguageAlternates(basePath: string) {
  return {
    languages: {
      "zh-CN": absoluteUrl(getLocalizedPath("zh", basePath)),
      en: absoluteUrl(getLocalizedPath("en", basePath)),
      "x-default": absoluteUrl(getLocalizedPath("zh", basePath)),
    },
  };
}

function createLocalizedEntries(
  basePath: string,
  options: Pick<MetadataRoute.Sitemap[number], "lastModified" | "changeFrequency" | "priority">,
): MetadataRoute.Sitemap {
  const alternates = buildLanguageAlternates(basePath);
  return LOCALES.map((locale) => ({
    url: absoluteUrl(getLocalizedPath(locale, basePath)),
    ...options,
    alternates,
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts("zh");
  const works = getAllWorks("zh");

  return [
    ...createLocalizedEntries("/", {
      changeFrequency: "weekly",
      priority: 1,
    }),
    ...createLocalizedEntries("/posts/", {
      changeFrequency: "weekly",
      priority: 0.8,
    }),
    ...createLocalizedEntries("/works/", {
      changeFrequency: "monthly",
      priority: 0.7,
    }),
    ...posts.flatMap((post) =>
      createLocalizedEntries(`/posts/${post.slug}/`, {
        lastModified: post.date,
        changeFrequency: "monthly",
        priority: 0.8,
      }),
    ),
    ...works.flatMap((work) =>
      createLocalizedEntries(`/works/${work.slug}/`, {
        lastModified: work.date,
        changeFrequency: "monthly",
        priority: 0.6,
      }),
    ),
  ];
}
