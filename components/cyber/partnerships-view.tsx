import Link from "next/link";
import { ArrowIcon } from "@/components/cyber/arrow-icon";
import {
  CommercialClosingBand,
  CommercialHero,
  CommercialSection,
  StatementCallout,
} from "@/components/cyber/commercial-primitives";
import { SiteFooter } from "@/components/cyber/site-footer";
import { DISPLAY_FONT, MONO_FONT, PALETTE, SANS_FONT } from "@/components/cyber/tokens";
import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getCommercialCopy } from "@/lib/i18n/commercial";

export function PartnershipsView({ locale }: { locale: Locale }) {
  const copy = getCommercialCopy(locale);
  const t = getDictionary(locale);
  const c = copy.collaborazioni;

  return (
    <div style={{ background: PALETTE.bg, color: PALETTE.ink, overflowX: "clip" }}>
      <CommercialHero
        locale={locale}
        homeLabel={copy.common.homeBreadcrumb}
        breadcrumbLabel={c.breadcrumb}
        eyebrow={c.eyebrow}
        title={c.h1}
        lead={c.lead}
        primaryCtaLabel={c.partnerCta}
        secondaryLink={{ label: copy.common.explorePtCta, route: "penetrationTesting" }}
        accentColor={PALETTE.red}
      />

      {/* 01 — Indipendenza tecnica */}
      <CommercialSection
        indexLabel="01"
        title={c.independenceHeading}
        accentColor={PALETTE.red}
      >
        <StatementCallout text={c.independenceStatement} accentColor={PALETTE.red} />
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "64ch" }}>
          {c.independenceParagraphs.map((p, idx) => (
            <p
              key={idx}
              style={{
                margin: 0,
                fontFamily: SANS_FONT,
                fontSize: "16px",
                lineHeight: 1.68,
                color: PALETTE.ink,
              }}
            >
              {p}
            </p>
          ))}
        </div>
      </CommercialSection>

      {/* 02 — Con chi collaboro (5 profili partner) */}
      <CommercialSection
        indexLabel="02"
        title={c.partnersHeading}
        intro={c.partnersIntro}
        accentColor={PALETTE.blue}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          {c.partners.map((partner) => (
            <article
              key={partner.code}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.borderStrong}`,
                borderTop: `2px solid ${PALETTE.blue}`,
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div
                  style={{
                    fontFamily: MONO_FONT,
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: PALETTE.blueText,
                  }}
                >
                  {partner.code} · {partner.role}
                </div>
                <h3
                  style={{
                    margin: 0,
                    fontFamily: DISPLAY_FONT,
                    fontSize: "1.45rem",
                    lineHeight: 1.1,
                    textTransform: "uppercase",
                    color: PALETTE.inkStrong,
                  }}
                >
                  {partner.headline}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontFamily: SANS_FONT,
                    fontSize: "14.5px",
                    lineHeight: 1.62,
                    color: PALETTE.inkSecondary,
                  }}
                >
                  {partner.detail}
                </p>
              </div>
              <div
                style={{
                  borderTop: `1px solid ${PALETTE.border}`,
                  paddingTop: "12px",
                  fontFamily: SANS_FONT,
                  fontSize: "13.5px",
                  fontWeight: 600,
                  lineHeight: 1.5,
                  color: PALETTE.inkStrong,
                }}
              >
                {partner.outcome}
              </div>
            </article>
          ))}
        </div>
      </CommercialSection>

      {/* 03 — Modalità operative, cliente finale e riservatezza */}
      <CommercialSection
        indexLabel="03"
        title={c.workflowHeading}
        intro={c.workflowIntro}
        accentColor={PALETTE.enterpriseAccent}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.workflowPillars.map((pillar) => (
            <article
              key={pillar.title}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                borderLeft: `2px solid ${PALETTE.red}`,
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "16px",
                  fontWeight: 700,
                  lineHeight: 1.38,
                  color: PALETTE.inkStrong,
                }}
              >
                {pillar.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "14.5px",
                  lineHeight: 1.62,
                  color: PALETTE.inkSecondary,
                }}
              >
                {pillar.detail}
              </p>
            </article>
          ))}
        </div>
      </CommercialSection>

      {/* 04 — Servizi integrabili */}
      <CommercialSection indexLabel="04" title={c.servicesHeading} intro={c.servicesIntro}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "16px",
          }}
        >
          <div
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.borderStrong}`,
              borderTop: `2px solid ${PALETTE.red}`,
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: "1.6rem",
                  textTransform: "uppercase",
                  color: PALETTE.inkStrong,
                }}
              >
                {copy.penetrationTesting.h1}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "14.5px",
                  lineHeight: 1.62,
                  color: PALETTE.inkSecondary,
                }}
              >
                {copy.penetrationTesting.lead}
              </p>
            </div>
            <div>
              <Link
                href={getLocalizedPath("penetrationTesting", locale)}
                className="cyber-home-deep-link"
              >
                {copy.common.explorePtCta}
                <ArrowIcon direction="right" />
              </Link>
            </div>
          </div>

          <div
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.borderStrong}`,
              borderTop: `2px solid ${PALETTE.blue}`,
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h3
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: "1.6rem",
                  textTransform: "uppercase",
                  color: PALETTE.inkStrong,
                }}
              >
                {copy.vulnerabilityAssessment.h1}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "14.5px",
                  lineHeight: 1.62,
                  color: PALETTE.inkSecondary,
                }}
              >
                {copy.vulnerabilityAssessment.lead}
              </p>
            </div>
            <div>
              <Link
                href={getLocalizedPath("vulnerabilityAssessment", locale)}
                className="cyber-home-deep-link"
              >
                {copy.common.exploreVaCta}
                <ArrowIcon direction="right" />
              </Link>
            </div>
          </div>
        </div>
      </CommercialSection>

      <CommercialClosingBand
        locale={locale}
        title={c.closingHeading}
        body={c.closingBody}
        primaryCtaLabel={c.partnerCta}
        directCallLabel={copy.common.directCallCta}
        relatedLinks={[
          { label: copy.common.explorePtCta, route: "penetrationTesting" },
          { label: copy.common.exploreVaCta, route: "vulnerabilityAssessment" },
          { label: t.footer.selectionGuideLabel, route: "sceglierePenetrationTester" },
          { label: copy.common.exploreAboutCta, route: "chiSono" },
        ]}
      />

      <SiteFooter locale={locale} />
    </div>
  );
}
