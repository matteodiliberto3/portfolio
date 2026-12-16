import Link from "next/link";
import { MONO_FONT, PALETTE } from "@/components/cyber/tokens";
import { ENTITY, getLocalizedEntity } from "@/lib/entity";
import { getDictionary, getLocalizedPath, type Locale } from "@/lib/i18n";

export function SiteFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const entity = getLocalizedEntity(locale);

  return (
    <footer
      aria-label={t.footer.ariaLabel}
      style={{
        background: PALETTE.bg,
        color: PALETTE.inkSecondary,
        borderTop: `1px solid ${PALETTE.border}`,
        padding: "clamp(32px, 4.5vw, 52px) clamp(20px, 4vw, 48px)",
        fontFamily: MONO_FONT,
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          width: "100%",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "28px 36px",
          alignItems: "start",
        }}
      >
        {/* Entity Identity */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: PALETTE.inkStrong,
            }}
          >
            {ENTITY.name}
          </div>
          <div style={{ fontSize: "12.5px", lineHeight: 1.5, color: PALETTE.ink }}>
            {entity.role}
          </div>
          <div style={{ fontSize: "12px", lineHeight: 1.5, color: PALETTE.muted }}>
            {entity.tagline}
          </div>
          <div style={{ fontSize: "11.5px", lineHeight: 1.5, color: PALETTE.dim }}>
            {entity.areaServedLabel}
          </div>
        </div>

        {/* Services */}
        <nav
          aria-label={t.footer.servicesLabel}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            fontSize: "12px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ fontSize: "11px", color: PALETTE.dim, letterSpacing: "0.1em" }}>
            {t.footer.servicesLabel}
          </div>
          <Link
            href={getLocalizedPath("penetrationTesting", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.footer.penetrationTestingLabel}
          </Link>
          <Link
            href={getLocalizedPath("vulnerabilityAssessment", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.footer.vulnerabilityAssessmentLabel}
          </Link>
          <Link
            href={getLocalizedPath("collaborazioni", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.header.nav.collaborazioni}
          </Link>
          <Link
            href={getLocalizedPath("sceglierePenetrationTester", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.footer.selectionGuideLabel}
          </Link>
        </nav>

        {/* Core Pages */}
        <nav
          aria-label={t.footer.navLabel}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            fontSize: "12px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ fontSize: "11px", color: PALETTE.dim, letterSpacing: "0.1em" }}>
            {t.footer.navLabel}
          </div>
          <Link
            href={getLocalizedPath("chiSono", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.header.nav.chiSono}
          </Link>
          <Link
            href={getLocalizedPath("perChi", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.header.nav.perChi}
          </Link>
          <Link
            href={getLocalizedPath("metodologia", locale)}
            style={{ color: PALETTE.ink, textDecoration: "none" }}
          >
            {t.header.nav.metodologia}
          </Link>
          <Link
            href={getLocalizedPath("prenota", locale)}
            style={{ color: PALETTE.redText, textDecoration: "none", fontWeight: 700 }}
          >
            {t.footer.bookingLabel} →
          </Link>
        </nav>

        {/* Verified External Profiles */}
        <nav
          aria-label={t.footer.profilesLabel}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            fontSize: "12px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ fontSize: "11px", color: PALETTE.dim, letterSpacing: "0.1em" }}>
            {t.footer.profilesLabel}
          </div>
          <a
            href={ENTITY.profiles.linkedin}
            target="_blank"
            rel="me noopener noreferrer"
            style={{ color: PALETTE.inkStrong, textDecoration: "none" }}
          >
            LinkedIn ↗
          </a>
          <a
            href={ENTITY.profiles.github}
            target="_blank"
            rel="me noopener noreferrer"
            style={{ color: PALETTE.inkStrong, textDecoration: "none" }}
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
