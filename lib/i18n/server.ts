import "server-only";
import { cookies, headers } from "next/headers";
import { isLocale, LOCALE_COOKIE, resolveAcceptLanguage, type Locale } from "./config";

/**
 * Resolves a best-effort locale for dynamic API routes only (e.g. booking error messages).
 * Public pages and layouts MUST NOT call this helper — page language is strictly URL-driven.
 */
export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const saved = cookieStore.get(LOCALE_COOKIE)?.value;
  if (isLocale(saved)) return saved;

  const headerStore = await headers();
  return resolveAcceptLanguage(headerStore.get("accept-language"));
}
