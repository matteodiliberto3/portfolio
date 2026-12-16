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
- Modalità di valutazione e offerta: ogni proposta viene definita individualmente dopo un incontro preliminare di inquadramento del contesto e del perimetro tecnico (${getAbsoluteLocalizedUrl("prenota", "it")})

## Pagine canoniche

### Italiano (IT)
- [Home](${getAbsoluteLocalizedUrl("home", "it")}): posizionamento, rischi operativi e accesso diretto al confronto tecnico
- [Chi sono](${getAbsoluteLocalizedUrl("chiSono", "it")}): identità professionale, percorso tecnico, formazione, evidenze e area operativa
- [Penetration Testing](${getAbsoluteLocalizedUrl("penetrationTesting", "it")}): verifiche manuali di sicurezza previa valutazione preliminare del perimetro (scoping)
- [Vulnerability Assessment](${getAbsoluteLocalizedUrl("vulnerabilityAssessment", "it")}): individuazione, validazione manuale e prioritizzazione delle vulnerabilità entro perimetri validati
- [Collaborazioni](${getAbsoluteLocalizedUrl("collaborazioni", "it")}): proposta di affiancamento tecnico indipendente da concordare caso per caso per MSP, fornitori IT, software house, studi legali e consulenti GDPR
- [Come scegliere un penetration tester](${getAbsoluteLocalizedUrl("sceglierePenetrationTester", "it")}): guida alla selezione di un professionista e Penetration Tester Selection Framework in 12 criteri
- [Per chi](${getAbsoluteLocalizedUrl("perChi", "it")}): scenari per Imprenditori e PMI, Startup e software house, Multinazionali
- [Metodo](${getAbsoluteLocalizedUrl("metodologia", "it")}): approccio in tre fasi (Deconstruct, Exploit, Remediate)
- [Prenota un primo confronto](${getAbsoluteLocalizedUrl("prenota", "it")}): trenta minuti su Google Meet

### English (EN)
- [Home](${getAbsoluteLocalizedUrl("home", "en")}): Independent Offensive Security Consultant overview
- [About](${getAbsoluteLocalizedUrl("chiSono", "en")}): professional background, offensive security focus, education, public work, and operating area
- [Penetration Testing](${getAbsoluteLocalizedUrl("penetrationTesting", "en")}): manual offensive security testing following upfront scope and feasibility evaluation
- [Vulnerability Assessment](${getAbsoluteLocalizedUrl("vulnerabilityAssessment", "en")}): structured identification, triage, and prioritization within validated scopes
- [Partnerships](${getAbsoluteLocalizedUrl("collaborazioni", "en")}): proposed independent offensive security collaboration model agreed case by case for MSPs, IT providers, software houses, law firms, and GDPR advisors
- [How to Choose a Penetration Tester](${getAbsoluteLocalizedUrl("sceglierePenetrationTester", "en")}): professional selection guide and 12-criterion Penetration Tester Selection Framework
- [Who It's For](${getAbsoluteLocalizedUrl("perChi", "en")}): SMEs, startups & software houses, multinational organizations
- [Method](${getAbsoluteLocalizedUrl("metodologia", "en")}): three-phase offensive security method (Deconstruct, Exploit, Remediate)
- [Book an Initial Call](${getAbsoluteLocalizedUrl("prenota", "en")}): 30-minute call on Google Meet

### Deutsch (DE)
- [Startseite](${getAbsoluteLocalizedUrl("home", "de")}): Unabhängiger Berater für offensive IT-Sicherheit
- [Über mich](${getAbsoluteLocalizedUrl("chiSono", "de")}): beruflicher Hintergrund, Schwerpunkte, Ausbildung, öffentliche Nachweise und Einsatzgebiet
- [Penetrationstests](${getAbsoluteLocalizedUrl("penetrationTesting", "de")}): manuelle Sicherheitsprüfungen nach vorheriger Scope- und Kontextbewertung
- [Schwachstellenanalyse](${getAbsoluteLocalizedUrl("vulnerabilityAssessment", "de")}): strukturierte Erkennung, Bewertung und Priorisierung innerhalb validierter Scopes
- [Partnerschaften](${getAbsoluteLocalizedUrl("collaborazioni", "de")}): vorgeschlagenes unabhängiges Kooperationsmodell (Abstimmung im Einzelfall) für MSPs, IT-Dienstleister, Softwarehäuser, Kanzleien und Datenschutzberater
- [Penetrationstester auswählen](${getAbsoluteLocalizedUrl("sceglierePenetrationTester", "de")}): Praxisleitfaden zur Auswahl eines Penetrationstesters und 12-Punkte-Auswahl-Framework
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
