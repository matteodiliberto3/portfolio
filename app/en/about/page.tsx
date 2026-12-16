import type { Metadata } from "next";
import { AboutRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("chiSono", "en");

export default function EnglishAboutPage() {
  return <AboutRoutePage locale="en" />;
}
