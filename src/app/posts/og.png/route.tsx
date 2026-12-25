import { ImageResponse } from "next/og";
import { getAllPosts } from "@/lib/content";
import { loadOgFonts } from "@/lib/og-fonts";
import {
  createSectionOgImage,
  getSectionOgText,
  openGraphImageSize,
} from "@/lib/og-image";

export const dynamic = "force-static";

export async function GET() {
  const postCount = getAllPosts().length;
  const props = {
    label: "文章",
    meta: `${postCount} 篇`,
    title: "文章",
    description: "软件工程、AI 与技术实践笔记。",
  };
  const fonts = await loadOgFonts(getSectionOgText(props));

  return new ImageResponse(createSectionOgImage(props), {
    ...openGraphImageSize,
    fonts,
  });
}
