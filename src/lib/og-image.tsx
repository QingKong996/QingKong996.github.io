import type { ReactNode } from "react";
import { DEFAULT_LOCALE, LOCALE_META, type Locale } from "@/i18n/config";
import { siteConfig } from "@/lib/site-config";

export const OG_SANS_FONT = '"Noto Sans SC", sans-serif';
export const OG_MONO_FONT = '"JetBrains Mono", "Noto Sans SC", monospace';

export const openGraphImageSize = {
  width: 1200,
  height: 630,
} as const;

export const openGraphImage = {
  url: "/og.png",
  ...openGraphImageSize,
  type: "image/png",
  alt: `${LOCALE_META.zh.brandName} — ${LOCALE_META.zh.role}`,
} as const;

export function createSocialImage(url: string, alt: string) {
  return {
    ...openGraphImage,
    url,
    alt,
  };
}

function getCharVisualWidth(char: string): number {
  if (char === " ") return 0.28;
  if (/^[\u2e80-\u9fff\uf900-\ufaff\u3000-\u303f\uff00-\uffef]$/.test(char)) {
    return 1;
  }
  if (/^[WMGOQ]$/.test(char)) return 0.68;
  if (/^[A-Z0-9]$/.test(char)) return 0.58;
  if (/^[iltfjr.,:;!'`|\[\]()/\\-]$/.test(char)) return 0.36;
  return 0.54;
}

export function measureVisualWidth(text: string): number {
  let total = 0;
  for (const char of text) {
    total += getCharVisualWidth(char);
  }
  return total;
}

function tokenize(text: string) {
  return text.split(/(\s+)/).flatMap((part) => {
    if (!part) return [];
    if (/^\s+$/.test(part)) return [" "];
    return (
      part.match(
        /[\u3000-\u303f\uff00-\uffef]|[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]|[^\s\u3000-\u303f\uff00-\uffef\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g,
      ) ?? []
    );
  });
}

function truncateToVisualWidth(text: string, maxUnits: number): string {
  const chars = Array.from(text);
  let width = 0;
  let end = 0;
  const target = Math.max(1, maxUnits - 1);

  for (const char of chars) {
    const nextWidth = width + getCharVisualWidth(char);
    if (nextWidth > target) break;
    width = nextWidth;
    end += 1;
  }

  return `${chars.slice(0, end).join("").trimEnd()}…`;
}

export function wrapOgText(text: string, maxUnits: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  const lines: string[] = [];
  let current = "";
  let currentWidth = 0;
  let pendingSpace = false;

  for (const token of tokenize(normalized)) {
    if (token === " ") {
      pendingSpace = current.length > 0;
      continue;
    }

    const tokenWidth = measureVisualWidth(token);
    const spaceWidth = current && pendingSpace ? 0.28 : 0;
    const isLineStartBlocked = /^[，。、：；！？）》」】….,:;!?)\]]+$/.test(token);

    if (!isLineStartBlocked && current && currentWidth + spaceWidth + tokenWidth > maxUnits) {
      lines.push(current.trimEnd());
      current = "";
      currentWidth = 0;
      pendingSpace = false;
    }

    if (!current && tokenWidth > maxUnits) {
      let chunk = "";
      let chunkWidth = 0;
      for (const char of Array.from(token)) {
        const w = getCharVisualWidth(char);
        if (chunk && chunkWidth + w > maxUnits) {
          lines.push(chunk);
          chunk = char;
          chunkWidth = w;
        } else {
          chunk += char;
          chunkWidth += w;
        }
      }
      current = chunk;
      currentWidth = chunkWidth;
      pendingSpace = false;
      continue;
    }

    const sep = current && pendingSpace ? " " : "";
    current += `${sep}${token}`;
    currentWidth += (sep ? 0.28 : 0) + tokenWidth;
    pendingSpace = false;
  }

  if (current) {
    lines.push(current.trimEnd());
  }

  if (lines.length <= maxLines) return lines;

  const visible = lines.slice(0, maxLines);
  visible[maxLines - 1] = truncateToVisualWidth(visible[maxLines - 1], maxUnits);
  return visible;
}

export function OgBrandMark({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="55 55 250 250">
      <path
        fillRule="evenodd"
        fill="#171717"
        d="M123 55H231A70 70 0 0 1 299 123V231A70 70 0 0 1 231 299H123A70 70 0 0 1 55 231V123A70 70 0 0 1 123 55ZM239 177A62 62 0 1 1 115 177A62 62 0 1 1 239 177Z"
      />
      <rect x="228" y="228" width="77" height="77" rx="6" fill="#059669" />
    </svg>
  );
}

export function OgFooter({
  showName = true,
  locale = DEFAULT_LOCALE,
}: {
  showName?: boolean;
  locale?: Locale;
}) {
  const brandName = LOCALE_META[locale].brandName;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderTop: "1px solid #e6e6e1",
        paddingTop: 24,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <OgBrandMark size={22} />
        {showName ? (
          <span
            style={{
              fontSize: 19,
              fontWeight: 600,
              color: "#171717",
              letterSpacing: "-0.01em",
            }}
          >
            {brandName}
          </span>
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: OG_MONO_FONT,
          fontSize: 17,
          color: "#6b6b66",
        }}
      >
        {siteConfig.domain}
      </div>
    </div>
  );
}

export function OgCanvas({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 80px",
        background: "#fcfcfb",
        color: "#171717",
        fontFamily: OG_SANS_FONT,
      }}
    >
      {children}
    </div>
  );
}

export function createHomeOgImage(locale: Locale = DEFAULT_LOCALE) {
  const meta = LOCALE_META[locale];

  return (
    <OgCanvas>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 17,
          color: "#82827c",
        }}
      >
        <span>{meta.location}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.12,
            color: "#171717",
          }}
        >
          {meta.brandName}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 22,
            fontSize: 28,
            color: "#6b6b66",
            lineHeight: 1.5,
          }}
        >
          {meta.role}
        </div>
      </div>

      <OgFooter showName={false} locale={locale} />
    </OgCanvas>
  );
}

export function getHomeOgText(locale: Locale = DEFAULT_LOCALE) {
  const meta = LOCALE_META[locale];
  return [meta.location, meta.brandName, meta.role, siteConfig.domain].join(" ");
}

export interface SectionOgProps {
  label: string;
  meta: string;
  title: string;
  description: string;
  locale?: Locale;
}

export function createSectionOgImage({
  label,
  meta,
  title,
  description,
  locale = DEFAULT_LOCALE,
}: SectionOgProps) {
  const descriptionLines = wrapOgText(description, 34, 2);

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
        <span>{label}</span>
        <span style={{ fontFamily: OG_MONO_FONT, fontSize: 17 }}>{meta}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.15,
            color: "#171717",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 22,
            fontSize: 26,
            lineHeight: 1.55,
            color: "#6b6b66",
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

export function getSectionOgText({
  label,
  meta,
  title,
  description,
  locale = DEFAULT_LOCALE,
}: SectionOgProps) {
  return [
    label,
    meta,
    title,
    description,
    LOCALE_META[locale].brandName,
    siteConfig.domain,
    "…",
  ].join(" ");
}
