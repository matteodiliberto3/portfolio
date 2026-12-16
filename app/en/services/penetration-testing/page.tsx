import type { Metadata } from "next";
import { PenetrationTestingRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("penetrationTesting", "en");

export default function EnglishPenetrationTestingPage() {
  return <PenetrationTestingRoutePage locale="en" />;
}
