"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useI18n } from "@/components/i18n/locale-provider";
import { getLocalizedPath } from "@/lib/i18n";

/** Marks the bar hidden before the next page paints, and skips the smooth hash scroll. */
export function BackHome({ className, children }: { className?: string; children: ReactNode }) {
  const { locale } = useI18n();
  return (
    <Link
      className={className}
      href={getLocalizedPath("home", locale)}
      onClick={() => {
        const html = document.documentElement;
        html.dataset.navAway = "";
        html.dataset.scrollBehavior = "auto";
        html.style.scrollBehavior = "auto";
      }}
    >
      {children}
    </Link>
  );
}
