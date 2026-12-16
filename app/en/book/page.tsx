import type { Metadata } from "next";
import { PrenotaRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("prenota", "en");

export default function EnglishBookingPage() {
  return <PrenotaRoutePage locale="en" />;
}
