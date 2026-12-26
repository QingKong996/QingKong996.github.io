import { DEFAULT_LOCALE, LOCALE_META, type Locale } from "@/i18n/config";
import { getTranslator } from "@/i18n/translator";
import type { PostEntry, WorkEntry } from "@/lib/content";
import {
  measureVisualWidth,
  OG_MONO_FONT,
  OgCanvas,
  OgFooter,
  wrapOgText,
} from "@/lib/og-image";
import { siteConfig } from "@/lib/site-config";

function getTitleLayout(title: string) {
  const width = measureVisualWidth(title);
  if (width > 34) return { fontSize: 42, maxUnits: 21, maxLines: 3 };
  if (width > 22) return { fontSize: 48, maxUnits: 18.5, maxLines: 3 };
  if (width > 14) return { fontSize: 54, maxUnits: 16, maxLines: 2 };
  return { fontSize: 64, maxUnits: 14, maxLines: 2 };
}

export function createPostOgImage(
  post: PostEntry,
  locale: Locale = DEFAULT_LOCALE,
) {
  const t = getTranslator(locale, "posts");
  const titleLayout = getTitleLayout(post.title);
  const titleLines = wrapOgText(post.title, titleLayout.maxUnits, titleLayout.maxLines);
  const descriptionLines = wrapOgText(post.description, 36, 3);
  const readingTime = t("readingTime", { minutes: post.readingTimeMinutes });

  return (
    <OgCanvas>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 18,
          color: "#9e9e98",
        }}
      >
        <span>{t("title")}</span>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: OG_MONO_FONT,
            fontSize: 17,
          }}
        >
          <span>{post.date}</span>
          <span>·</span>
          <span>{readingTime}</span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {titleLines.map((line, index) => (
            <div
              key={`${line}-${index}`}
              style={{
                display: "flex",
                fontSize: titleLayout.fontSize,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.2,
                color: "#171717",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 22,
            color: "#6b6b66",
            fontSize: 24,
            lineHeight: 1.56,
          }}
        >
          {descriptionLines.map((line, index) => (
            <div key={`${line}-${index}`} style={{ display: "flex" }}>
              {line}
            </div>
          ))}
        </div>
      </div>

      <OgFooter locale={locale} />
    </OgCanvas>
  );
}

export function createWorkOgImage(
  work: WorkEntry,
  locale: Locale = DEFAULT_LOCALE,
) {
  const t = getTranslator(locale, "works");
  const titleLayout = getTitleLayout(work.title);
  const titleLines = wrapOgText(work.title, titleLayout.maxUnits, 2);
  const summaryLines = wrapOgText(work.summary, 36, 3);
  const techLine = work.techStack.slice(0, 5).join(" · ");

  return (
    <OgCanvas>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 18,
          color: "#9e9e98",
        }}
      >
        <span>{`${t("ogLabelPrefix")} · ${work.category}`}</span>
        <span style={{ fontFamily: OG_MONO_FONT, fontSize: 17 }}>
          {`${work.status} · ${work.year}`}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {titleLines.map((line, index) => (
            <div
              key={`${line}-${index}`}
              style={{
                display: "flex",
                fontSize: titleLayout.fontSize,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.15,
                color: "#171717",
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 18,
            color: "#6b6b66",
            fontSize: 24,
            lineHeight: 1.56,
          }}
        >
          {summaryLines.map((line, index) => (
            <div key={`${line}-${index}`} style={{ display: "flex" }}>
              {line}
            </div>
          ))}
        </div>

        {techLine ? (
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontFamily: OG_MONO_FONT,
              fontSize: 17,
              color: "#9e9e98",
            }}
          >
            {techLine}
          </div>
        ) : null}
      </div>

      <OgFooter locale={locale} />
    </OgCanvas>
  );
}

export function getPostOgText(
  post: PostEntry,
  locale: Locale = DEFAULT_LOCALE,
) {
  const t = getTranslator(locale, "posts");
  return [
    t("title"),
    post.title,
    post.description,
    post.date,
    t("readingTime", { minutes: post.readingTimeMinutes }),
    LOCALE_META[locale].brandName,
    siteConfig.domain,
    "· …",
  ].join(" ");
}

export function getWorkOgText(
  work: WorkEntry,
  locale: Locale = DEFAULT_LOCALE,
) {
  const t = getTranslator(locale, "works");
  return [
    t("ogLabelPrefix"),
    work.title,
    work.summary,
    work.year,
    work.category,
    work.status,
    work.techStack.slice(0, 5).join(" "),
    LOCALE_META[locale].brandName,
    siteConfig.domain,
    "· …",
  ].join(" ");
}
