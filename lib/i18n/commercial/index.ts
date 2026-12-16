import type { Locale } from "@/lib/i18n/config";
import { commercialDe } from "./de";
import { commercialEn } from "./en";
import { commercialIt } from "./it";
import type { CommercialCopy } from "./types";

const COMMERCIAL_DICTIONARIES: Record<Locale, CommercialCopy> = {
  it: commercialIt,
  en: commercialEn,
  de: commercialDe,
};

export function getCommercialCopy(locale: Locale): CommercialCopy {
  return COMMERCIAL_DICTIONARIES[locale] ?? COMMERCIAL_DICTIONARIES.it;
}

export type { CommercialCopy, ComparisonRow, FaqEntry } from "./types";
