import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { Antonio, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { PostHogProvider } from "@/components/analytics/posthog-provider";
import { CustomScrollbar } from "@/components/cyber/custom-scrollbar";
import { LocaleProvider } from "@/components/i18n/locale-provider";
import { JsonLd } from "@/components/json-ld";
import { ViewTransitionBridge } from "@/components/page-link";
import type { Locale } from "@/lib/i18n";
import {
  graphJsonLd,
  personJsonLd,
  serviceJsonLd,
  websiteJsonLd,
} from "@/lib/site";
import "@/app/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
});

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  weight: ["700"],
});

export function LocaleRootLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${antonio.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <JsonLd
          data={graphJsonLd([
            personJsonLd(locale),
            websiteJsonLd(locale),
            serviceJsonLd(locale),
          ])}
        />
        <PostHogProvider>
          <LocaleProvider initialLocale={locale}>
            <ViewTransitionBridge />
            <CustomScrollbar />
            {children}
          </LocaleProvider>
        </PostHogProvider>
        <Analytics />
      </body>
    </html>
  );
}
