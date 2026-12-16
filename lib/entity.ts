import type { Locale } from "@/lib/i18n/config";

/**
 * Single Source of Truth for Matteo Di Liberto's professional entity.
 * Consumed by JSON-LD, page metadata, Open Graph, llms.txt, and visible UI copy.
 */
export const ENTITY = {
  name: "Matteo Di Liberto",
  brandUpper: "MATTEO DI LIBERTO",
  url: "https://matteodiliberto.it",
  portraitPath: "/portrait.jpg",
  phoneHref: "tel:+393711500055",
  phoneDisplay: "+39 371 150 0055",
  profiles: {
    linkedin: "https://it.linkedin.com/in/matteo-di-liberto-567441204",
    github: "https://github.com/matteodiliberto3",
  },
  sameAs: [
    "https://it.linkedin.com/in/matteo-di-liberto-567441204",
    "https://github.com/matteodiliberto3",
  ] as const,
  address: {
    locality: "Varese",
    region: "Lombardia",
    countryCode: "IT",
  },
  knowsAbout: [
    "Offensive Cybersecurity",
    "Ethical Hacking",
    "Penetration Testing",
    "Vulnerability Assessment",
    "Web Application Security",
    "API Security",
    "Network Security",
    "Software Development",
    "Networking",
    "Web Technologies",
  ] as const,
  localized: {
    it: {
      role: "Consulente indipendente in cybersecurity offensiva",
      jobTitle: "Offensive Security Consultant",
      tagline: "Ethical Hacking · Penetration Testing · Vulnerability Assessment",
      shortDescription:
        "Consulente indipendente in cybersecurity offensiva: Ethical Hacking, Penetration Testing e Vulnerability Assessment per aziende a Gallarate, Varese, Milano e in Lombardia.",
      siteTitleDefault: "Matteo Di Liberto — Offensive Security Consultant & Penetration Testing",
      siteTitleTemplate: "%s — Matteo Di Liberto",
      areaServedLabel: "Gallarate · Varese · Milano · Lombardia",
      areaServed: [
        { type: "City", name: "Gallarate" },
        { type: "City", name: "Varese" },
        { type: "City", name: "Milano" },
        { type: "AdministrativeArea", name: "Lombardia" },
        { type: "Country", name: "Italia" },
      ] as const,
      countryName: "Italia",
      ogAlt:
        "Matteo Di Liberto — Consulente indipendente in cybersecurity offensiva: Ethical Hacking, Penetration Testing e Vulnerability Assessment",
    },
    en: {
      role: "Independent Offensive Security Consultant",
      jobTitle: "Independent Offensive Security Consultant",
      tagline: "Ethical Hacking · Penetration Testing · Vulnerability Assessment",
      shortDescription:
        "Independent Offensive Security Consultant specializing in Ethical Hacking, Penetration Testing, and Vulnerability Assessment for organizations in Varese, Milan, Lombardy, Italy, and internationally.",
      siteTitleDefault: "Matteo Di Liberto — Independent Offensive Security Consultant",
      siteTitleTemplate: "%s — Matteo Di Liberto",
      areaServedLabel: "Gallarate · Varese · Milan · Lombardy · Italy",
      areaServed: [
        { type: "City", name: "Gallarate" },
        { type: "City", name: "Varese" },
        { type: "City", name: "Milan" },
        { type: "AdministrativeArea", name: "Lombardy" },
        { type: "Country", name: "Italy" },
      ] as const,
      countryName: "Italy",
      ogAlt:
        "Matteo Di Liberto — Independent Offensive Security Consultant: Ethical Hacking, Penetration Testing, and Vulnerability Assessment",
    },
    de: {
      role: "Unabhängiger Berater für offensive IT-Sicherheit",
      jobTitle: "Unabhängiger Berater für offensive IT-Sicherheit",
      tagline: "Ethical Hacking · Penetrationstests · Schwachstellenanalysen",
      shortDescription:
        "Unabhängiger Berater für offensive IT-Sicherheit: Ethical Hacking, Penetrationstests und Schwachstellenanalysen für Unternehmen in Gallarate, Varese, Mailand, der Lombardei und international.",
      siteTitleDefault: "Matteo Di Liberto — Berater für offensive IT-Sicherheit & Penetrationstests",
      siteTitleTemplate: "%s — Matteo Di Liberto",
      areaServedLabel: "Gallarate · Varese · Mailand · Lombardei · Italien",
      areaServed: [
        { type: "City", name: "Gallarate" },
        { type: "City", name: "Varese" },
        { type: "City", name: "Mailand" },
        { type: "AdministrativeArea", name: "Lombardei" },
        { type: "Country", name: "Italien" },
      ] as const,
      countryName: "Italien",
      ogAlt:
        "Matteo Di Liberto — Unabhängiger Berater für offensive IT-Sicherheit: Ethical Hacking, Penetrationstests und Schwachstellenanalysen",
    },
  },
} as const;

export function getLocalizedEntity(locale: Locale) {
  return ENTITY.localized[locale];
}
