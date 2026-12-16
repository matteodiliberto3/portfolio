import type { Metadata } from "next";
import { PerChiRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("perChi", "en");

export default function EnglishTargetContextsPage() {
  return <PerChiRoutePage />;
}
