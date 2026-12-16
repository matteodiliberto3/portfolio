import type { Metadata } from "next";
import { AboutRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("chiSono", "it");

export default function ChiSonoPage() {
  return <AboutRoutePage locale="it" />;
}
