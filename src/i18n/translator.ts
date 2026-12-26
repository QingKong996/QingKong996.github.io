import { createTranslator } from "next-intl";
import type { Locale } from "./config";
import zhMessages from "./messages/zh.json";
import enMessages from "./messages/en.json";

export type AppMessages = typeof zhMessages;

const MESSAGES_BY_LOCALE: Record<Locale, AppMessages> = {
  zh: zhMessages,
  en: enMessages,
};

export function getMessages(locale: Locale): AppMessages {
  return MESSAGES_BY_LOCALE[locale];
}

export function getTranslator<NestedKey extends keyof AppMessages>(
  locale: Locale,
  namespace: NestedKey,
) {
  return createTranslator({
    locale,
    messages: MESSAGES_BY_LOCALE[locale],
    namespace,
  });
}
