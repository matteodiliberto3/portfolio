import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/cyber/arrow-icon";
import { DISPLAY_FONT, MONO_FONT, PALETTE, SANS_FONT } from "@/components/cyber/tokens";
import { ENTITY } from "@/lib/entity";
import { getLocalizedPath, type Locale, type RouteKey } from "@/lib/i18n";
import type { ComparisonRow, FaqEntry } from "@/lib/i18n/commercial";

export function CommercialBreadcrumb({
  locale,
  homeLabel,
  currentLabel,
}: {
  locale: Locale;
  homeLabel: string;
  currentLabel: string;
}) {
  return (
    <nav aria-label="Breadcrumb" style={{ marginBottom: "20px" }}>
      <ol
        style={{
          margin: 0,
          padding: 0,
          listStyle: "none",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "8px",
          fontFamily: MONO_FONT,
          fontSize: "11px",
          letterSpacing: "0.09em",
          textTransform: "uppercase",
          color: PALETTE.dim,
        }}
      >
        <li>
          <Link
            href={getLocalizedPath("home", locale)}
            style={{ color: PALETTE.muted, textDecoration: "none" }}
          >
            {homeLabel}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" style={{ color: PALETTE.inkStrong }}>
          {currentLabel}
        </li>
      </ol>
    </nav>
  );
}

export function CommercialHero({
  locale,
  homeLabel,
  breadcrumbLabel,
  eyebrow,
  title,
  lead,
  primaryCtaLabel,
  secondaryLink,
  accentColor = PALETTE.red,
  aside,
}: {
  locale: Locale;
  homeLabel: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  primaryCtaLabel: string;
  secondaryLink?: { label: string; route: RouteKey };
  accentColor?: string;
  aside?: ReactNode;
}) {
  return (
    <section
      data-scroll-accent={accentColor}
      style={{
        borderBottom: `1px solid ${PALETTE.border}`,
        padding: "clamp(48px, 7vw, 92px) clamp(20px, 4vw, 48px)",
        background: PALETTE.bg,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          width: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: aside ? "repeat(auto-fit, minmax(290px, 1fr))" : "minmax(0, 1fr)",
          gap: "clamp(28px, 4.5vw, 56px)",
          alignItems: "end",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "68ch" }}>
          <CommercialBreadcrumb
            locale={locale}
            homeLabel={homeLabel}
            currentLabel={breadcrumbLabel}
          />

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              fontFamily: MONO_FONT,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: accentColor === PALETTE.red ? PALETTE.redText : PALETTE.blueText,
              marginBottom: "14px",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "20px",
                height: "2px",
                background: accentColor,
                flexShrink: 0,
              }}
            />
            {eyebrow}
          </div>

          <h1
            style={{
              margin: 0,
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: "clamp(2.85rem, 6.2vw, 5.4rem)",
              lineHeight: 1.04,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: PALETTE.inkStrong,
            }}
          >
            {title}
          </h1>

          <p
            style={{
              margin: "22px 0 0 0",
              maxWidth: "60ch",
              fontFamily: SANS_FONT,
              fontSize: "clamp(16px, 1.5vw, 19px)",
              lineHeight: 1.62,
              color: PALETTE.inkSecondary,
            }}
          >
            {lead}
          </p>

          <div
            style={{
              marginTop: "30px",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <Link
              href={getLocalizedPath("prenota", locale)}
              className="cyber-ghost-red"
            >
              {primaryCtaLabel}
              <ArrowIcon direction="right" variant="display" />
            </Link>

            {secondaryLink ? (
              <Link
                href={getLocalizedPath(secondaryLink.route, locale)}
                className="cyber-ghost-white"
              >
                {secondaryLink.label}
                <ArrowIcon direction="right" />
              </Link>
            ) : null}
          </div>
        </div>

        {aside ? <div>{aside}</div> : null}
      </div>
    </section>
  );
}

export function CommercialSection({
  id,
  indexLabel,
  title,
  intro,
  accentColor,
  children,
}: {
  id?: string;
  indexLabel?: string;
  title: string;
  intro?: string;
  accentColor?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      data-scroll-accent={accentColor}
      style={{
        borderBottom: `1px solid ${PALETTE.border}`,
        padding: "clamp(48px, 6.5vw, 84px) clamp(20px, 4vw, 48px)",
        background: PALETTE.bg,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        <header style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "68ch" }}>
          {indexLabel ? (
            <div
              style={{
                fontFamily: MONO_FONT,
                fontSize: "11px",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: PALETTE.dim,
              }}
            >
              {indexLabel}
            </div>
          ) : null}
          <h2
            style={{
              margin: 0,
              fontFamily: DISPLAY_FONT,
              fontWeight: 700,
              fontSize: "clamp(2rem, 4.2vw, 3.35rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              color: PALETTE.inkStrong,
            }}
          >
            {title}
          </h2>
          {intro ? (
            <p
              style={{
                margin: 0,
                fontFamily: SANS_FONT,
                fontSize: "16px",
                lineHeight: 1.66,
                color: PALETTE.inkSecondary,
              }}
            >
              {intro}
            </p>
          ) : null}
        </header>

        {children}
      </div>
    </section>
  );
}

export function StatementCallout({
  text,
  accentColor = PALETTE.red,
}: {
  text: string;
  accentColor?: string;
}) {
  return (
    <p
      style={{
        margin: 0,
        maxWidth: "62ch",
        padding: "16px 20px",
        background: PALETTE.surface,
        border: `1px solid ${PALETTE.border}`,
        borderLeft: `3px solid ${accentColor}`,
        fontFamily: SANS_FONT,
        fontSize: "clamp(17px, 1.8vw, 21px)",
        lineHeight: 1.48,
        fontWeight: 600,
        color: PALETTE.inkStrong,
      }}
    >
      {text}
    </p>
  );
}

export function ComparisonMatrix({
  rows,
  dimensionLabel,
  vaLabel,
  ptLabel,
  highlightColumn,
  siblingLink,
}: {
  rows: readonly ComparisonRow[];
  dimensionLabel: string;
  vaLabel: string;
  ptLabel: string;
  highlightColumn: "va" | "pt";
  siblingLink: { href: string; label: string };
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ overflowX: "auto", border: `1px solid ${PALETTE.borderStrong}` }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: PALETTE.surface,
            fontFamily: SANS_FONT,
            fontSize: "14.5px",
            lineHeight: 1.6,
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ borderBottom: `1px solid ${PALETTE.borderStrong}`, background: PALETTE.surfaceRaised }}>
              <th
                scope="col"
                style={{
                  padding: "14px 18px",
                  fontFamily: MONO_FONT,
                  fontSize: "11px",
                  letterSpacing: "0.09em",
                  textTransform: "uppercase",
                  color: PALETTE.muted,
                  width: "22%",
                }}
              >
                {dimensionLabel}
              </th>
              <th
                scope="col"
                style={{
                  padding: "14px 18px",
                  fontFamily: MONO_FONT,
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: highlightColumn === "va" ? PALETTE.blueText : PALETTE.inkStrong,
                  borderLeft: `1px solid ${PALETTE.border}`,
                  width: "39%",
                }}
              >
                {vaLabel}
              </th>
              <th
                scope="col"
                style={{
                  padding: "14px 18px",
                  fontFamily: MONO_FONT,
                  fontSize: "12px",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: highlightColumn === "pt" ? PALETTE.redText : PALETTE.inkStrong,
                  borderLeft: `1px solid ${PALETTE.border}`,
                  width: "39%",
                }}
              >
                {ptLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.dimension} style={{ borderTop: `1px solid ${PALETTE.border}` }}>
                <th
                  scope="row"
                  style={{
                    padding: "16px 18px",
                    fontFamily: MONO_FONT,
                    fontSize: "12px",
                    fontWeight: 700,
                    color: PALETTE.inkStrong,
                    verticalAlign: "top",
                  }}
                >
                  {row.dimension}
                </th>
                <td
                  style={{
                    padding: "16px 18px",
                    color: highlightColumn === "va" ? PALETTE.inkStrong : PALETTE.inkSecondary,
                    borderLeft: `1px solid ${PALETTE.border}`,
                    background: highlightColumn === "va" ? PALETTE.surfaceRaised : "transparent",
                    verticalAlign: "top",
                  }}
                >
                  {row.va}
                </td>
                <td
                  style={{
                    padding: "16px 18px",
                    color: highlightColumn === "pt" ? PALETTE.inkStrong : PALETTE.inkSecondary,
                    borderLeft: `1px solid ${PALETTE.border}`,
                    background: highlightColumn === "pt" ? PALETTE.surfaceRaised : "transparent",
                    verticalAlign: "top",
                  }}
                >
                  {row.pt}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div>
        <Link href={siblingLink.href} className="cyber-home-deep-link">
          {siblingLink.label}
          <ArrowIcon direction="right" />
        </Link>
      </div>
    </div>
  );
}

export function FaqSection({
  id,
  indexLabel,
  title,
  faqs,
}: {
  id?: string;
  indexLabel?: string;
  title: string;
  faqs: readonly FaqEntry[];
}) {
  return (
    <CommercialSection id={id} indexLabel={indexLabel} title={title}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "16px",
        }}
      >
        {faqs.map((item) => (
          <article
            key={item.question}
            style={{
              background: PALETTE.surface,
              border: `1px solid ${PALETTE.border}`,
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontFamily: SANS_FONT,
                fontSize: "16.5px",
                fontWeight: 700,
                lineHeight: 1.38,
                color: PALETTE.inkStrong,
              }}
            >
              {item.question}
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
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </CommercialSection>
  );
}

export function CommercialClosingBand({
  id,
  locale,
  title,
  body,
  primaryCtaLabel,
  directCallLabel,
  relatedLinks,
}: {
  id?: string;
  locale: Locale;
  title: string;
  body: string;
  primaryCtaLabel: string;
  directCallLabel: string;
  relatedLinks: ReadonlyArray<{ label: string; route: RouteKey }>;
}) {
  return (
    <section
      id={id}
      style={{
        background: PALETTE.ink,
        color: PALETTE.bg,
        padding: "clamp(56px, 7vw, 96px) clamp(20px, 4vw, 48px)",
      }}
    >
      <div
        style={{
          maxWidth: "960px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "20px",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: DISPLAY_FONT,
            fontWeight: 700,
            fontSize: "clamp(2.25rem, 5.5vw, 4.4rem)",
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            color: PALETTE.bg,
          }}
        >
          {title}
        </h2>

        <p
          style={{
            margin: 0,
            maxWidth: "58ch",
            fontFamily: SANS_FONT,
            fontSize: "16px",
            lineHeight: 1.62,
            color: "#1B1A1D",
          }}
        >
          {body}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
            marginTop: "6px",
          }}
        >
          <Link
            href={getLocalizedPath("prenota", locale)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.45em",
              padding: "16px 28px",
              background: PALETTE.bg,
              color: PALETTE.inkStrong,
              fontFamily: DISPLAY_FONT,
              fontSize: "1.3rem",
              lineHeight: 1,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 0,
            }}
          >
            {primaryCtaLabel}
            <ArrowIcon direction="right" variant="display" />
          </Link>

          <a
            href={ENTITY.phoneHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px 24px",
              background: "transparent",
              color: PALETTE.bg,
              border: `2px solid ${PALETTE.bg}`,
              fontFamily: MONO_FONT,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              textDecoration: "none",
              borderRadius: 0,
            }}
          >
            {directCallLabel}
          </a>
        </div>

        {relatedLinks.length > 0 ? (
          <div
            style={{
              marginTop: "18px",
              paddingTop: "18px",
              borderTop: "1px solid rgba(1, 1, 1, 0.2)",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px 24px",
              fontFamily: MONO_FONT,
              fontSize: "12px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {relatedLinks.map((item) => (
              <Link
                key={item.route}
                href={getLocalizedPath(item.route, locale)}
                style={{
                  color: PALETTE.bg,
                  textDecoration: "none",
                  borderBottom: "1px solid rgba(1, 1, 1, 0.45)",
                  paddingBottom: "2px",
                }}
              >
                {item.label} →
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
