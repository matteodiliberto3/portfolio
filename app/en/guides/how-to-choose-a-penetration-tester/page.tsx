import type { Metadata } from "next";
import { PentestSelectionGuideRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("sceglierePenetrationTester", "en");

export default function EnHowToChooseAPenetrationTesterPage() {
  return <PentestSelectionGuideRoutePage locale="en" />;
}
