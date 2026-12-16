import type { Metadata } from "next";
import { PartnershipsRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("collaborazioni", "en");

export default function EnglishPartnershipsPage() {
  return <PartnershipsRoutePage locale="en" />;
}
