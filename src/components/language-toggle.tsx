"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  getAlternateLocale,
  LOCALE_STORAGE_KEY,
  switchLocalePath,
  type Locale,
} from "@/i18n/config";

export function LanguageToggle() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale() as Locale;
  const t = useTranslations("nav");
  const targetLocale = getAlternateLocale(locale);

  const handleSwitch = () => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, targetLocale);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const nextPath = switchLocalePath(pathname || "/", targetLocale);
    const suffix = `${window.location.search}${window.location.hash}`;
    router.push(`${nextPath}${suffix}`);
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={t("switchLanguageLabel")}
      title={t("switchLanguageLabel")}
      className="inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-md px-1.5 text-[13px] font-medium tracking-tight text-muted transition-colors hover:bg-surface hover:text-foreground sm:h-8 sm:min-w-8"
    >
      {t("switchLanguageShort")}
    </button>
  );
}
