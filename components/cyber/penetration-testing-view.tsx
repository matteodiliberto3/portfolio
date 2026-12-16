import Link from "next/link";
import { ArrowIcon } from "@/components/cyber/arrow-icon";
import {
  CommercialClosingBand,
  CommercialHero,
  CommercialSection,
  ComparisonMatrix,
  FaqSection,
  StatementCallout,
} from "@/components/cyber/commercial-primitives";
import { SiteFooter } from "@/components/cyber/site-footer";
import { DISPLAY_FONT, MONO_FONT, PALETTE, SANS_FONT } from "@/components/cyber/tokens";
import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getCommercialCopy } from "@/lib/i18n/commercial";

export function PenetrationTestingView({ locale }: { locale: Locale }) {
  const copy = getCommercialCopy(locale);
  const t = getDictionary(locale);
  const c = copy.penetrationTesting;

  return (
    <div style={{ background: PALETTE.bg, color: PALETTE.ink, overflowX: "clip" }}>
      <CommercialHero
        locale={locale}
        homeLabel={copy.common.homeBreadcrumb}
        breadcrumbLabel={c.breadcrumb}
        eyebrow={c.eyebrow}
        title={c.h1}
        lead={c.lead}
        primaryCtaLabel={copy.common.bookCallCta}
        secondaryLink={{ label: copy.common.exploreVaCta, route: "vulnerabilityAssessment" }}
        accentColor={PALETTE.red}
      />

      {/* 01 — Scoprire le vulnerabilità prima di un attaccante */}
      <CommercialSection indexLabel="01" title={c.problemHeading} accentColor={PALETTE.red}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "64ch" }}>
          {c.problemParagraphs.map((p, idx) => (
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
        <StatementCallout text={c.problemStatement} accentColor={PALETTE.red} />
      </CommercialSection>

      {/* 02 — Che cosa viene verificato */}
      <CommercialSection
        indexLabel="02"
        title={c.scopeHeading}
        intro={c.scopeIntro}
        accentColor={PALETTE.red}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.scopeItems.map((item) => (
            <article
              key={item.code}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.borderStrong}`,
                borderTop: `2px solid ${PALETTE.red}`,
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: PALETTE.redText,
                }}
              >
                {item.code}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: "1.4rem",
                  lineHeight: 1.1,
                  textTransform: "uppercase",
                  color: PALETTE.inkStrong,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "14.5px",
                  lineHeight: 1.65,
                  color: PALETTE.inkSecondary,
                }}
              >
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </CommercialSection>

      {/* 03 — Quando è necessario */}
      <CommercialSection indexLabel="03" title={c.whenHeading} accentColor={PALETTE.blue}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.whenItems.map((item) => (
            <article
              key={item.trigger}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                borderLeft: `2px solid ${PALETTE.blue}`,
                padding: "20px 22px",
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
                {item.trigger}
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
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </CommercialSection>

      {/* 04 — Come viene condotto */}
      <CommercialSection
        indexLabel="04"
        title={c.processHeading}
        intro={c.processIntro}
        accentColor={PALETTE.red}
      >
        <ol
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.processSteps.map((step) => (
            <li
              key={step.step}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: PALETTE.dim,
                }}
              >
                {step.step}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "16.5px",
                  fontWeight: 700,
                  lineHeight: 1.35,
                  color: PALETTE.inkStrong,
                }}
              >
                {step.title}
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
                {step.detail}
              </p>
            </li>
          ))}
        </ol>

        <div>
          <Link href={getLocalizedPath("metodologia", locale)} className="cyber-home-deep-link">
            {copy.common.exploreMethodCta}
            <ArrowIcon direction="right" />
          </Link>
        </div>
      </CommercialSection>

      {/* 05 — Che cosa riceve l'azienda */}
      <CommercialSection
        indexLabel="05"
        title={c.deliverablesHeading}
        intro={c.deliverablesIntro}
        accentColor={PALETTE.enterpriseAccent}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.deliverables.map((item) => (
            <article
              key={item.title}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.borderStrong}`,
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  color: PALETTE.redText,
                }}
              >
                {item.audience}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: "1.4rem",
                  lineHeight: 1.12,
                  textTransform: "uppercase",
                  color: PALETTE.inkStrong,
                }}
              >
                {item.title}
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
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </CommercialSection>

      {/* 06 — Perimetro, condizioni e variabili del preventivo */}
      <CommercialSection indexLabel="06" title={c.pricingHeading} intro={c.pricingIntro}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "16px",
          }}
        >
          <div
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.border}`,
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: MONO_FONT,
                fontSize: "12px",
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: PALETTE.inkStrong,
              }}
            >
              {c.limitsTitle}
            </h3>
            <ul
              style={{
                margin: 0,
                paddingLeft: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontFamily: SANS_FONT,
                fontSize: "14.5px",
                lineHeight: 1.6,
                color: PALETTE.inkSecondary,
              }}
            >
              {c.limitsItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.border}`,
              borderTop: `2px solid ${PALETTE.red}`,
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: MONO_FONT,
                fontSize: "12px",
                letterSpacing: "0.09em",
                textTransform: "uppercase",
                color: PALETTE.redText,
              }}
            >
              {c.variablesTitle}
            </h3>
            <ul
              style={{
                margin: 0,
                paddingLeft: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontFamily: SANS_FONT,
                fontSize: "14.5px",
                lineHeight: 1.6,
                color: PALETTE.ink,
              }}
            >
              {c.variablesItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <Link
            href={getLocalizedPath("sceglierePenetrationTester", locale)}
            className="cyber-home-deep-link"
          >
            {t.footer.selectionGuideLabel}
            <ArrowIcon direction="right" />
          </Link>
        </div>
      </CommercialSection>

      {/* 07 — Confronto VA vs PT */}
      <CommercialSection
        indexLabel="07"
        title={c.comparisonHeading}
        intro={c.comparisonIntro}
        accentColor={PALETTE.blue}
      >
        <ComparisonMatrix
          rows={copy.comparisonRows}
          dimensionLabel={copy.common.dimensionColumnLabel}
          vaLabel={copy.common.vaColumnLabel}
          ptLabel={copy.common.ptColumnLabel}
          highlightColumn="pt"
          siblingLink={{
            href: getLocalizedPath("vulnerabilityAssessment", locale),
            label: copy.common.exploreVaCta,
          }}
        />
      </CommercialSection>

      {/* 08 — FAQ */}
      <FaqSection indexLabel="08" title={c.faqHeading} faqs={c.faqs} />

      <CommercialClosingBand
        locale={locale}
        title={c.closingHeading}
        body={c.closingBody}
        primaryCtaLabel={copy.common.bookCallCta}
        directCallLabel={copy.common.directCallCta}
        relatedLinks={[
          { label: copy.common.exploreVaCta, route: "vulnerabilityAssessment" },
          { label: t.footer.selectionGuideLabel, route: "sceglierePenetrationTester" },
          { label: copy.common.explorePartnershipsCta, route: "collaborazioni" },
          { label: copy.common.exploreAboutCta, route: "chiSono" },
        ]}
      />

      <SiteFooter locale={locale} />
    </div>
  );
}
