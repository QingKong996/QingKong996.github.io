import { ImageResponse } from "next/og";
import { loadOgFonts } from "@/lib/og-fonts";
import {
  createHomeOgImage,
  getHomeOgText,
  openGraphImageSize,
} from "@/lib/og-image";

export const dynamic = "force-static";

export async function GET() {
  const fonts = await loadOgFonts(getHomeOgText());

  return new ImageResponse(createHomeOgImage(), {
    ...openGraphImageSize,
    fonts,
  });
}
