import { describe, expect, it } from "vitest";
import {
  getLocalizedPath,
  LOCALES,
  stripLocalePrefix,
  switchLocalePath,
} from "../../i18n/config";
import { parseFrontmatter } from "../frontmatter";
import { getAllPosts, getAllWorks, getSearchDocuments } from "../content";

describe("parseFrontmatter", () => {
  it("parses scalars, booleans, numbers, and block arrays", () => {
    const raw = [
      "---",
      'title: "测试文章"',
      "draft: false",
      "order: 2",
      "tags:",
      "  - Next.js",
      "  - LaTeX",
      "---",
      "",
      "# 正文内容",
    ].join("\r\n");

    const { data, content } = parseFrontmatter(raw);
    expect(data.title).toBe("测试文章");
    expect(data.draft).toBe(false);
    expect(data.order).toBe(2);
    expect(data.tags).toEqual(["Next.js", "LaTeX"]);
    expect(content.trim()).toBe("# 正文内容");
  });
});

describe("i18n path helpers", () => {
  it("resolves and switches localized routes cleanly", () => {
    expect(getLocalizedPath("zh", "/")).toBe("/");
    expect(getLocalizedPath("en", "/")).toBe("/en/");
    expect(getLocalizedPath("en", "/posts/hello/")).toBe("/en/posts/hello/");
    expect(stripLocalePrefix("/en/posts/hello/")).toBe("/posts/hello/");
    expect(switchLocalePath("/posts/hello/", "en")).toBe("/en/posts/hello/");
    expect(switchLocalePath("/en/posts/hello/", "zh")).toBe("/posts/hello/");
    expect(switchLocalePath("/en/", "zh")).toBe("/");
  });
});

describe("content collections", () => {
  it("loads matching posts and works across all supported locales", () => {
    const zhPostSlugs = getAllPosts("zh").map((p) => p.slug).sort();
    const enPostSlugs = getAllPosts("en").map((p) => p.slug).sort();
    expect(zhPostSlugs.length).toBeGreaterThanOrEqual(1);
    expect(enPostSlugs).toEqual(zhPostSlugs);

    const zhWorkSlugs = getAllWorks("zh").map((w) => w.slug).sort();
    const enWorkSlugs = getAllWorks("en").map((w) => w.slug).sort();
    expect(zhWorkSlugs.length).toBeGreaterThanOrEqual(1);
    expect(enWorkSlugs).toEqual(zhWorkSlugs);

    for (const locale of LOCALES) {
      const postSlugs = new Set(getAllPosts(locale).map((p) => p.slug));
      for (const work of getAllWorks(locale)) {
        expect(postSlugs.has(work.slug)).toBe(false);
      }
    }
  });

  it("produces locale-scoped search documents covering posts and works", () => {
    for (const locale of LOCALES) {
      const docs = getSearchDocuments(locale);
      expect(docs.some((d) => d.type === "post")).toBe(true);
      expect(docs.some((d) => d.type === "work")).toBe(true);
      if (locale === "en") {
        expect(docs.every((d) => d.url.startsWith("/en/"))).toBe(true);
      } else {
        expect(docs.every((d) => !d.url.startsWith("/en/"))).toBe(true);
      }
    }
  });
});
