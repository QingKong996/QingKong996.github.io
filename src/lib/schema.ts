import {
  DEFAULT_LOCALE,
  getLocalizedPath,
  LOCALE_META,
  type Locale,
} from "@/i18n/config";
import type { PostEntry, WorkEntry } from "./content";
import { siteConfig } from "./site-config";

const PERSON_ID = `${siteConfig.url}/#person`;

const PROGRAMMING_LANGUAGES = new Set([
  "Go",
  "Golang",
  "TypeScript",
  "JavaScript",
  "Python",
  "C",
  "C++",
  "C / C++",
  "JS / TS",
  "Rust",
  "Java",
]);

const RUNTIME_PLATFORMS = new Set(["Electron", "Web", "Node.js", "Browser"]);

export type JsonLdData = Record<string, unknown>;

function getSiteUrl(locale: Locale): string {
  return new URL(getLocalizedPath(locale, "/"), siteConfig.url).toString();
}

function getWebsiteId(locale: Locale): string {
  return `${getSiteUrl(locale)}#website`;
}

function getSameAsLinks(): string[] {
  return siteConfig.linktree
    .filter((item) => item.icon === "github" || item.icon === "twitter")
    .map((item) => item.href)
    .filter((href): href is string => Boolean(href));
}

function getKnownTopics(): string[] {
  return Array.from(
    new Set(
      siteConfig.techStack.flatMap((group) => group.items.map((item) => item.name)),
    ),
  );
}

export function buildSiteSchema(locale: Locale = DEFAULT_LOCALE): JsonLdData {
  const meta = LOCALE_META[locale];
  const siteUrl = getSiteUrl(locale);
  const websiteId = getWebsiteId(locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: meta.brandName,
        alternateName: [
          locale === "zh" ? "QingKong" : "青空",
          siteConfig.handle.replace(/^@/, ""),
        ],
        url: siteUrl,
        description: meta.role,
        sameAs: getSameAsLinks(),
        knowsAbout: getKnownTopics(),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: meta.brandName,
        alternateName: [siteConfig.handle.replace(/^@/, "")],
        url: siteUrl,
        description: meta.role,
        inLanguage: meta.htmlLang,
        publisher: {
          "@id": PERSON_ID,
        },
      },
    ],
  };
}

export function buildPostSchema(
  post: PostEntry,
  locale: Locale = DEFAULT_LOCALE,
): JsonLdData {
  const meta = LOCALE_META[locale];
  const url = new URL(
    getLocalizedPath(locale, `/posts/${post.slug}/`),
    siteConfig.url,
  ).toString();

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.description,
    url,
    datePublished: post.date,
    inLanguage: meta.htmlLang,
    image: `${url}og.png`,
    isPartOf: {
      "@id": getWebsiteId(locale),
    },
    publisher: {
      "@id": PERSON_ID,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function buildWorkSchema(
  work: WorkEntry,
  locale: Locale = DEFAULT_LOCALE,
): JsonLdData {
  const meta = LOCALE_META[locale];
  const url = new URL(
    getLocalizedPath(locale, `/works/${work.slug}/`),
    siteConfig.url,
  ).toString();
  const programmingLanguages = work.techStack.filter((tech) =>
    PROGRAMMING_LANGUAGES.has(tech),
  );
  const runtimePlatforms = work.techStack.filter((tech) =>
    RUNTIME_PLATFORMS.has(tech),
  );

  const schema: JsonLdData = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    "@id": `${url}#project`,
    name: work.title,
    description: work.summary,
    url,
    inLanguage: meta.htmlLang,
    isPartOf: {
      "@id": getWebsiteId(locale),
    },
    publisher: {
      "@id": PERSON_ID,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  if (work.repoUrl) {
    schema.codeRepository = work.repoUrl;
  }
  if (programmingLanguages.length > 0) {
    schema.programmingLanguage = programmingLanguages;
  }
  if (runtimePlatforms.length > 0) {
    schema.runtimePlatform = runtimePlatforms;
  }

  return schema;
}
