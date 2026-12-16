import { ImageResponse } from "next/og";
import { ENTITY } from "@/lib/entity";

export const alt = ENTITY.localized.it.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#010101",
          color: "#F4F3FA",
          padding: "72px 80px",
          borderTop: "6px solid #EB1C53",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#EB1C53",
            fontWeight: 700,
          }}
        >
          {ENTITY.localized.en.jobTitle}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 88, lineHeight: 0.94, letterSpacing: "-0.03em", fontWeight: 700 }}>
            {ENTITY.name}
          </div>
          <div style={{ fontSize: 32, color: "#C8C7C9", maxWidth: 960 }}>
            {ENTITY.localized.it.tagline}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#9B989C",
          }}
        >
          <span>{ENTITY.localized.it.areaServedLabel}</span>
          <span style={{ color: "#F4F3FA" }}>matteodiliberto.it</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
