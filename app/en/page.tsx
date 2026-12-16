import type { Metadata } from "next";
import { HomeRoutePage } from "@/components/pages/route-pages";
import { buildPageMetadata } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata("home", "en");

export default function EnglishHomePage() {
  return <HomeRoutePage />;
}
