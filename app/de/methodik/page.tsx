import type { Metadata } from "next";
import { MetodologiaRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("metodologia", "de");

export default function GermanMethodologyPage() {
  return <MetodologiaRoutePage />;
}
