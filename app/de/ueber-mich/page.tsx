import type { Metadata } from "next";
import { AboutRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("chiSono", "de");

export default function GermanAboutPage() {
  return <AboutRoutePage locale="de" />;
}
