import { ENTITY } from "@/lib/entity";
import { LOCALES, type Locale } from "@/lib/i18n/config";

export type RouteKey =
  | "home"
  | "perChi"
  | "metodologia"
  | "prenota"
  | "chiSono"
  | "penetrationTesting"
  | "vulnerabilityAssessment"
  | "collaborazioni"
  | "sceglierePenetrationTester";

export const PUBLIC_ROUTE_KEYS: readonly RouteKey[] = [
  "home",
  "perChi",
  "metodologia",
  "prenota",
  "chiSono",
  "penetrationTesting",
  "vulnerabilityAssessment",
  "collaborazioni",
  "sceglierePenetrationTester",
];

/**
 * Deterministic URL mapping across all supported locales.
 * Italian lives on root `/`; secondary locales live under `/en` and `/de` with translated slugs.
 */
export const ROUTE_PATHS: Record<RouteKey, Record<Locale, string>> = {
  home: {
    it: "/",
    en: "/en",
    de: "/de",
  },
  perChi: {
    it: "/per-chi",
    en: "/en/who-its-for",
    de: "/de/fuer-wen",
  },
  metodologia: {
    it: "/metodologia",
    en: "/en/methodology",
    de: "/de/methodik",
  },
  prenota: {
    it: "/prenota",
    en: "/en/book",
    de: "/de/termin",
  },
  chiSono: {
    it: "/chi-sono",
    en: "/en/about",
    de: "/de/ueber-mich",
  },
  penetrationTesting: {
    it: "/servizi/penetration-testing",
    en: "/en/services/penetration-testing",
    de: "/de/leistungen/penetrationstests",
  },
  vulnerabilityAssessment: {
    it: "/servizi/vulnerability-assessment",
    en: "/en/services/vulnerability-assessment",
    de: "/de/leistungen/schwachstellenanalyse",
  },
  collaborazioni: {
    it: "/collaborazioni",
    en: "/en/partnerships",
    de: "/de/partnerschaften",
  },
  sceglierePenetrationTester: {
    it: "/guide/come-scegliere-penetration-tester",
    en: "/en/guides/how-to-choose-a-penetration-tester",
    de: "/de/ratgeber/penetrationstester-auswaehlen",
  },
};

export const ROUTE_SITEMAP_META: Record<
  RouteKey,
  { changeFrequency: "monthly" | "weekly"; priority: number }
> = {
  home: { changeFrequency: "monthly", priority: 1 },
  perChi: { changeFrequency: "monthly", priority: 0.9 },
  metodologia: { changeFrequency: "monthly", priority: 0.9 },
  chiSono: { changeFrequency: "monthly", priority: 0.9 },
  penetrationTesting: { changeFrequency: "monthly", priority: 0.9 },
  vulnerabilityAssessment: { changeFrequency: "monthly", priority: 0.9 },
  collaborazioni: { changeFrequency: "monthly", priority: 0.9 },
  sceglierePenetrationTester: { changeFrequency: "monthly", priority: 0.9 },
  prenota: { changeFrequency: "monthly", priority: 0.8 },
};

export function getLocalizedPath(route: RouteKey, locale: Locale): string {
  return ROUTE_PATHS[route][locale];
}

export function getAbsoluteLocalizedUrl(route: RouteKey, locale: Locale): string {
  const path = getLocalizedPath(route, locale);
  if (path === "/") return ENTITY.url;
  return `${ENTITY.url}${path}`;
}

/**
 * Returns self-referencing canonical and reciprocal hreflang alternates (plus x-default -> IT).
 */
export function getRouteAlternates(route: RouteKey, locale: Locale) {
  const languages: Record<string, string> = {};
  for (const code of LOCALES) {
    languages[code] = getAbsoluteLocalizedUrl(route, code);
  }
  languages["x-default"] = getAbsoluteLocalizedUrl(route, "it");

  return {
    canonical: getAbsoluteLocalizedUrl(route, locale),
    languages,
  };
}

function normalizePathname(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

/**
 * Resolves any public pathname back to its logical route key and locale.
 * Returns null for non-localized utility routes (e.g. /note).
 */
export function resolveRouteFromPathname(
  pathname: string,
): { route: RouteKey; locale: Locale } | null {
  const normalized = normalizePathname(pathname);
  for (const route of PUBLIC_ROUTE_KEYS) {
    for (const locale of LOCALES) {
      if (ROUTE_PATHS[route][locale] === normalized) {
        return { route, locale };
      }
    }
  }
  return null;
}

export function getAllPublicEntries(): Array<{
  route: RouteKey;
  locale: Locale;
  path: string;
  url: string;
}> {
  const entries: Array<{
    route: RouteKey;
    locale: Locale;
    path: string;
    url: string;
  }> = [];

  for (const route of PUBLIC_ROUTE_KEYS) {
    for (const locale of LOCALES) {
      entries.push({
        route,
        locale,
        path: getLocalizedPath(route, locale),
        url: getAbsoluteLocalizedUrl(route, locale),
      });
    }
  }

  return entries;
}
