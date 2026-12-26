import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono, Noto_Serif_SC, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const notoSerifSc = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "404",
  description: "Page not found.",
};

const themeInitScript = `
(() => {
  try {
    const key = "kong-blog-theme";
    const stored = window.localStorage.getItem(key);
    const dark = stored === "dark" || (!stored && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  } catch {}
})();
`;

export default function GlobalNotFound() {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={`${geistSans.variable} ${sourceSerif.variable} ${notoSerifSc.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col items-center justify-center bg-background px-6 text-center text-foreground">
        <p className="font-mono text-sm text-subtle">404</p>
        <h1 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          页面未找到 / Page Not Found
        </h1>
        <div className="mt-8 flex items-center gap-6 text-[15px] text-muted">
          <Link href="/" className="transition-colors hover:text-foreground">
            返回中文首页
          </Link>
          <span aria-hidden="true" className="text-border">
            ·
          </span>
          <Link href="/en/" className="transition-colors hover:text-foreground">
            English Home
          </Link>
        </div>
      </body>
    </html>
  );
}
