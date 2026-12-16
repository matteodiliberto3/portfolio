import type { MetadataRoute } from "next";
import {
  getAllPublicEntries,
  getRouteAlternates,
  ROUTE_SITEMAP_META,
} from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return getAllPublicEntries().map(({ route, locale, url }) => {
    const alternates = getRouteAlternates(route, locale);
    const meta = ROUTE_SITEMAP_META[route];

    return {
      url,
      lastModified,
      changeFrequency: meta.changeFrequency,
      priority: meta.priority,
      alternates: {
        languages: alternates.languages,
      },
    };
  });
}
