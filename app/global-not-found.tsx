import type { Metadata } from "next";
import Link from "next/link";
import { Geist_Mono } from "next/font/google";
import { ENTITY } from "@/lib/entity";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(ENTITY.url),
  title: `404 — ${ENTITY.name}`,
  description: "Pagina non trovata su matteodiliberto.it.",
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="it" className={`${geistMono.variable} h-full antialiased`}>
      <body
        className="min-h-full"
        style={{
          margin: 0,
          background: "#010101",
          color: "#C8C7C9",
          fontFamily: "var(--font-geist-mono), monospace",
          display: "grid",
          placeItems: "center",
          minHeight: "100vh",
          padding: "32px 20px",
        }}
      >
        <main style={{ maxWidth: "520px", width: "100%", display: "grid", gap: "18px" }}>
          <div style={{ fontSize: "12px", letterSpacing: "0.14em", color: "#EB1C53" }}>
            HTTP 404
          </div>
          <h1 style={{ margin: 0, fontSize: "clamp(1.75rem, 4vw, 2.5rem)", color: "#F4F3FA" }}>
            Pagina non trovata
          </h1>
          <p style={{ margin: 0, fontSize: "14px", lineHeight: 1.65, color: "#9B989C" }}>
            L&apos;indirizzo richiesto non esiste o è stato spostato.
          </p>
          <nav
            aria-label="Homepages"
            style={{ display: "flex", flexWrap: "wrap", gap: "12px", paddingTop: "8px" }}
          >
            <Link
              href="/"
              style={{
                padding: "10px 16px",
                border: "1px solid #F4F3FA",
                color: "#F4F3FA",
                textDecoration: "none",
                fontSize: "12px",
                letterSpacing: "0.08em",
              }}
            >
              IT — HOME
            </Link>
            <Link
              href="/en"
              style={{
                padding: "10px 16px",
                border: "1px solid #2e2c30",
                color: "#C8C7C9",
                textDecoration: "none",
                fontSize: "12px",
                letterSpacing: "0.08em",
              }}
            >
              EN — HOME
            </Link>
            <Link
              href="/de"
              style={{
                padding: "10px 16px",
                border: "1px solid #2e2c30",
                color: "#C8C7C9",
                textDecoration: "none",
                fontSize: "12px",
                letterSpacing: "0.08em",
              }}
            >
              DE — HOME
            </Link>
          </nav>
        </main>
      </body>
    </html>
  );
}
