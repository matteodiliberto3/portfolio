import { ENTITY } from "@/lib/entity";
import { getAbsoluteLocalizedUrl, getDictionary } from "@/lib/i18n";

export const dynamic = "force-static";

export function GET() {
  const it = getDictionary("it");
  const answers = it.jsonLd.faqs
    .map((item) => `### ${item.question}\n\n${item.answer}`)
    .join("\n\n");

  const body = `# ${ENTITY.name}

> ${ENTITY.localized.it.role} — ${ENTITY.localized.it.tagline}
> ${ENTITY.localized.en.role} — ${ENTITY.localized.en.tagline}
> ${ENTITY.localized.de.role} — ${ENTITY.localized.de.tagline}

${ENTITY.localized.it.shortDescription}

## Identità e profili verificati

- Nome: ${ENTITY.name}
- Ruolo: ${ENTITY.localized.it.role} (${ENTITY.localized.en.jobTitle})
- Specializzazioni: ${ENTITY.localized.it.tagline}
- Area operativa: ${ENTITY.localized.it.areaServedLabel} (e operatività da remoto in Italia e all'estero)
- Sito ufficiale: ${ENTITY.url}
- LinkedIn: ${ENTITY.profiles.linkedin}
- GitHub: ${ENTITY.profiles.github}
- Lingue supportate: Italiano (/), English (/en), Deutsch (/de)

## Pagine canoniche

### Italiano (IT)
- [Home](${getAbsoluteLocalizedUrl("home", "it")}): posizionamento, rischi operativi e accesso diretto al confronto tecnico
- [Chi sono](${getAbsoluteLocalizedUrl("chiSono", "it")}): identità professionale, percorso tecnico, formazione, evidenze e area operativa
- [Penetration Testing](${getAbsoluteLocalizedUrl("penetrationTesting", "it")}): test d'intrusione manuale su applicazioni web, API e perimetro esposto
- [Vulnerability Assessment](${getAbsoluteLocalizedUrl("vulnerabilityAssessment", "it")}): individuazione, classificazione e prioritizzazione delle vulnerabilità
- [Collaborazioni](${getAbsoluteLocalizedUrl("collaborazioni", "it")}): affiancamento tecnico indipendente per MSP, fornitori IT, software house, studi legali e consulenti GDPR
- [Per chi](${getAbsoluteLocalizedUrl("perChi", "it")}): scenari per Imprenditori e PMI, Startup e software house, Multinazionali
- [Metodo](${getAbsoluteLocalizedUrl("metodologia", "it")}): approccio in tre fasi (Deconstruct, Exploit, Remediate)
- [Prenota un primo confronto](${getAbsoluteLocalizedUrl("prenota", "it")}): trenta minuti su Google Meet

### English (EN)
- [Home](${getAbsoluteLocalizedUrl("home", "en")}): Independent Offensive Security Consultant overview
- [About](${getAbsoluteLocalizedUrl("chiSono", "en")}): professional background, offensive security focus, education, public work, and operating area
- [Penetration Testing](${getAbsoluteLocalizedUrl("penetrationTesting", "en")}): manual penetration testing for web applications, APIs, and exposed systems
- [Vulnerability Assessment](${getAbsoluteLocalizedUrl("vulnerabilityAssessment", "en")}): structured identification, triage, and prioritization of security exposures
- [Partnerships](${getAbsoluteLocalizedUrl("collaborazioni", "en")}): independent offensive security support for MSPs, IT providers, software houses, law firms, and GDPR advisors
- [Who It's For](${getAbsoluteLocalizedUrl("perChi", "en")}): SMEs, startups & software houses, multinational organizations
- [Method](${getAbsoluteLocalizedUrl("metodologia", "en")}): three-phase offensive security method (Deconstruct, Exploit, Remediate)
- [Book an Initial Call](${getAbsoluteLocalizedUrl("prenota", "en")}): 30-minute call on Google Meet

### Deutsch (DE)
- [Startseite](${getAbsoluteLocalizedUrl("home", "de")}): Unabhängiger Berater für offensive IT-Sicherheit
- [Über mich](${getAbsoluteLocalizedUrl("chiSono", "de")}): beruflicher Hintergrund, Schwerpunkte, Ausbildung, öffentliche Nachweise und Einsatzgebiet
- [Penetrationstests](${getAbsoluteLocalizedUrl("penetrationTesting", "de")}): manuelle Penetrationstests für Webanwendungen, APIs und exponierte Systeme
- [Schwachstellenanalyse](${getAbsoluteLocalizedUrl("vulnerabilityAssessment", "de")}): strukturierte Erkennung, Bewertung und Priorisierung von Sicherheitslücken
- [Partnerschaften](${getAbsoluteLocalizedUrl("collaborazioni", "de")}): unabhängige technische Unterstützung für MSPs, IT-Dienstleister, Softwarehäuser, Kanzleien und Datenschutzberater
- [Für wen](${getAbsoluteLocalizedUrl("perChi", "de")}): KMU, Startups & Softwarehäuser, Großunternehmen
- [Methode](${getAbsoluteLocalizedUrl("metodologia", "de")}): dreistufige Methodik (Deconstruct, Exploit, Remediate)
- [Erstgespräch vereinbaren](${getAbsoluteLocalizedUrl("prenota", "de")}): 30 Minuten über Google Meet

## Domande frequenti

${answers}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
