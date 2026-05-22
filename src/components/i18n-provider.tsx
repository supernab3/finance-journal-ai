"use client";

import { createContext, useContext } from "react";
import {
  DEFAULT_LOCALE,
  getDictionary,
  type Locale,
  type TranslationDictionary,
} from "@/lib/i18n";

type I18nContextValue = {
  locale: Locale;
  t: TranslationDictionary;
};

const I18nContext = createContext<I18nContextValue>({
  locale: DEFAULT_LOCALE,
  t: getDictionary(DEFAULT_LOCALE),
});

export function I18nProvider({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  return (
    <I18nContext.Provider value={{ locale, t: getDictionary(locale) }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
