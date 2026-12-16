import { Booking } from "@/components/booking/booking";
import { BookingTopBar } from "@/components/booking/booking-topbar";
import { MethodologyView } from "@/components/cyber/methodology-view";
import { SiteHeader } from "@/components/cyber/site-header";
import { TargetContextsView } from "@/components/cyber/target-contexts-view";
import { LaraconCybersecSite } from "@/components/laboratorio/laracon-cybersec-site";
import { getDictionary, type Locale } from "@/lib/i18n";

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
