import { ImageResponse } from "next/og";
import { getAllWorks } from "@/lib/content";
import { loadOgFonts } from "@/lib/og-fonts";
import {
  createSectionOgImage,
  getSectionOgText,
  openGraphImageSize,
} from "@/lib/og-image";

export const dynamic = "force-static";

export async function GET() {
  const workCount = getAllWorks().length;
  const props = {
    label: "作品",
    meta: `${workCount} 个`,
    title: "作品",
    description: "开源项目、桌面应用与全栈工程实践。",
  };
  const fonts = await loadOgFonts(getSectionOgText(props));

  return new ImageResponse(createSectionOgImage(props), {
    ...openGraphImageSize,
    fonts,
  });
}
