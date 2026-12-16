import type { CommercialCopy } from "./types";

export const commercialDe: CommercialCopy = {
  common: {
    homeBreadcrumb: "Startseite",
    bookCallCta: "Erstgespräch vereinbaren",
    directCallCta: "Direktkontakt",
    exploreMethodCta: "Methode entdecken",
    explorePtCta: "Zu Penetrationstests",
    exploreVaCta: "Zur Schwachstellenanalyse",
    explorePartnershipsCta: "Partnerschaften ansehen",
    exploreAboutCta: "Über mich",
    vaColumnLabel: "Schwachstellenanalyse",
    ptColumnLabel: "Penetrationstest",
    dimensionColumnLabel: "Kriterium",
  },
  comparisonRows: [
    {
      dimension: "Hauptziel",
      va: "Systematische Erkennung, Prüfung und Klassifizierung bekannter und exponierter Schwachstellen.",
      pt: "Praktische Validierung, ob und wie sich Schwachstellen in realen Angriffspfaden ausnutzen lassen.",
    },
    {
      dimension: "Prüftiefe",
      va: "Breite Bewertung von Angriffsflächen, Konfigurationen, Softwareständen und Zugriffsrechten.",
      pt: "Tiefgehende manuelle Prüfung im vereinbarten Scope: Geschäftslogik, Autorisierung und Verkettung von Lücken.",
    },
    {
      dimension: "Zentrales Ergebnis",
      va: "Priorisiertes Schwachstellen-Inventar ohne Fehlalarme als Grundlage für gezieltes Hardening.",
      pt: "Reproduzierbare technische Nachweise, Darstellung des realen Impacts und konkrete Behebungsschritte.",
    },
    {
      dimension: "Besonders sinnvoll bei",
      va: "Erstmaliger Standortbestimmung, regelmäßiger Übersicht oder Vorbereitung technischer Härtung.",
      pt: "Kritischen Releases, Anwendungen/APIs mit sensiblen Daten oder Sicherheitsanforderungen von Partnern.",
    },
  ],
  chiSono: {
    breadcrumb: "Über mich",
    eyebrow: "UNABHÄNGIGER BERATER FÜR OFFENSIVE IT-SICHERHEIT",
    h1: "Matteo Di Liberto",
    lead: "Unabhängiger Berater für offensive IT-Sicherheit. Ich unterstütze Unternehmen, Softwarehäuser und IT-Partner dabei, die reale Sicherheit von Anwendungen, Zugriffen und Systemen zu prüfen, bevor eine Lücke zum Betriebsausfall wird.",
    summaryCardTitle: "AUF EINEN BLICK",
    summaryItems: [
      { label: "Rolle", value: "Unabhängiger Berater für offensive IT-Sicherheit" },
      {
        label: "Schwerpunkte",
        value: "Ethical Hacking · Penetrationstests · Schwachstellenanalysen",
      },
      { label: "Einsatzgebiet", value: "Gallarate, Varese, Mailand, Lombardei & Remote" },
      { label: "Arbeitssprachen", value: "Italienisch · Englisch · Deutsch" },
    ],
    missionHeading: "Warum offensive IT-Sicherheit",
    missionParagraphs: [
      "Viele Unternehmen bemerken eine kritische Schwachstelle erst, wenn ein Zugang kompromittiert wird oder zentrale Software ausfällt. Bis dahin wirkt alles stabil, weil niemand die Systeme gezielt aus Angreiferperspektive geprüft hat.",
      "Offensive IT-Sicherheit schafft Klarheit vor einem Vorfall: Sie trennt theoretische Meldungen von konkreten Risiken für Betriebskontinuität, Daten und Vertrauen.",
    ],
    missionStatement:
      "Mein Ziel sind keine unlesbaren Scanner-Listen, sondern reproduzierbare technische Nachweise und klare Entscheidungsgrundlagen für Geschäftsführung und Entwicklungsteams.",
    backgroundHeading: "Technischer Hintergrund & Unabhängigkeit",
    backgroundParagraphs: [
      "Mein Hintergrund liegt in der Informatik sowie in modernen Web- und Anwendungssystemen. Wer versteht, wie Authentifizierung, APIs, Datenbanken und Geschäftsprozesse aufgebaut sind, erkennt Logikfehler, die automatische Scanner übersehen.",
      "Ich arbeite vollständig unabhängig: Ich verkaufe weder Lizenzen noch Firewalls oder fremde Infrastruktur. So bleiben Prüfungen objektiv und lassen sich konfliktfrei neben internen IT-Teams oder bestehenden IT-Dienstleistern durchführen.",
    ],
    specializationsHeading: "Kompetenzen & Schwerpunkte",
    primarySpecsTitle: "Kernschwerpunkt — Offensive IT-Sicherheit",
    primarySpecs: [
      {
        title: "Manuelle Penetrationstests",
        detail:
          "Autorisierte Prüfungen von Webanwendungen, APIs, Zugriffskontrollen und exponierten Systemen mit Fokus auf Geschäftslogik und reale Ausnutzbarkeit.",
      },
      {
        title: "Schwachstellenanalysen (Vulnerability Assessment)",
        detail:
          "Strukturierte Erfassung exponierter Angriffsflächen, manuelle Verifikation der Befunde und klare Priorisierung ohne Scanner-Rauschen.",
      },
      {
        title: "Ethical Hacking & Security Assessment",
        detail:
          "Kontrollierte Simulation realistischer Missbrauchsszenarien mit reproduzierbaren Nachweisen für Management und Technik.",
      },
    ],
    secondarySpecsTitle: "Ergänzender technischer Hintergrund",
    secondarySpecsNote:
      "Fundierte Informatik-Grundlagen, die offensive Analysen und den Austausch mit Entwicklungsteams stärken (klar getrennt von eigenständigen kommerziellen Leistungen):",
    secondarySpecs: [
      "Softwareentwicklung und Verständnis moderner Anwendungsarchitekturen",
      "Networking und Netzwerkanalyse",
      "Moderne Webtechnologien (Frontend, Backend, Authentifizierung und APIs)",
      "Grundlagen sicherer Softwareentwicklung (Secure Development)",
    ],
    educationHeading: "Ausbildung, Vereinsrolle & laufende Weiterbildung",
    educationIntro:
      "Volle Transparenz: Studium, abgeschlossene Ausbildungsprogramme, Vereinsverantwortung und laufende Fachkurse werden klar von Zertifizierungen getrennt.",
    educationItems: [
      {
        status: "STUDIUM",
        title: "Studium der Informatik",
        organization: "Università degli Studi dell'Insubria",
        detail:
          "Universitäres Informatikstudium mit Grundlagen in Systemen, Netzwerken, Softwareentwicklung und IT-Sicherheit.",
      },
      {
        status: "LAUFENDE FACHAUSBILDUNG",
        title: "OffSec PEN-200",
        organization: "Offensive Security",
        detail:
          "Spezialisierte Ausbildung im Bereich Penetration Testing mit Fokus auf Sicherheitsbewertungsmethoden, Schwachstellenanalyse und praktische Übungen in kontrollierten Laborumgebungen.",
      },
      {
        status: "AUSBILDUNGSPROGRAMM",
        title: "CyberChallenge.IT",
        organization: "Nationales italienisches Cybersecurity-Trainingsprogramm",
        detail:
          "Strukturiertes Cybersecurity-Programm zu Anwendungssicherheit, Schwachstellenanalyse und praktischen Übungen.",
      },
      {
        status: "FACHAUSBILDUNG",
        title: "Cisco CyberOps Ausbildung",
        organization: "Cisco Networking Academy",
        detail:
          "Fachliche Ausbildung in Security Operations, Monitoring und Vorfallsanalyse (getrennt von etwaigen Prüfungszertifizierungen).",
      },
      {
        status: "VEREINSERFAHRUNG",
        title: "JEIns Consulting — Manager des IT-Bereichs",
        organization: "Junior Enterprise — Università degli Studi dell'Insubria",
        detail:
          "Rolle als Manager des IT-Bereichs in der studentischen Unternehmensberatung: technische Koordination, Projektarbeit und Zusammenarbeit mit realen Unternehmensanforderungen.",
      },
    ],
    evidenceHeading: "Öffentliche Projekte, Methodik & Nachweise",
    evidenceIntro:
      "Entscheidend sind nachvollziehbare Methodik, technische Sorgfalt und verständliche Dokumentation.",
    evidenceDistinctionNote:
      "Transparenzhinweis: Demonstrationsprojekte, technische Labs und öffentliche Repositories sind persönliche technische Nachweise und werden strikt von vertraulichen Kundenaufträgen getrennt.",
    evidenceItems: [
      {
        label: "ÖFFENTLICHER CODE",
        title: "GitHub-Repositories",
        detail:
          "Öffentliche Softwareprojekte, technische Ausarbeitungen und nachvollziehbarer Code direkt auf GitHub.",
      },
      {
        label: "DOKUMENTIERTE METHODE",
        title: "Deconstruct · Exploit · Remediate",
        detail:
          "Nachvollziehbarer Dreischritt von der Systemanalyse über die praktische Validierung bis zu priorisierten Korrekturmaßnahmen.",
      },
      {
        label: "ENTSCHEIDUNGSREIFE BERICHTE",
        title: "Reproduzierbare Nachweise für zwei Zielgruppen",
        detail:
          "Klare Trennung zwischen Management-Überblick (Risiko und Priorität) und technischen Details für Entwickler und IT-Teams.",
      },
    ],
    operationsHeading: "Einsatzgebiet, Arbeitsweise & Sprachen",
    operationsItems: [
      {
        label: "Direktes Einzugsgebiet",
        value: "Gallarate, Varese, Mailand und Lombardei (Italien)",
      },
      {
        label: "Remote-Einsätze",
        value: "Italien, DACH-Raum und Europa auf Deutsch, Englisch und Italienisch",
      },
      {
        label: "Zusammenarbeit",
        value: "Unabhängig — direkt mit Unternehmen oder als technischer Partner für MSPs, IT-Dienstleister und Kanzleien",
      },
    ],
    profilesHeading: "Verifizierte externe Profile",
    profilesIntro:
      "Die beruflichen Angaben auf dieser Website entsprechen den folgenden offiziellen Profilen:",
    closingHeading: "Möchten Sie prüfen, ob eine Sicherheitsprüfung für Ihr Umfeld sinnvoll ist?",
    closingBody:
      "In einem 30-minütigen Erstgespräch über Google Meet ordnen wir Systeme, reale Risiken und sinnvolle nächste Schritte unverbindlich ein.",
  },
  penetrationTesting: {
    breadcrumb: "Penetrationstests",
    eyebrow: "LEISTUNG · OFFENSIVE IT-SICHERHEIT",
    h1: "Penetrationstests",
    lead: "Manuelle, autorisierte Sicherheitsprüfungen für Webanwendungen, APIs und exponierte Systeme, um real ausnutzbare Schwachstellen und deren geschäftliche Auswirkungen sichtbar zu machen.",
    problemHeading: "Schwachstellen finden, bevor ein Angreifer sie nutzt",
    problemParagraphs: [
      "Eine Anwendung kann alle Funktionstests bestehen und im Alltag reibungslos laufen – und dennoch zulassen, dass Unbefugte fremde Kundendaten abrufen, Berechtigungen umgehen oder kritische Abläufe manipulieren.",
      "Automatische Scanner erkennen bekannte Signaturen, verstehen aber keine Geschäftslogik. Ein manueller Penetrationstest prüft Ihre Systeme aus der Sicht eines realen Angreifers innerhalb klar definierter, sicherer Rahmenbedingungen.",
    ],
    problemStatement:
      "Das Ziel ist keine Sammlung theoretischer Warnungen, sondern der Nachweis realer Ausnutzbarkeit und klarer Prioritäten für die Behebung.",
    scopeHeading: "Mögliche Prüfbereiche zur Vorab-Bewertung",
    scopeIntro:
      "Jeder Sicherheitsprüfung geht eine Bewertung von Kontext, technischem Perimeter und Unternehmenszielen voraus. Auf dieser Grundlage werden Methodik, Rahmenbedingungen und Durchführungsmodalitäten vor Auftragsannahme definiert. Mögliche zu bewertende Bereiche und Modi sind:",
    scopeItems: [
      {
        code: "01",
        title: "Webanwendungen & Kundenportale",
        detail:
          "Authentifizierung, Session-Verwaltung, Rollen- und Rechtekonzepte, Datenexposition, OWASP-Klassen und sensible Workflows.",
      },
      {
        code: "02",
        title: "APIs & Schnittstellen",
        detail:
          "Autorisierungsprüfungen an REST-/JSON-Endpunkten, Mandantentrennung (IDOR/BOLA), Eingabevalidierung und API-Geschäftslogik.",
      },
      {
        code: "03",
        title: "Externe Angriffsfläche & Zugänge",
        detail:
          "Öffentlich erreichbare Dienste, Administrationszugänge, kritische Konfigurationen und Einstiegspunkte in die IT-Landschaft.",
      },
      {
        code: "04",
        title: "Grey-Box-Prüfungen mit technischem Kontext",
        detail:
          "Wenn vereinbart, erhöht der Einsatz von Testkonten oder technischer Dokumentation die Prüftiefe bei komplexen Berechtigungsmodellen.",
      },
    ],
    whenHeading: "Wann ein Penetrationstest sinnvoll ist",
    whenItems: [
      {
        trigger: "Vor einem wichtigen Release oder Go-Live",
        detail:
          "Bevor ein neues Portal, ein SaaS-Produkt oder eine zentrale Integration produktiv geht und potenzielle Lücken öffentlich werden.",
      },
      {
        trigger: "Nach Architekturänderungen oder neuen Rollen",
        detail:
          "Neue Funktionen, APIs oder Drittanbieter-Integrationen schaffen häufig unbeabsichtigte Pfade in der Zugriffskontrolle.",
      },
      {
        trigger: "Anforderungen von Kunden, Partnern oder Compliance",
        detail:
          "Wenn Geschäftskunden oder technische Risikoprozesse dokumentierte manuelle Sicherheitsprüfungen erwarten.",
      },
      {
        trigger: "Unabhängige Zweitmeinung neben internen Teams",
        detail:
          "Um eine objektive externe Einschätzung zu erhalten, ohne bestehende Entwickler oder IT-Dienstleister zu ersetzen.",
      },
    ],
    processHeading: "Wie der Test durchgeführt wird",
    processIntro:
      "Die Prüfung folgt der dreistufigen Methode Deconstruct · Exploit · Remediate mit klaren Abstimmungspunkten:",
    processSteps: [
      {
        step: "PHASE 01",
        title: "Scope-Definition & schriftliche Freigabe",
        detail:
          "Verbindliche Festlegung von Zielsystemen, Zeitfenstern, Testumgebung (Staging oder freigegebene Produktion), Grenzen und Vertraulichkeit.",
      },
      {
        step: "PHASE 02",
        title: "Analyse & Systemverständnis (Deconstruct)",
        detail:
          "Erfassung von Abläufen, Benutzerrollen, Endpunkten und Vertrauensgrenzen, um die Prüfung auf relevante Risiken zu fokussieren.",
      },
      {
        step: "PHASE 03",
        title: "Manuelle Prüfung & Validierung (Exploit)",
        detail:
          "Kontrollierte Überprüfung konkreter Angriffshypothesen, Ausschluss von Fehlalarmen und Sammlung reproduzierbarer Nachweise.",
      },
      {
        step: "PHASE 04",
        title: "Berichterstattung & Durchsprache (Remediate)",
        detail:
          "Übergabe von Management- und Technikbericht sowie gemeinsame Durchsprache zur Klärung der Korrekturschritte.",
      },
    ],
    deliverablesHeading: "Im Angebot definierbare Ergebnisse",
    deliverablesIntro:
      "Die konkreten Ergebnisse (Management-Zusammenfassung, technischer Bericht, Durchsprache und optionaler Re-Test) werden im Angebot und im vereinbarten Scope vor Start festgelegt:",
    deliverables: [
      {
        audience: "FÜR DIE GESCHÄFTSFÜHRUNG",
        title: "Management-Zusammenfassung & Risikoprioritäten",
        detail:
          "Verständlicher Überblick ohne Fachjargon: welche Risiken bestehen, welche Folgen drohen und was zuerst angegangen werden sollte.",
      },
      {
        audience: "FÜR IT & ENTWICKLUNG",
        title: "Technischer Bericht mit reproduzierbaren Nachweisen",
        detail:
          "Genaue Reproduktionsschritte für jede bestätigte Schwachstelle, technische Ursache und praxistaugliche Korrekturhinweise.",
      },
      {
        audience: "ABSCHLUSSGESPRÄCH",
        title: "Gezielte Ergebnis-Durchsprache",
        detail:
          "Direkter Austausch mit internen Entwicklern oder externem IT-Partner, um offene Umsetzungsfragen schnell zu klären.",
      },
    ],
    pricingHeading: "Scope, Rahmenbedingungen & Angebot",
    pricingIntro:
      "Jedes System unterscheidet sich in Umfang und Komplexität. Statt pauschaler Fantasiepreise wird das Angebot transparent auf Basis des konkreten Scopes nach dem Erstgespräch erstellt.",
    limitsTitle: "Rahmenbedingungen & Grenzen",
    limitsItems: [
      "Prüfungen erfolgen ausschließlich mit schriftlicher Autorisierung des Systeminhabers innerhalb des vereinbarten Scopes.",
      "Das Vorgehen vermeidet Betriebsunterbrechungen; potenziell kritische Tests finden in Testumgebungen oder abgestimmten Zeitfenstern statt.",
      "Jeder Auftrag wird vor Annahme anhand von Kontext, Komplexität, technischer Machbarkeit und Rahmenbedingungen bewertet.",
      "Ein Penetrationstest bewertet den vereinbarten Zustand zum Prüfzeitpunkt und senkt das Risiko deutlich, stellt jedoch keine absolute Garantie gegen zukünftige Bedrohungen dar.",
    ],
    variablesTitle: "Wovon der Aufwand abhängt",
    variablesItems: [
      "Umfang des technischen Scopes (Anwendungen, API-Endpunkte, Benutzerrollen oder exponierte Systeme aus dem Scoping).",
      "Komplexität der Geschäftslogik und externer Integrationen.",
      "Im Einzelfall vereinbarer Prüfmodus (Black-Box oder Grey-Box mit Testkonten oder technischer Dokumentation).",
      "Im Angebot definierte Ergebnisse (technischer Bericht, Management-Überblick, optionale Durchsprache und optionaler Re-Test).",
    ],
    comparisonHeading: "Schwachstellenanalyse oder Penetrationstest?",
    comparisonIntro:
      "Wenn Sie unsicher sind, welcher Einstieg für Ihr Unternehmen passt, zeigt dieser Vergleich den praktischen Unterschied:",
    faqHeading: "Häufige Fragen zu Penetrationstests",
    faqs: [
      {
        question: "Kann ein Penetrationstest unsere Website oder Software beeinträchtigen?",
        answer:
          "Scope, Zeitfenster und Schutzgrenzen werden vorab abgestimmt. Wo vorhanden, wird auf produktionsnahen Staging-Systemen getestet; in der Produktion werden destruktive oder ungenehmigte Lasttests ausgeschlossen.",
      },
      {
        question: "Muss der Quellcode geteilt werden?",
        answer:
          "Nein. Prüfungen sind rein extern (Black-Box) oder mit Testzugängen und Dokumentation (Grey-Box) möglich; Grey-Box erlaubt meist tiefere Ergebnisse bei Berechtigungen und Geschäftslogik.",
      },
      {
        question: "Worin liegt der Unterschied zu einem automatischen Schwachstellenscanner?",
        answer:
          "Scanner prüfen bekannte Signaturen und erzeugen Fehlalarme ohne Verständnis für Geschäftsprozesse. Ein manueller Penetrationstest validiert reale Ausnutzbarkeit und den tatsächlichen Schaden.",
      },
      {
        question: "Arbeiten Sie direkt mit unserem Softwarehaus oder IT-Dienstleister zusammen?",
        answer:
          "Ja. Die Prüfung unterstützt bestehende Teams durch reproduzierbare Nachweise, damit Korrekturen zielgerichtet umgesetzt werden können.",
      },
      {
        question: "Wie wird Vertraulichkeit gewährleistet?",
        answer:
          "Vor Beginn werden Vertraulichkeit (NDA), der sichere Umgang mit sensiblen Daten sowie die geschützte Übergabe des Berichts ausschließlich an befugte Ansprechpartner vereinbart.",
      },
    ],
    closingHeading: "Erstbewertung anfragen",
    closingBody:
      "Vereinbaren Sie ein 30-minütiges Gespräch über Google Meet, um Ihren Scope einzuordnen und eine klare Einschätzung zu Vorgehen und Angebot zu erhalten.",
  },
  vulnerabilityAssessment: {
    breadcrumb: "Schwachstellenanalyse",
    eyebrow: "LEISTUNG · ANALYSE & PRIORISIERUNG",
    h1: "Schwachstellenanalyse",
    lead: "Systematische Prüfung exponierter Systeme, Konfigurationen und Anwendungen für ein belastbares, von Fehlalarmen bereinigtes Schwachstellen-Inventar mit klarer Priorisierung.",
    problemHeading: "Reale Exposition kennen, bevor Maßnahmen priorisiert werden",
    problemParagraphs: [
      "Ohne strukturierte Übersicht verschieben Unternehmen Sicherheitsmaßnahmen oder investieren in Randthemen, während veraltete Dienste, Fehlkonfigurationen oder offene Zugänge unentdeckt bleiben.",
      "Eine fundierte Schwachstellenanalyse ist kein unkommentierter 300-Seiten-Scanner-Export: Sie kombiniert systematische Erfassung mit manueller Prüfung zu einer umsetzbaren Prioritätenliste.",
    ],
    problemStatement:
      "Bevor unkoordiniert nachgebessert wird, braucht es Klarheit darüber, was exponiert ist, wie kritisch es ist und wo der größte Hebel liegt.",
    methodologyHeading: "Ablauf einer Schwachstellenanalyse",
    methodologyIntro:
      "Jeder Sicherheitsprüfung geht eine Bewertung von Kontext, technischem Perimeter und Unternehmenszielen voraus. Darauf aufbauend werden Methodik, Ergebnisse und Rahmenbedingungen definiert:",
    methodologySteps: [
      {
        code: "01",
        title: "Erfassung von Scope und exponierten Assets",
        detail:
          "Identifikation erreichbarer Dienste, Domains, Anwendungen und exponierter Komponenten innerhalb des autorisierten Rahmens.",
      },
      {
        code: "02",
        title: "Systematische Schwachstellenerkennung",
        detail:
          "Prüfung von Konfigurationen, Softwareständen, Protokollen, Sicherheits-Headern und bekannten Schwachstellen.",
      },
      {
        code: "03",
        title: "Manuelle Prüfung & Bereinigung von Fehlalarmen",
        detail:
          "Direkte Verifikation relevanter Befunde, um typisches Scanner-Rauschen auszuschließen.",
      },
      {
        code: "04",
        title: "Klassifizierung & Prioritätenplan",
        detail:
          "Einordnung nach realer Exposition und betrieblichem Risiko, übersetzt in konkrete Handlungsreihenfolgen.",
      },
    ],
    triageHeading: "Klassifizierung & Priorisierung",
    triageIntro:
      "Zwei Schwachstellen mit identischem Standard-Score bedeuten selten dasselbe reale Risiko. Die Priorisierung berücksichtigt vier praktische Faktoren:",
    triageCriteria: [
      {
        title: "Tatsächliche Exposition",
        detail:
          "Ein öffentlich erreichbarer Dienst ohne Authentifizierung hat eine andere Dringlichkeit als eine isolierte interne Komponente.",
      },
      {
        title: "Betriebliche Bedeutung",
        detail:
          "Unterscheidung zwischen Systemen für Fakturierung, Kundendaten oder Kerngeschäft und nachgelagerten Systemen.",
      },
      {
        title: "Praktische Ausnutzbarkeit",
        detail:
          "Realistische Einordnung, wie leicht sich eine Schwäche im konkreten Umfeld missbrauchen lässt.",
      },
      {
        title: "Umsetzungsaufwand",
        detail:
          "Hervorhebung schneller Maßnahmen mit hoher Wirkung (Quick Wins) gegenüber strukturellen Anpassungen.",
      },
    ],
    deliverablesHeading: "Im Angebot definierbare Ergebnisse",
    deliverables: [
      {
        label: "VALIDIERTES INVENTAR",
        title: "Strukturierte Schwachstellenliste",
        detail:
          "Übersicht aller bestätigten Schwachstellen im Scope, bereinigt um Fehlalarme und gegliedert nach System und Schweregrad.",
      },
      {
        label: "PRIORITÄTENPLAN",
        title: "Klare Reihenfolge der Maßnahmen",
        detail:
          "Eindeutige Trennung zwischen sofortigem Handlungsbedarf, kurzfristigen Korrekturen und mittel- bis langfristigem Hardening.",
      },
      {
        label: "PRAXISHINWEISE",
        title: "Konkrete Empfehlungen für IT & Dienstleister",
        detail:
          "Direkt umsetzbare Konfigurations- und Update-Hinweise für Ihr internes IT-Team oder externe Partner.",
      },
    ],
    comparisonHeading: "Unterschied zum Penetrationstest",
    comparisonIntro:
      "Schwachstellenanalyse und Penetrationstest ergänzen einander. Dieser Vergleich erleichtert die Wahl des passenden Einstiegs:",
    faqHeading: "Häufige Fragen zur Schwachstellenanalyse",
    faqs: [
      {
        question: "Wann ist eine Schwachstellenanalyse sinnvoller als ein Penetrationstest?",
        answer:
          "Bei einer erstmaligen Bestandsaufnahme, bei vielen exponierten Systemen oder wenn zuerst grundlegende Schwachstellen bereinigt werden sollen, bevor tiefgehende manuelle Angriffstests erfolgen.",
      },
      {
        question: "Erhalten wir einfach den Roh-Export eines automatischen Scanners?",
        answer:
          "Nein. Automatisierte Werkzeuge unterstützen die Erfassung, aber relevante Befunde werden manuell geprüft, von Fehlalarmen bereinigt und betrieblich priorisiert.",
      },
      {
        question: "Beeinträchtigt die Schwachstellenanalyse den laufenden Betrieb?",
        answer:
          "Die Prüfung ist nicht-invasiv ausgelegt und läuft innerhalb abgestimmter Grenzen ohne destruktive Ausnutzung.",
      },
      {
        question: "Lässt sich im Anschluss ein Penetrationstest durchführen?",
        answer:
          "Ja – das ist oft die effizienteste Reihenfolge: zuerst offensichtliche Lücken aus der Analyse schließen, danach kritische Anwendungen gezielt mit einem manuellen Penetrationstest prüfen.",
      },
      {
        question: "Wie werden Dauer und Angebot festgelegt?",
        answer:
          "Beides richtet sich nach Anzahl und Art der zu prüfenden Systeme. Nach einem 30-minütigen Erstgespräch lassen sich Scope und Angebot klar benennen.",
      },
    ],
    closingHeading: "Möchten Sie einen klaren Überblick über Ihre exponierten Schwachstellen?",
    closingBody:
      "Vereinbaren Sie ein 30-minütiges Erstgespräch, um den sinnvollsten Einstieg zwischen Schwachstellenanalyse und Penetrationstest zu bestimmen.",
  },
  collaborazioni: {
    breadcrumb: "Partnerschaften",
    eyebrow: "UNABHÄNGIGER TECHNISCHER PARTNER",
    h1: "Professionelle Partnerschaften",
    lead: "Unabhängiges technisches Partnerschaftsmodell für MSPs, IT-Dienstleister, Softwarehäuser, Kanzleien und Datenschutzberater – mit individuell abzustimmenden Konditionen bei klarer Rollentrennung, Vertraulichkeit und Kundenschutz.",
    independenceStatement:
      "Ich ersetze Ihren IT-Dienstleister nicht. Ich ergänze seine Arbeit durch unabhängige Sicherheitsprüfungen.",
    independenceHeading: "Technische Unabhängigkeit: Ergänzung statt Konkurrenz",
    independenceParagraphs: [
      "Immer mehr Kunden von IT-Dienstleistern, Softwarehäusern und Beratungskanzleien erwarten belastbare Sicherheitsprüfungen. Eine eigene Spezialisierung für manuelle Penetrationstests intern vorzuhalten, ist jedoch selten wirtschaftlich.",
      "Ich arbeite ausschließlich im Bereich offensiver Sicherheitsprüfungen: Ich verkaufe weder Hardware noch Lizenzen, Hosting, konkurrierende Softwareentwicklung oder laufenden IT-Betrieb. So entstehen keinerlei Interessenkonflikte mit dem Partner.",
    ],
    partnersHeading: "Mögliche Partnerschaften",
    partnersIntro:
      "Fünf Berufsgruppen, für die sich eine unabhängige technische Zusammenarbeit projektbezogen strukturieren lässt:",
    partners: [
      {
        code: "01",
        role: "MSPs (Managed Service Provider)",
        headline: "Erweiterung um Security Testing",
        detail:
          "Bedarfsorientierte Penetrationstests und Schwachstellenanalysen für betreute Kunden als unabhängige Ergänzung zu laufenden Managed Services.",
        outcome: "Vollständigeres Sicherheitsangebot für Endkunden ohne fixe Spezialistenkosten.",
      },
      {
        code: "02",
        role: "IT-Dienstleister & Systemintegratoren",
        headline: "Unabhängige Infrastrukturprüfung",
        detail:
          "Objektive externe Validierung von Konfigurationen, Zugriffen und exponierten Flächen vor oder nach wichtigen IT-Projekten.",
        outcome: "Belastbare Nachweise zur Untermauerung empfohlener Härtungsmaßnahmen.",
      },
      {
        code: "03",
        role: "Softwarehäuser & Webagenturen",
        headline: "Prüfung der Anwendungssicherheit",
        detail:
          "Manuelle Tests von Webanwendungen, APIs und Berechtigungslogik vor dem Go-Live – verständlich dokumentiert für Entwicklerteams.",
        outcome: "Reproduzierbare Befunde, die schnelle Fixes vor oder nach dem Release ermöglichen.",
      },
      {
        code: "04",
        role: "Rechtsanwaltskanzleien",
        headline: "Technische Begleitung im Mandatskontext",
        detail:
          "Unabhängige technische Einordnung digitaler Risiken und Sicherheitsmaßnahmen zur Unterstützung der juristischen Bewertung.",
        outcome: "Objektiver, diskreter technischer Ansprechpartner.",
      },
      {
        code: "05",
        role: "DSGVO- & Datenschutzberater",
        headline: "Technische Prüfung von Sicherheitsmaßnahmen",
        detail:
          "Praxisnahe Überprüfung von Systemen, Zugriffen und Anwendungen als Ergänzung zur organisatorischen und dokumentarischen Prüfung.",
        outcome: "Reale technische Nachweise für fundierte Risikobewertungen.",
      },
    ],
    workflowHeading: "Vorgeschlagene Zusammenarbeit, Kundenbeziehung & Vertraulichkeit",
    workflowIntro:
      "Jede Partnerschaft wird vor Projektstart individuell abgestimmt; alle operativen und vertraglichen Details werden von Fall zu Fall vereinbart:",
    workflowPillars: [
      {
        title: "Klare Steuerung gegenüber dem Endkunden",
        detail:
          "Die Einbindung gegenüber dem Endkunden – als vorgestellter externer Spezialist, optionales White-Label oder technischer Unterauftrag – wird im Einzelfall vertraglich abgestimmt.",
      },
      {
        title: "Vertragliche Vertraulichkeit & NDA",
        detail:
          "Vertraulichkeitsvereinbarungen (NDA), Datenumgang und der Schutz der bestehenden Kundenbeziehung werden vor Beginn jeder Tätigkeit schriftlich vereinbart.",
      },
      {
        title: "Individueller Scope, Zeitplan & Re-Test",
        detail:
          "Prüfungen starten ausschließlich mit schriftlicher Freigabe des Systeminhabers; Scope, Zeitplan und ein optionaler Re-Test werden individuell abgestimmt – ohne pauschale SLA-Versprechen.",
      },
      {
        title: "Berichte für Partner und Endkunden",
        detail:
          "Management-Übersicht für den Endkunden und präzise technische Details, mit denen der Partner die Behebung strukturiert begleiten kann.",
      },
    ],
    servicesHeading: "Leistungen für Partnerprojekte",
    servicesIntro:
      "Je nach Reifegrad und Zielsetzung des Endkunden stehen zwei Kernleistungen im Mittelpunkt:",
    closingHeading: "Technische Partnerschaft besprechen",
    closingBody:
      "Wenn Sie einen MSP, ein IT-Unternehmen, ein Softwarehaus oder eine Kanzlei führen, lassen Sie uns in einem 30-minütigen Gespräch klären, wie unabhängige Sicherheitsprüfungen Ihre Projekte ergänzen können.",
    partnerCta: "Partner-Gespräch vereinbaren",
  },
  crossLinks: {
    homeServicesEyebrow: "LEISTUNGEN & PARTNERSCHAFTEN",
    homeServicesTitle: "WO MÖCHTEN SIE VERTIEFEN?",
    homeServicesLinks: {
      pt: "Penetrationstests",
      va: "Schwachstellenanalyse",
      collaborazioni: "Partnerschaften für MSPs, IT & Kanzleien",
      chiSono: "Über mich",
    },
    perChiServiceHint: {
      pmi: "Passende Leistungen für KMU:",
      startup: "Gezielte Leistung für Softwareprodukte:",
      enterprise: "Dedizierte Ansätze:",
    },
    methodologyServicesLabel: "Leistungen auf Basis dieser Methode:",
  },
};
