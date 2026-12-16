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
import { ENTITY } from "@/lib/entity";
import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";
import { getCommercialCopy } from "@/lib/i18n/commercial";

export function AboutView({ locale }: { locale: Locale }) {
  const copy = getCommercialCopy(locale);
  const t = getDictionary(locale);
  const c = copy.chiSono;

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
        secondaryLink={{ label: copy.common.explorePtCta, route: "penetrationTesting" }}
        accentColor={PALETTE.red}
        aside={
          <aside
            aria-label={c.summaryCardTitle}
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.borderStrong}`,
              borderTop: `2px solid ${PALETTE.red}`,
              padding: "clamp(20px, 3vw, 28px)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: PALETTE.redText,
              }}
            >
              {c.summaryCardTitle}
            </div>
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: "14px" }}>
              {c.summaryItems.map((item) => (
                <div
                  key={item.label}
                  style={{
                    borderTop: `1px solid ${PALETTE.border}`,
                    paddingTop: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "4px",
                  }}
                >
                  <dt
                    style={{
                      fontFamily: MONO_FONT,
                      fontSize: "11px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: PALETTE.dim,
                    }}
                  >
                    {item.label}
                  </dt>
                  <dd
                    style={{
                      margin: 0,
                      fontFamily: SANS_FONT,
                      fontSize: "14.5px",
                      lineHeight: 1.5,
                      color: PALETTE.inkStrong,
                    }}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        }
      />

      {/* 01 — Missione */}
      <CommercialSection indexLabel="01" title={c.missionHeading} accentColor={PALETTE.red}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "64ch" }}>
          {c.missionParagraphs.map((p, idx) => (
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
        <StatementCallout text={c.missionStatement} accentColor={PALETTE.red} />
      </CommercialSection>

      {/* 02 — Background e indipendenza */}
      <CommercialSection indexLabel="02" title={c.backgroundHeading} accentColor={PALETTE.blue}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {c.backgroundParagraphs.map((p, idx) => (
            <div
              key={idx}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                padding: "24px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: SANS_FONT,
                  fontSize: "15.5px",
                  lineHeight: 1.68,
                  color: PALETTE.ink,
                }}
              >
                {p}
              </p>
            </div>
          ))}
        </div>
      </CommercialSection>

      {/* 03 — Competenze e specializzazioni */}
      <CommercialSection
        indexLabel="03"
        title={c.specializationsHeading}
        accentColor={PALETTE.red}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h3
              style={{
                margin: 0,
                fontFamily: MONO_FONT,
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: PALETTE.redText,
              }}
            >
              {c.primarySpecsTitle}
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "16px",
              }}
            >
              {c.primarySpecs.map((spec) => (
                <article
                  key={spec.title}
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
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: DISPLAY_FONT,
                      fontSize: "1.45rem",
                      lineHeight: 1.1,
                      textTransform: "uppercase",
                      color: PALETTE.inkStrong,
                    }}
                  >
                    {spec.title}
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: SANS_FONT,
                      fontSize: "14.5px",
                      lineHeight: 1.65,
                      color: PALETTE.inkSecondary,
                    }}
                  >
                    {spec.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.border}`,
              padding: "22px 24px",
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
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: PALETTE.muted,
              }}
            >
              {c.secondarySpecsTitle}
            </h3>
            <p
              style={{
                margin: 0,
                fontFamily: SANS_FONT,
                fontSize: "14.5px",
                lineHeight: 1.6,
                color: PALETTE.inkSecondary,
                maxWidth: "66ch",
              }}
            >
              {c.secondarySpecsNote}
            </p>
            <ul
              style={{
                margin: 0,
                paddingLeft: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontFamily: SANS_FONT,
                fontSize: "14.5px",
                lineHeight: 1.55,
                color: PALETTE.ink,
              }}
            >
              {c.secondarySpecs.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </CommercialSection>

      {/* 04 — Formazione e credenziali verificabili */}
      <CommercialSection
        indexLabel="04"
        title={c.educationHeading}
        intro={c.educationIntro}
        accentColor={PALETTE.blue}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.educationItems.map((item) => (
            <article
              key={item.title}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                borderLeft: `2px solid ${PALETTE.blue}`,
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  color: PALETTE.blueText,
                }}
              >
                {item.status}
              </div>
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
                {item.title}
              </h3>
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "12px",
                  color: PALETTE.muted,
                }}
              >
                {item.organization}
              </div>
              <p
                style={{
                  margin: "4px 0 0 0",
                  fontFamily: SANS_FONT,
                  fontSize: "14px",
                  lineHeight: 1.6,
                  color: PALETTE.inkSecondary,
                }}
              >
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </CommercialSection>

      {/* 05 — Progetti ed evidenze */}
      <CommercialSection
        indexLabel="05"
        title={c.evidenceHeading}
        intro={c.evidenceIntro}
        accentColor={PALETTE.enterpriseAccent}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.evidenceItems.map((item) => (
            <article
              key={item.title}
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
                  textTransform: "uppercase",
                  color: PALETTE.dim,
                }}
              >
                {item.label}
              </div>
              <h3
                style={{
                  margin: 0,
                  fontFamily: DISPLAY_FONT,
                  fontSize: "1.35rem",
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
                  lineHeight: 1.62,
                  color: PALETTE.inkSecondary,
                }}
              >
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <p
          style={{
            margin: 0,
            maxWidth: "70ch",
            fontFamily: MONO_FONT,
            fontSize: "12px",
            lineHeight: 1.65,
            color: PALETTE.muted,
          }}
        >
          {c.evidenceDistinctionNote}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px" }}>
          <Link href={getLocalizedPath("metodologia", locale)} className="cyber-home-deep-link">
            {copy.common.exploreMethodCta}
            <ArrowIcon direction="right" />
          </Link>
          <a
            href={ENTITY.profiles.github}
            target="_blank"
            rel="me noopener noreferrer"
            className="cyber-home-deep-link"
          >
            GitHub ↗
          </a>
        </div>
      </CommercialSection>

      {/* 06 — Operatività e profili esterni */}
      <CommercialSection indexLabel="06" title={c.operationsHeading}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {c.operationsItems.map((item) => (
            <div
              key={item.label}
              style={{
                background: PALETTE.surface,
                border: `1px solid ${PALETTE.border}`,
                padding: "20px 22px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              <div
                style={{
                  fontFamily: MONO_FONT,
                  fontSize: "11px",
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  color: PALETTE.dim,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: SANS_FONT,
                  fontSize: "15px",
                  lineHeight: 1.55,
                  color: PALETTE.inkStrong,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            background: PALETTE.surfaceRaised,
            border: `1px solid ${PALETTE.borderStrong}`,
            padding: "22px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px 28px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <h3
              style={{
                margin: 0,
                fontFamily: MONO_FONT,
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: PALETTE.inkStrong,
              }}
            >
              {c.profilesHeading}
            </h3>
            <p
              style={{
                margin: 0,
                fontFamily: SANS_FONT,
                fontSize: "14px",
                color: PALETTE.inkSecondary,
              }}
            >
              {c.profilesIntro}
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <a
              href={ENTITY.profiles.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
              className="cyber-ghost-white"
              style={{ padding: "10px 18px", minHeight: "42px", fontFamily: MONO_FONT, fontSize: "12px" }}
            >
              LinkedIn ↗
            </a>
            <a
              href={ENTITY.profiles.github}
              target="_blank"
              rel="me noopener noreferrer"
              className="cyber-ghost-white"
              style={{ padding: "10px 18px", minHeight: "42px", fontFamily: MONO_FONT, fontSize: "12px" }}
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </CommercialSection>

      <CommercialClosingBand
        locale={locale}
        title={c.closingHeading}
        body={c.closingBody}
        primaryCtaLabel={copy.common.bookCallCta}
        directCallLabel={copy.common.directCallCta}
        relatedLinks={[
          { label: copy.common.explorePtCta, route: "penetrationTesting" },
          { label: copy.common.exploreVaCta, route: "vulnerabilityAssessment" },
          { label: t.footer.selectionGuideLabel, route: "sceglierePenetrationTester" },
          { label: copy.common.explorePartnershipsCta, route: "collaborazioni" },
        ]}
      />

      <SiteFooter locale={locale} />
    </div>
  );
}
