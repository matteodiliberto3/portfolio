import type { Metadata } from "next";
import { VulnerabilityAssessmentRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("vulnerabilityAssessment", "de");

export default function GermanVulnerabilityAssessmentPage() {
  return <VulnerabilityAssessmentRoutePage locale="de" />;
}
