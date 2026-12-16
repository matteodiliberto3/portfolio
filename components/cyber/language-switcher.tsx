"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLocalizedPath, LOCALES, resolveRouteFromPathname } from "@/lib/i18n";
import { useI18n } from "@/components/i18n/locale-provider";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const activeIndex = Math.max(0, LOCALES.indexOf(locale));
  const resolved = resolveRouteFromPathname(pathname ?? "/");
  const currentRoute = resolved?.route ?? "home";

  return (
    <nav
      aria-label={t.lang.switcherLabel}
      className={className ? `cyber-lang-switch ${className}` : "cyber-lang-switch"}
      style={{ ["--lang-idx" as string]: activeIndex } as CSSProperties}
    >
      <div className="cyber-lang-track">
        {LOCALES.map((code) => {
          const active = locale === code;
          const href = getLocalizedPath(currentRoute, code);
          return (
            <Link
              key={code}
              href={href}
              hrefLang={code}
              lang={code}
              className="cyber-lang-btn"
              aria-current={active ? "page" : undefined}
              title={t.lang.names[code]}
            >
              {code.toUpperCase()}
            </Link>
          );
        })}
      </div>

      {/* Livello duplicato tagliato via clip-path per continuità spaziale fluida */}
      <div aria-hidden="true" className="cyber-lang-overlay">
        {LOCALES.map((code) => (
          <span key={code} className="cyber-lang-btn cyber-lang-btn-active">
            {code.toUpperCase()}
          </span>
        ))}
      </div>
    </nav>
  );
}
