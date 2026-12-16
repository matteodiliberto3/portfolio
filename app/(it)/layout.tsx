import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LocaleRootLayout } from "@/components/i18n/locale-root-layout";
import { buildLocaleLayoutMetadata } from "@/lib/site";

export const metadata: Metadata = buildLocaleLayoutMetadata("it");

export const viewport = {
  themeColor: "#010101",
};

export default function ItalianRootLayout({ children }: { children: ReactNode }) {
  return <LocaleRootLayout locale="it">{children}</LocaleRootLayout>;
}
