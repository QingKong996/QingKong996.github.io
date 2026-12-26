import { ImageResponse } from "next/og";
import type { Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import { getAllPosts, getAllWorks, getPostBySlug, getWorkBySlug } from "./content";
import {
  createPostOgImage,
  createWorkOgImage,
  getPostOgText,
  getWorkOgText,
} from "./content-og-image";
import { loadOgFonts } from "./og-fonts";
import {
  createHomeOgImage,
  createSectionOgImage,
  getHomeOgText,
  getSectionOgText,
  openGraphImageSize,
} from "./og-image";

export async function renderHomeOgResponse(locale: Locale) {
  const fonts = await loadOgFonts(getHomeOgText(locale));
  return new ImageResponse(createHomeOgImage(locale), {
    ...openGraphImageSize,
    fonts,
  });
}

export async function renderPostsSectionOgResponse(locale: Locale) {
  const t = getTranslator(locale, "posts");
  const count = getAllPosts(locale).length;
  const props = {
    label: t("title"),
    meta: t("countMeta", { count }),
    title: t("title"),
    description: t("ogDescription"),
    locale,
  };
  const fonts = await loadOgFonts(getSectionOgText(props));
  return new ImageResponse(createSectionOgImage(props), {
    ...openGraphImageSize,
    fonts,
  });
}

export async function renderWorksSectionOgResponse(locale: Locale) {
  const t = getTranslator(locale, "works");
  const count = getAllWorks(locale).length;
  const props = {
    label: t("title"),
    meta: t("countMeta", { count }),
    title: t("title"),
    description: t("metaDescription"),
    locale,
  };
  const fonts = await loadOgFonts(getSectionOgText(props));
  return new ImageResponse(createSectionOgImage(props), {
    ...openGraphImageSize,
    fonts,
  });
}

export async function renderPostDetailOgResponse(slug: string, locale: Locale) {
  const post = getPostBySlug(slug, locale);
  if (!post) {
    return new Response("Not Found", { status: 404 });
  }
  const fonts = await loadOgFonts(getPostOgText(post, locale));
  return new ImageResponse(createPostOgImage(post, locale), {
    ...openGraphImageSize,
    fonts,
  });
}

export async function renderWorkDetailOgResponse(slug: string, locale: Locale) {
  const work = getWorkBySlug(slug, locale);
  if (!work) {
    return new Response("Not Found", { status: 404 });
  }
  const fonts = await loadOgFonts(getWorkOgText(work, locale));
  return new ImageResponse(createWorkOgImage(work, locale), {
    ...openGraphImageSize,
    fonts,
  });
}
