import type { Metadata } from "next";
import { ENTITY, getLocalizedEntity } from "@/lib/entity";
import {
  getAbsoluteLocalizedUrl,
  getDictionary,
  getRouteAlternates,
  INTL_LOCALE,
  LOCALES,
  OG_LOCALE,
  type Locale,
  type RouteKey,
} from "@/lib/i18n";

/** Canonical origin. www redirects here. */
export const siteUrl = ENTITY.url;

export const siteName = ENTITY.name;

export const siteDescription = ENTITY.localized.it.shortDescription;

export const githubUrl = ENTITY.profiles.github;

export const linkedinUrl = ENTITY.profiles.linkedin;

export const jobTitle = ENTITY.localized.it.jobTitle;

export const faqs = getDictionary("it").jsonLd.faqs;

export function absoluteUrl(path = "/") {
  if (path === "/") return siteUrl;
  return new URL(path, siteUrl).toString();
}

const indexable = process.env.VERCEL_ENV !== "preview";

export function buildLocaleLayoutMetadata(locale: Locale): Metadata {
  const entity = getLocalizedEntity(locale);
  const alternateOgLocales = LOCALES.filter((code) => code !== locale).map(
    (code) => OG_LOCALE[code],
  );

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: entity.siteTitleDefault,
      template: entity.siteTitleTemplate,
    },
    description: entity.shortDescription,
    applicationName: ENTITY.name,
    authors: [{ name: ENTITY.name, url: siteUrl }],
    creator: ENTITY.name,
    category: "cybersecurity",
    robots: indexable
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: alternateOgLocales,
      url: getAbsoluteLocalizedUrl("home", locale),
      siteName: ENTITY.name,
      title: entity.siteTitleDefault,
      description: entity.shortDescription,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: entity.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entity.siteTitleDefault,
      description: entity.shortDescription,
      images: [
        {
          url: absoluteUrl("/twitter-image"),
          alt: entity.ogAlt,
        },
      ],
    },
  };
}

export function buildPageMetadata(route: RouteKey, locale: Locale): Metadata {
  const t = getDictionary(locale);
  const entity = getLocalizedEntity(locale);
  const alternates = getRouteAlternates(route, locale);
  const pageUrl = alternates.canonical;
  const alternateOgLocales = LOCALES.filter((code) => code !== locale).map(
    (code) => OG_LOCALE[code],
  );

  const pageMeta = t.metadata.pages[route];
  const ogDescription =
    route === "perChi" ? t.metadata.pages.perChi.ogDescription : pageMeta.description;
  const useAbsoluteTitle = route === "home" || route === "sceglierePenetrationTester";
  const ogTitle = useAbsoluteTitle
    ? pageMeta.title
    : `${pageMeta.title} — ${ENTITY.name}`;

  return {
    title: useAbsoluteTitle ? { absolute: pageMeta.title } : pageMeta.title,
    description: pageMeta.description,
    alternates,
    openGraph: {
      type: route === "sceglierePenetrationTester" ? "article" : "website",
      locale: OG_LOCALE[locale],
      alternateLocale: alternateOgLocales,
      siteName: ENTITY.name,
      url: pageUrl,
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: entity.ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [
        {
          url: absoluteUrl("/twitter-image"),
          alt: entity.ogAlt,
        },
      ],
    },
  };
}

export function personJsonLd(locale: Locale = "it") {
  const entity = getLocalizedEntity(locale);
  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: ENTITY.name,
    url: getAbsoluteLocalizedUrl("home", locale),
    image: absoluteUrl(ENTITY.portraitPath),
    jobTitle: entity.jobTitle,
    description: entity.shortDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: ENTITY.address.locality,
      addressRegion: ENTITY.address.region,
      addressCountry: ENTITY.address.countryCode,
    },
    sameAs: [...ENTITY.sameAs],
    knowsAbout: [...ENTITY.knowsAbout],
  };
}

export function websiteJsonLd(locale: Locale = "it") {
  const t = getDictionary(locale);
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: getAbsoluteLocalizedUrl("home", locale),
    name: ENTITY.name,
    description: t.jsonLd.websiteDescription,
    inLanguage: INTL_LOCALE[locale],
    publisher: { "@id": `${siteUrl}/#person` },
  };
}

export function serviceJsonLd(locale: Locale = "it") {
  const t = getDictionary(locale);
  const entity = getLocalizedEntity(locale);
  return {
    "@type": "ProfessionalService",
    "@id": `${siteUrl}/#service`,
    name: ENTITY.name,
    url: getAbsoluteLocalizedUrl("home", locale),
    image: absoluteUrl(ENTITY.portraitPath),
    description: t.jsonLd.serviceDescription,
    areaServed: entity.areaServed.map((area) => ({
      "@type": area.type,
      name: area.name,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: ENTITY.address.locality,
      addressRegion: ENTITY.address.region,
      addressCountry: ENTITY.address.countryCode,
    },
    founder: { "@id": `${siteUrl}/#person` },
    makesOffer: t.jsonLd.offers.map((offer) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: offer.name,
        description: offer.description,
      },
    })),
  };
}

export function faqJsonLd(locale: Locale = "it") {
  const t = getDictionary(locale);
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    mainEntity: t.jsonLd.faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; url: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function profilePageJsonLd(locale: Locale = "it") {
  const t = getDictionary(locale);
  const url = getAbsoluteLocalizedUrl("chiSono", locale);
  return {
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    inLanguage: INTL_LOCALE[locale],
    name: t.metadata.pages.chiSono.title,
    description: t.metadata.pages.chiSono.description,
    mainEntity: { "@id": `${siteUrl}/#person` },
    isPartOf: { "@id": `${siteUrl}/#website` },
  };
}

export function serviceDetailJsonLd(
  route: "penetrationTesting" | "vulnerabilityAssessment" | "collaborazioni",
  locale: Locale = "it",
  serviceType: string,
  audienceTypes: readonly string[],
) {
  const t = getDictionary(locale);
  const entity = getLocalizedEntity(locale);
  const url = getAbsoluteLocalizedUrl(route, locale);
  const page = t.metadata.pages[route];

  return {
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: page.title,
    serviceType,
    description: page.description,
    provider: { "@id": `${siteUrl}/#person` },
    areaServed: entity.areaServed.map((area) => ({
      "@type": area.type,
      name: area.name,
    })),
    audience: {
      "@type": "BusinessAudience",
      audienceType: audienceTypes.join(", "),
    },
  };
}

export function articleJsonLd(params: {
  route: RouteKey;
  locale: Locale;
  headline: string;
  description: string;
  datePublished: string;
  dateModified: string;
  citations: readonly string[];
}) {
  const url = getAbsoluteLocalizedUrl(params.route, params.locale);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    inLanguage: INTL_LOCALE[params.locale],
    headline: params.headline,
    description: params.description,
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    author: { "@id": `${siteUrl}/#person` },
    publisher: { "@id": `${siteUrl}/#person` },
    isPartOf: { "@id": `${siteUrl}/#website` },
    citation: [...params.citations],
  };
}

export function graphJsonLd(nodes: object[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
