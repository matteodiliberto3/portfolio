"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getDictionary,
  getLocalizedPath,
  INTL_LOCALE,
  resolveRouteFromPathname,
  type Dictionary,
  type Locale,
} from "@/lib/i18n";

type LocaleContextValue = {
  locale: Locale;
  intlLocale: string;
  t: Dictionary;
  setLocale: (next: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = initialLocale;

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      const resolved = resolveRouteFromPathname(pathname ?? "/");
      const targetRoute = resolved?.route ?? "home";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      router.push(`${getLocalizedPath(targetRoute, next)}${hash}`);
    },
    [locale, pathname, router],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      intlLocale: INTL_LOCALE[locale],
      t: getDictionary(locale),
      setLocale,
    }),
    [locale, setLocale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside <LocaleProvider>");
  }
  return ctx;
}
