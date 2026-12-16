import { Booking } from "@/components/booking/booking";
import { BookingTopBar } from "@/components/booking/booking-topbar";
import { AboutView } from "@/components/cyber/about-view";
import { MethodologyView } from "@/components/cyber/methodology-view";
import { PartnershipsView } from "@/components/cyber/partnerships-view";
import { PenetrationTestingView } from "@/components/cyber/penetration-testing-view";
import { PentestSelectionGuideView } from "@/components/cyber/pentest-selection-guide-view";
import { SiteHeader } from "@/components/cyber/site-header";
import { TargetContextsView } from "@/components/cyber/target-contexts-view";
import { VulnerabilityAssessmentView } from "@/components/cyber/vulnerability-assessment-view";
import { JsonLd } from "@/components/json-ld";
import { LaraconCybersecSite } from "@/components/laboratorio/laracon-cybersec-site";
import { getAbsoluteLocalizedUrl, getDictionary, type Locale } from "@/lib/i18n";
import { getCommercialCopy } from "@/lib/i18n/commercial";
import {
  CR001_ALL_CITATIONS,
  CR001_MODIFIED_DATE,
  CR001_PUBLISHED_DATE,
  getPentestSelectionGuideCopy,
} from "@/lib/i18n/guides/pentest-selection";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  graphJsonLd,
  profilePageJsonLd,
  serviceDetailJsonLd,
} from "@/lib/site";

export function HomeRoutePage() {
  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <SiteHeader active="home" hideOnScrollMiddle />
      <LaraconCybersecSite />
    </main>
  );
}

export function PerChiRoutePage() {
  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <SiteHeader active="per-chi" />
      <TargetContextsView />
    </main>
  );
}

export function MetodologiaRoutePage() {
  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <SiteHeader active="metodologia" />
      <MethodologyView />
    </main>
  );
}

export function PrenotaRoutePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <main className="bk-page">
      <BookingTopBar />

      <div className="bk-shell">
        <h1 className="sr-only">{t.booking.pageTitle}</h1>

        <div className="bk-enter">
          <Booking />
        </div>
      </div>
    </main>
  );
}

export function AboutRoutePage({ locale }: { locale: Locale }) {
  const commercial = getCommercialCopy(locale);

  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <JsonLd
        data={graphJsonLd([
          profilePageJsonLd(locale),
          breadcrumbJsonLd([
            {
              name: commercial.common.homeBreadcrumb,
              url: getAbsoluteLocalizedUrl("home", locale),
            },
            {
              name: commercial.chiSono.breadcrumb,
              url: getAbsoluteLocalizedUrl("chiSono", locale),
            },
          ]),
        ])}
      />
      <SiteHeader active="chi-sono" />
      <AboutView locale={locale} />
    </main>
  );
}

export function PenetrationTestingRoutePage({ locale }: { locale: Locale }) {
  const commercial = getCommercialCopy(locale);

  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <JsonLd
        data={graphJsonLd([
          serviceDetailJsonLd("penetrationTesting", locale, "Penetration Testing", [
            "SMEs",
            "Software Houses",
            "Startups",
            "Enterprises",
          ]),
          breadcrumbJsonLd([
            {
              name: commercial.common.homeBreadcrumb,
              url: getAbsoluteLocalizedUrl("home", locale),
            },
            {
              name: commercial.penetrationTesting.breadcrumb,
              url: getAbsoluteLocalizedUrl("penetrationTesting", locale),
            },
          ]),
        ])}
      />
      <SiteHeader active="servizi" />
      <PenetrationTestingView locale={locale} />
    </main>
  );
}

export function VulnerabilityAssessmentRoutePage({ locale }: { locale: Locale }) {
  const commercial = getCommercialCopy(locale);

  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <JsonLd
        data={graphJsonLd([
          serviceDetailJsonLd("vulnerabilityAssessment", locale, "Vulnerability Assessment", [
            "SMEs",
            "IT Teams",
            "Software Houses",
            "Enterprises",
          ]),
          breadcrumbJsonLd([
            {
              name: commercial.common.homeBreadcrumb,
              url: getAbsoluteLocalizedUrl("home", locale),
            },
            {
              name: commercial.vulnerabilityAssessment.breadcrumb,
              url: getAbsoluteLocalizedUrl("vulnerabilityAssessment", locale),
            },
          ]),
        ])}
      />
      <SiteHeader active="servizi" />
      <VulnerabilityAssessmentView locale={locale} />
    </main>
  );
}

export function PartnershipsRoutePage({ locale }: { locale: Locale }) {
  const commercial = getCommercialCopy(locale);

  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <JsonLd
        data={graphJsonLd([
          serviceDetailJsonLd(
            "collaborazioni",
            locale,
            "Independent Offensive Security Partnerships",
            ["MSPs", "IT Providers", "Software Houses", "Law Firms", "GDPR Consultants"],
          ),
          breadcrumbJsonLd([
            {
              name: commercial.common.homeBreadcrumb,
              url: getAbsoluteLocalizedUrl("home", locale),
            },
            {
              name: commercial.collaborazioni.breadcrumb,
              url: getAbsoluteLocalizedUrl("collaborazioni", locale),
            },
          ]),
        ])}
      />
      <SiteHeader active="collaborazioni" />
      <PartnershipsView locale={locale} />
    </main>
  );
}

export function PentestSelectionGuideRoutePage({ locale }: { locale: Locale }) {
  const commercial = getCommercialCopy(locale);
  const guide = getPentestSelectionGuideCopy(locale);
  const t = getDictionary(locale);

  return (
    <main
      id="top"
      style={{
        minHeight: "100vh",
        background: "#010101",
        color: "#C8C7C9",
        fontFamily: "var(--font-geist-mono), monospace",
      }}
    >
      <JsonLd
        data={graphJsonLd([
          articleJsonLd({
            route: "sceglierePenetrationTester",
            locale,
            headline: guide.h1,
            description: t.metadata.pages.sceglierePenetrationTester.description,
            datePublished: CR001_PUBLISHED_DATE,
            dateModified: CR001_MODIFIED_DATE,
            citations: CR001_ALL_CITATIONS,
          }),
          breadcrumbJsonLd([
            {
              name: commercial.common.homeBreadcrumb,
              url: getAbsoluteLocalizedUrl("home", locale),
            },
            {
              name: guide.breadcrumb,
              url: getAbsoluteLocalizedUrl("sceglierePenetrationTester", locale),
            },
          ]),
        ])}
      />
      <SiteHeader active="servizi" />
      <PentestSelectionGuideView locale={locale} />
    </main>
  );
}
