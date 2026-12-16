import type { Metadata } from "next";
import { PenetrationTestingRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("penetrationTesting", "it");

export default function PenetrationTestingPage() {
  return <PenetrationTestingRoutePage locale="it" />;
}
