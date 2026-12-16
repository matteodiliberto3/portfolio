import type { CommercialCopy } from "./types";

export const commercialIt: CommercialCopy = {
  common: {
    homeBreadcrumb: "Home",
    bookCallCta: "Prenota un primo confronto",
    directCallCta: "Contatto diretto",
    exploreMethodCta: "Approfondisci il metodo",
    explorePtCta: "Scopri il Penetration Testing",
    exploreVaCta: "Scopri il Vulnerability Assessment",
    explorePartnershipsCta: "Collaborazioni per partner",
    exploreAboutCta: "Chi sono",
    vaColumnLabel: "Vulnerability Assessment",
    ptColumnLabel: "Penetration Testing",
    dimensionColumnLabel: "Aspetto",
  },
  comparisonRows: [
    {
      dimension: "Obiettivo principale",
      va: "Individuare, verificare e classificare le vulnerabilità note ed esposte su un perimetro ampio.",
      pt: "Validare in modo pratico se e come una debolezza possa essere sfruttata in un percorso di attacco reale.",
    },
    {
      dimension: "Profondità della verifica",
      va: "Valutazione sistematica di superfici esposte, configurazioni, versioni software e controlli di accesso.",
      pt: "Test manuale approfondito su scope concordato, logica applicativa, bypass di autorizzazione e concatenazione di criticità.",
    },
    {
      dimension: "Risultato principale",
      va: "Inventario ordinato delle vulnerabilità con priorità di intervento e rimozione dei falsi positivi.",
      pt: "Evidenze tecniche riproducibili, dimostrazione dell'impatto ottenibile e indicazioni operative di remediation.",
    },
    {
      dimension: "Quando ha più senso",
      va: "Prima verifica strutturata, mappatura periodica dell'esposizione o preparazione a interventi di hardening.",
      pt: "Prima di un rilascio critico, su applicazioni/API che trattano dati sensibili o su richiesta di clienti e partner.",
    },
  ],
  chiSono: {
    breadcrumb: "Chi sono",
    eyebrow: "OFFENSIVE SECURITY CONSULTANT · INDIPENDENTE",
    h1: "Matteo Di Liberto",
    lead: "Consulente indipendente in cybersecurity offensiva. Aiuto aziende, software house e partner IT a verificare la sicurezza reale di applicazioni, accessi e sistemi prima che una debolezza diventi un fermo operativo.",
    summaryCardTitle: "IN SINTESI",
    summaryItems: [
      { label: "Ruolo", value: "Consulente indipendente in cybersecurity offensiva" },
      {
        label: "Specializzazioni",
        value: "Ethical Hacking · Penetration Testing · Vulnerability Assessment",
      },
      { label: "Territorio", value: "Gallarate, Varese, Milano, Lombardia e da remoto" },
      { label: "Lingue operative", value: "Italiano · English · Deutsch" },
    ],
    missionHeading: "Perché mi occupo di cybersecurity offensiva",
    missionParagraphs: [
      "Molte aziende scoprono di essere vulnerabili soltanto quando un accesso viene compromesso o un software smette di funzionare. Fino a quel momento tutto sembra in ordine, ma nessuno ha messo davvero alla prova il sistema dal punto di vista di chi vuole forzarlo.",
      "La sicurezza offensiva serve esattamente a questo: verificare i fatti prima di un incidente, separando le segnalazioni teoriche dai rischi concreti che possono incidere su continuità operativa, dati e reputazione.",
    ],
    missionStatement:
      "Il mio obiettivo non è consegnare elenchi illeggibili di allarmi, ma evidenze tecniche verificabili e decisioni chiare per chi guida l'azienda o sviluppa il prodotto.",
    backgroundHeading: "Percorso tecnico e approccio",
    backgroundParagraphs: [
      "Il mio percorso nasce nell'informatica e nello sviluppo di sistemi applicativi e web. Conoscere come vengono progettati autenticazione, API, database e architetture moderne permette di ragionare sulle debolezze di logica applicativa che gli scanner automatici non vedono.",
      "Lavoro come professionista indipendente: non rivendo licenze, firewall o infrastrutture di terze parti. Questo mantiene le verifiche di sicurezza oggettive e consente di affiancare senza conflitti il reparto IT interno o il fornitore informatico già presente.",
    ],
    specializationsHeading: "Competenze e specializzazioni",
    primarySpecsTitle: "Focus principale — Offensive Cybersecurity",
    primarySpecs: [
      {
        title: "Penetration Testing manuale",
        detail:
          "Verifiche autorizzate su applicazioni web, API, controlli di accesso e perimetri esposti orientate alla logica applicativa e alla reale sfruttabilità.",
      },
      {
        title: "Vulnerability Assessment",
        detail:
          "Mappatura strutturata delle superfici esposte, verifica manuale dei risultati e prioritizzazione operativa per ridurre il rumore e concentrare gli interventi.",
      },
      {
        title: "Ethical Hacking & Security Assessment",
        detail:
          "Simulazione controllata di scenari di abuso su sistemi e flussi critici, con evidenze riproducibili per management e team tecnici.",
      },
    ],
    secondarySpecsTitle: "Background tecnico complementare",
    secondarySpecsNote:
      "Competenze informatiche di base che arricchiscono l'analisi offensiva e il dialogo con i team tecnici (distinte dai servizi commerciali autonomi):",
    secondarySpecs: [
      "Sviluppo software e comprensione delle architetture applicative",
      "Networking e analisi dei flussi di rete",
      "Tecnologie web moderne (frontend, backend, autenticazione e API)",
      "Principi di sviluppo sicuro (Secure Development)",
    ],
    educationHeading: "Formazione, esperienza associativa e percorsi in corso",
    educationIntro:
      "Trasparenza totale: il percorso universitario, i programmi formativi completati, l'esperienza associativa e la formazione specialistica in corso sono distinti esplicitamente dalle certificazioni.",
    educationItems: [
      {
        status: "FORMAZIONE UNIVERSITARIA",
        title: "Corso di laurea in Informatica",
        organization: "Università degli Studi dell'Insubria",
        detail:
          "Formazione universitaria in informatica: sistemi, reti, sviluppo software e basi di sicurezza informatica.",
      },
      {
        status: "FORMAZIONE SPECIALISTICA IN CORSO",
        title: "OffSec PEN-200",
        organization: "Offensive Security",
        detail:
          "Percorso di formazione specialistica in penetration testing, focalizzato sulle metodologie di valutazione della sicurezza, sull'analisi delle vulnerabilità e sulle esercitazioni pratiche in ambienti controllati.",
      },
      {
        status: "PERCORSO FORMATIVO",
        title: "CyberChallenge.IT",
        organization: "Programma nazionale di formazione in cybersecurity",
        detail:
          "Percorso formativo in cybersecurity su sicurezza applicativa, analisi delle vulnerabilità ed esercitazioni pratiche.",
      },
      {
        status: "FORMAZIONE SPECIALISTICA",
        title: "Formazione Cisco CyberOps",
        organization: "Cisco Networking Academy",
        detail:
          "Percorso formativo sulle operazioni di sicurezza informatica, monitoraggio e analisi degli incidenti (distinto da eventuali certificazioni d'esame).",
      },
      {
        status: "ESPERIENZA ASSOCIATIVA",
        title: "JEIns Consulting — Manager dell'area IT",
        organization: "Junior Enterprise — Università dell'Insubria",
        detail:
          "Ruolo di Manager dell'area IT nella Junior Enterprise universitaria: coordinamento tecnico, sviluppo progettuale e confronto con esigenze aziendali reali.",
      },
    ],
    evidenceHeading: "Progetti, laboratori ed evidenze pubbliche",
    evidenceIntro:
      "Prima ancora delle parole contano il metodo, la qualità del codice e la capacità di documentare in modo chiaro.",
    evidenceDistinctionNote:
      "Nota di trasparenza: i progetti dimostrativi, i laboratori tecnici e il codice pubblico rappresentano evidenze tecniche personali e sono sempre tenuti distinti dagli incarichi riservati svolti per aziende o partner.",
    evidenceItems: [
      {
        label: "CODICE & PROGETTI PUBBLICI",
        title: "Repository su GitHub",
        detail:
          "Progetti software, sperimentazioni tecniche e codice consultabile direttamente sul profilo GitHub pubblico.",
      },
      {
        label: "METODOLOGIA DOCUMENTATA",
        title: "Approccio Deconstruct · Exploit · Remediate",
        detail:
          "Processo in tre fasi pubblico e verificabile per passare dalla comprensione dei sistemi alla validazione pratica fino alle priorità di correzione.",
      },
      {
        label: "REPORTISTICA ORIENTATA ALLE DECISIONI",
        title: "Evidenze riproducibili e doppia lettura",
        detail:
          "Strutturazione separata per chi decide in azienda (rischio operativo e priorità) e per chi corregge tecnicamente (passi di riproduzione e indicazioni mirate).",
      },
    ],
    operationsHeading: "Operatività, territorio e lingue",
    operationsItems: [
      {
        label: "Area territoriale diretta",
        value: "Gallarate, Varese, Milano e provincia, Lombardia",
      },
      {
        label: "Operatività da remoto",
        value: "Tutta Italia ed Europa (in italiano, inglese e tedesco)",
      },
      {
        label: "Modello di lavoro",
        value: "Indipendente — ingaggi diretti con aziende o in affiancamento a MSP, fornitori IT e studi professionali",
      },
    ],
    profilesHeading: "Profili esterni verificabili",
    profilesIntro:
      "Le informazioni professionali presenti su questo sito sono coerenti con i profili pubblici ufficiali:",
    closingHeading: "Vuoi capire se ha senso una verifica sul tuo contesto?",
    closingBody:
      "Possiamo iniziare da una chiamata conoscitiva di trenta minuti su Google Meet: inquadriamo sistemi, rischi reali e priorità, senza impegno commerciale.",
  },
  penetrationTesting: {
    breadcrumb: "Penetration Testing",
    eyebrow: "SERVIZIO · CYBERSECURITY OFFENSIVA",
    h1: "Penetration Testing",
    lead: "Verifiche manuali e autorizzate su applicazioni web, API e superfici esposte per scoprire quali vulnerabilità sono realmente sfruttabili e qual è il loro impatto sulla tua azienda.",
    problemHeading: "Scoprire le vulnerabilità prima di un attaccante",
    problemParagraphs: [
      "Un'applicazione può superare tutti i test funzionali e operare ogni giorno senza errori visibili, ma consentire comunque a un utente malintenzionato di accedere a dati di altri clienti, aggirare un controllo di autorizzazione o compromettere un flusso critico.",
      "Gli strumenti automatici individuano configurazioni note, ma non comprendono la logica del tuo business. Un penetration test manuale mette alla prova i sistemi con lo stesso ragionamento di un attaccante reale, all'interno di regole d'ingaggio concordate e sicure.",
    ],
    problemStatement:
      "L'obiettivo non è accumulare segnalazioni teoriche, ma verificare cosa può essere effettivamente sfruttato e stabilire cosa correggere per primo.",
    scopeHeading: "Possibili perimetri da valutare",
    scopeIntro:
      "Ogni attività di security assessment viene preceduta da una valutazione del contesto, del perimetro tecnico e degli obiettivi aziendali. Su questa base vengono definite la metodologia, le condizioni operative e le modalità di esecuzione dell'incarico. I possibili perimetri e modalità valutabili prima dell'accettazione includono:",
    scopeItems: [
      {
        code: "01",
        title: "Applicazioni Web e portali aziendali",
        detail:
          "Autenticazione, gestione sessioni, privilegi tra ruoli, esposizione dati, vulnerabilità applicative OWASP e flussi operativi sensibili.",
      },
      {
        code: "02",
        title: "API e integrazioni applicative",
        detail:
          "Controlli di autorizzazione su endpoint REST/JSON, isolamento multi-tenant (IDOR/BOLA), validazione input e logica di business.",
      },
      {
        code: "03",
        title: "Superficie esterna e accessi",
        detail:
          "Servizi esposti pubblicamente, pannelli amministrativi, configurazioni critiche e punti di ingresso verso l'infrastruttura aziendale.",
      },
      {
        code: "04",
        title: "Verifica su codice e configurazioni (grey-box)",
        detail:
          "Quando utile e concordato, l'analisi combinata con accesso a credenziali di test o documentazione tecnica aumenta la profondità della verifica.",
      },
    ],
    whenHeading: "Quando è necessario un penetration test",
    whenItems: [
      {
        trigger: "Prima di un rilascio importante",
        detail:
          "Quando stai per lanciare un nuovo portale, un'area clienti, un SaaS o un'integrazione critica e vuoi evitare di esporre falle in produzione.",
      },
      {
        trigger: "Dopo evoluzioni architetturali o nuovi ruoli",
        detail:
          "Ogni nuova funzionalità, API o fornitore esterno può introdurre scorciatoie impreviste nei controlli di accesso.",
      },
      {
        trigger: "Richieste di clienti enterprise, partner o compliance",
        detail:
          "Quando clienti, assicurazioni o percorsi di adeguamento (inclusa la gestione del rischio tecnico) richiedono verifiche di sicurezza documentate.",
      },
      {
        trigger: "Verifica indipendente sul lavoro del team o del fornitore IT",
        detail:
          "Per ottenere una seconda opinione tecnica imparziale, senza sostituire chi già sviluppa o gestisce i sistemi.",
      },
    ],
    processHeading: "Come viene condotto",
    processIntro:
      "Il servizio segue il metodo operativo in tre fasi (Deconstruct, Exploit, Remediate) con un flusso trasparente concordato fin dall'inizio:",
    processSteps: [
      {
        step: "FASE 01",
        title: "Definizione scope e autorizzazione scritta",
        detail:
          "Chiarimento degli asset in perimetro, finestre operative, ambiente target (staging o produzione concordata), limiti di test e accordo di riservatezza.",
      },
      {
        step: "FASE 02",
        title: "Ricognizione e mappatura (Deconstruct)",
        detail:
          "Analisi dei flussi, dei ruoli utente, degli endpoint e dei punti di fiducia dell'applicazione o del perimetro.",
      },
      {
        step: "FASE 03",
        title: "Test manuale e validazione (Exploit)",
        detail:
          "Verifica controllata delle ipotesi di vulnerabilità, eliminazione dei falsi positivi e raccolta di evidenze riproducibili dell'impatto reale.",
      },
      {
        step: "FASE 04",
        title: "Reportistica e supporto alla comprensione (Remediate)",
        detail:
          "Consegna della documentazione esecutiva e tecnica e sessione di allineamento per rispondere alle domande del management o degli sviluppatori.",
      },
    ],
    deliverablesHeading: "Deliverable definibili nell'offerta",
    deliverablesIntro:
      "I deliverable effettivi (sintesi esecutiva, report tecnico, sessione di debriefing ed eventuale re-test) vengono definiti nell'offerta e nel perimetro concordato prima dell'avvio:",
    deliverables: [
      {
        audience: "PER IL MANAGEMENT",
        title: "Sintesi esecutiva e priorità di rischio",
        detail:
          "Quadro chiaro senza gergo inutile: quali rischi esistono, qual è l'impatto operativo potenziale e quali interventi meritano priorità immediata.",
      },
      {
        audience: "PER TEAM IT E SVILUPPATORI",
        title: "Report tecnico con evidenze riproducibili",
        detail:
          "Descrizione precisa di ogni vulnerabilità confermata, passi di riproduzione, contesto tecnico e indicazioni concrete di remediation.",
      },
      {
        audience: "ALLINEAMENTO FINALE",
        title: "Sessione di debriefing dedicata",
        detail:
          "Confronto diretto sui risultati emersi per chiarire dubbi implementativi con il team interno o con il fornitore informatico.",
      },
    ],
    pricingHeading: "Perimetro, tempistiche e preventivo",
    pricingIntro:
      "Ogni sistema ha complessità diversa: per serietà professionale non pubblico listini standard scollegati dal perimetro reale. Il preventivo viene formulato chiaramente dopo il primo confronto tecnico.",
    limitsTitle: "Condizioni e limiti operativi",
    limitsItems: [
      "Ogni test viene eseguito esclusivamente previa autorizzazione scritta del titolare dei sistemi e su un perimetro definito.",
      "Le attività sono progettate per evitare interruzioni di servizio; i test potenzialmente impattanti vengono concordati in ambienti dedicati o finestre protette.",
      "Ogni incarico viene valutato preliminarmente in base a contesto, complessità, fattibilità tecnica e condizioni operative prima dell'accettazione.",
      "Un penetration test fotografa lo stato di sicurezza del perimetro nel momento della verifica e riduce significativamente il rischio, ma non equivale a una garanzia assoluta contro minacce future.",
    ],
    variablesTitle: "Da quali variabili dipende il preventivo",
    variablesItems: [
      "Ampiezza del perimetro tecnico (applicazioni, endpoint API, ruoli utente o servizi esposti da valutare in fase di scoping).",
      "Complessità della logica applicativa e delle integrazioni con sistemi esterni.",
      "Modalità di esecuzione concordabile caso per caso (black-box, grey-box con account di test o documentazione tecnica).",
      "Deliverable inclusi nell'offerta (report tecnico, sintesi esecutiva, eventuale debriefing e re-test opzionale).",
    ],
    comparisonHeading: "Vulnerability Assessment o Penetration Testing?",
    comparisonIntro:
      "Se non sei sicuro di quale verifica sia più adatta al tuo punto di partenza, ecco la differenza pratica tra i due servizi:",
    faqHeading: "Domande frequenti sul Penetration Testing",
    faqs: [
      {
        question: "Il penetration test può bloccare il mio sito o il gestionale?",
        answer:
          "Il perimetro, le finestre orarie e i limiti operativi vengono concordati prima di iniziare. Quando possibile si lavora su ambienti di staging equivalenti alla produzione; in produzione si evitano test distruttivi o di saturazione non autorizzati.",
      },
      {
        question: "Serve condividere il codice sorgente?",
        answer:
          "Non è obbligatorio. Un test può essere svolto dall'esterno (black-box) oppure con credenziali di test e documentazione (grey-box), che di solito consente di impiegare meglio il tempo sulla logica applicativa e sui controlli di autorizzazione.",
      },
      {
        question: "In cosa differisce da una scansione automatica delle vulnerabilità?",
        answer:
          "Uno scanner elenca firme note e genera molti falsi positivi senza capire come funziona il tuo business. Il penetration test è guidato manualmente da un analista che verifica se una debolezza è realmente sfruttabile e quale impatto produce.",
      },
      {
        question: "Puoi collaborare direttamente con la nostra software house o il nostro fornitore IT?",
        answer:
          "Sì. L'obiettivo è affiancare chi gestisce o sviluppa il sistema, fornendo evidenze tecniche chiare per accelerare la correzione senza sovrapporsi al loro ruolo.",
      },
      {
        question: "Come vengono tutelati i dati aziendali durante la verifica?",
        answer:
          "Prima di avviare l'attività vengono definiti riservatezza (NDA), gestione dei dati eventualmente incontrati durante il test e consegna protetta del report esclusivamente ai referenti autorizzati.",
      },
    ],
    closingHeading: "Richiedere una valutazione iniziale",
    closingBody:
      "Prenota una chiamata di trenta minuti su Google Meet per descrivere il perimetro da verificare e ricevere un'indicazione chiara su approccio e preventivo.",
  },
  vulnerabilityAssessment: {
    breadcrumb: "Vulnerability Assessment",
    eyebrow: "SERVIZIO · ANALISI & PRIORITIZZAZIONE",
    h1: "Vulnerability Assessment",
    lead: "Valutazione sistematica di sistemi, servizi esposti e applicazioni per ottenere una mappa affidabile delle vulnerabilità reali, depurata dai falsi positivi e ordinata per priorità.",
    problemHeading: "Conoscere la propria esposizione prima di decidere dove intervenire",
    problemParagraphs: [
      "Senza una ricognizione ordinata, molte aziende rimandano gli interventi di sicurezza oppure spendono risorse su aspetti marginali trascurando configurazioni critiche, servizi obsoleti o accessi esposti.",
      "Un Vulnerability Assessment serio non si limita a lanciare uno strumento e consegnare un PDF da trecento pagine: unisce analisi sistematica e verifica manuale per consegnare un inventario chiaro e utilizzabile.",
    ],
    problemStatement:
      "Prima di correggere tutto in modo disordinato, serve sapere con precisione che cosa è esposto, quanto è critico e da dove conviene iniziare.",
    methodologyHeading: "Come viene condotto un Vulnerability Assessment",
    methodologyIntro:
      "Ogni attività di security assessment viene preceduta da una valutazione del contesto, del perimetro tecnico e degli obiettivi aziendali. Su questa base vengono definite metodologia, deliverable e condizioni operative:",
    methodologySteps: [
      {
        code: "01",
        title: "Mappatura del perimetro e degli asset esposti",
        detail:
          "Identificazione dei servizi, domini, applicazioni, porte e componenti effettivamente raggiungibili all'interno dello scope autorizzato.",
      },
      {
        code: "02",
        title: "Rilevazione sistematica delle criticità",
        detail:
          "Analisi combinata di configurazioni, versioni software, header/protocolli, meccanismi di esposizione e debolezze note.",
      },
      {
        code: "03",
        title: "Verifica manuale e rimozione dei falsi positivi",
        detail:
          "Controllo diretto delle segnalazioni più rilevanti per eliminare il rumore tipico degli scanner automatici.",
      },
      {
        code: "04",
        title: "Classificazione e piano di priorità",
        detail:
          "Ordinamento delle vulnerabilità in base all'esposizione effettiva e al rischio operativo per l'azienda, traducendo i risultati in interventi concreti.",
      },
    ],
    triageHeading: "Classificazione e prioritizzazione delle criticità",
    triageIntro:
      "Non tutte le vulnerabilità con lo stesso punteggio teorico hanno lo stesso peso nella tua azienda. La prioritizzazione considera quattro fattori reali:",
    triageCriteria: [
      {
        title: "Esposizione effettiva",
        detail:
          "Un servizio esposto direttamente su Internet senza autenticazione ha urgenza diversa da un componente isolato su rete interna.",
      },
      {
        title: "Impatto sui processi aziendali",
        detail:
          "Distinzione tra sistemi che sostengono fatturazione, dati clienti o operatività quotidiana e sistemi secondari.",
      },
      {
        title: "Facilità di abuso",
        detail:
          "Valutazione concreta della complessità necessaria per sfruttare la debolezza nel contesto reale.",
      },
      {
        title: "Sforzo di correzione",
        detail:
          "Evidenza delle azioni rapide ad alto impatto (quick win) rispetto agli interventi strutturali da pianificare.",
      },
    ],
    deliverablesHeading: "Deliverable definibili nell'offerta",
    deliverables: [
      {
        label: "INVENTARIO STRUTTURATO",
        title: "Elenco validato delle vulnerabilità",
        detail:
          "Mappa leggibile delle criticità riscontrate sul perimetro, depurata dai falsi positivi e organizzata per asset e gravità.",
      },
      {
        label: "PIANO DI PRIORITÀ",
        title: "Ordine chiaro di intervento",
        detail:
          "Distinzione netta tra ciò che richiede azione immediata, ciò che va pianificato nel breve periodo e i miglioramenti strutturali.",
      },
      {
        label: "INDICAZIONI OPERATIVE",
        title: "Guida pratica per IT e fornitori",
        detail:
          "Raccomandazioni concrete di hardening e aggiornamento utilizzabili subito dal reparto IT interno o dal fornitore informatico.",
      },
    ],
    comparisonHeading: "Differenze rispetto al Penetration Testing",
    comparisonIntro:
      "Vulnerability Assessment e Penetration Testing rispondono a due esigenze complementari. Questo confronto aiuta a capire da quale conviene partire:",
    faqHeading: "Domande frequenti sul Vulnerability Assessment",
    faqs: [
      {
        question: "Quando conviene iniziare da un Vulnerability Assessment anziché da un Penetration Test?",
        answer:
          "Quando è la prima volta che l'azienda verifica il proprio perimetro, quando esistono molti asset esposti da mappare o quando si vuole costruire una base ordinata prima di test offensivi più profondi.",
      },
      {
        question: "Consegnate semplicemente l'export di uno scanner automatico?",
        answer:
          "No. Gli strumenti automatici sono solo un supporto nella fase di ricognizione: i risultati vengono verificati manualmente per eliminare falsi positivi e ordinati secondo il contesto operativo reale dell'azienda.",
      },
      {
        question: "Il Vulnerability Assessment interferisce con l'operatività aziendale?",
        answer:
          "L'attività è progettata per essere non invasiva e si svolge su perimetro e finestre concordate, senza simulare attacchi distruttivi o interrompere i servizi.",
      },
      {
        question: "Dopo il Vulnerability Assessment possiamo approfondire con un Penetration Test?",
        answer:
          "Sì, è spesso il percorso più razionale: prima si risolvono le esposizioni evidenti emerse dal Vulnerability Assessment, poi si mette alla prova in profondità l'applicazione o il perimetro critico con un Penetration Test manuale.",
      },
      {
        question: "Quanto tempo richiede e come viene definito il preventivo?",
        answer:
          "Dipende dal numero di sistemi, domini o applicazioni in scope. Dopo una prima chiamata di 30 minuti su Google Meet è possibile definire chiaramente perimetro e proposta.",
      },
    ],
    closingHeading: "Vuoi avere un quadro chiaro delle vulnerabilità esposte?",
    closingBody:
      "Prenota un confronto iniziale di trenta minuti per capire se partire da un Vulnerability Assessment o passare direttamente a un Penetration Testing mirato.",
  },
  collaborazioni: {
    breadcrumb: "Collaborazioni",
    eyebrow: "PARTNER TECNICO INDIPENDENTE",
    h1: "Collaborazioni professionali",
    lead: "Proposta di collaborazione come partner tecnico indipendente per MSP, fornitori IT, software house, studi legali e consulenti GDPR, con modalità da concordare nel pieno rispetto di ruoli, riservatezza e relazione con il cliente.",
    independenceStatement:
      "Non sostituisco il tuo fornitore informatico. Affianco il suo lavoro con verifiche di sicurezza indipendenti.",
    independenceHeading: "Indipendenza tecnica: affiancamento, non competizione",
    independenceParagraphs: [
      "Molte realtà IT, software house e studi professionali hanno clienti che chiedono verifiche di sicurezza sempre più serie, ma mantenere internamente una risorsa dedicata al penetration testing manuale non è sempre sostenibile né necessario.",
      "Opero esclusivamente sul lato delle verifiche di sicurezza offensiva: non vendo hardware, licenze, hosting, sviluppo applicativo sostitutivo o gestione sistemistica. Questo elimina alla radice qualsiasi conflitto commerciale con il partner.",
    ],
    partnersHeading: "Con chi posso collaborare",
    partnersIntro:
      "Cinque contesti professionali per i quali è possibile strutturare una collaborazione tecnica indipendente, da definire in base alle esigenze operative:",
    partners: [
      {
        code: "01",
        role: "MSP (Managed Service Provider)",
        headline: "Estensione delle capacità di security testing",
        detail:
          "Affiancamento on-demand su penetration testing e vulnerability assessment per i clienti gestiti, integrando i servizi MSP con verifiche indipendenti.",
        outcome: "Offerta più completa verso i clienti finali, senza costi fissi di struttura.",
      },
      {
        code: "02",
        role: "Fornitori IT e System Integrator",
        headline: "Verifica indipendente delle infrastrutture",
        detail:
          "Validazione esterna e oggettiva di configurazioni, accessi e superfici esposte prima o dopo interventi infrastrutturali importanti.",
        outcome: "Evidenze chiare a supporto delle raccomandazioni di hardening già proposte al cliente.",
      },
      {
        code: "03",
        role: "Software House e Web Agency",
        headline: "Verifica della sicurezza applicativa",
        detail:
          "Test manuali su applicazioni web, API e controlli di autorizzazione prima del go-live o su release critiche, parlando la stessa lingua degli sviluppatori.",
        outcome: "Report riproducibili e mirati che il team dev può correggere rapidamente.",
      },
      {
        code: "04",
        role: "Studi Legali",
        headline: "Affiancamento tecnico nelle attività di competenza",
        detail:
          "Supporto tecnico indipendente per tradurre esposizioni informatiche e misure tecniche di sicurezza in quadri comprensibili nelle valutazioni di competenza dello studio.",
        outcome: "Interlocutore tecnico chiaro, oggettivo e riservato.",
      },
      {
        code: "05",
        role: "Consulenti GDPR e Data Protection",
        headline: "Supporto tecnico nella valutazione delle misure di sicurezza",
        detail:
          "Verifiche concrete sullo stato effettivo di sistemi, accessi e applicazioni a complemento dell'analisi documentale e organizzativa.",
        outcome: "Evidenze tecniche reali a supporto della valutazione del rischio.",
      },
    ],
    workflowHeading: "Modalità di affiancamento proposte, cliente finale e riservatezza",
    workflowIntro:
      "Ogni collaborazione viene costruita su misura prima dell'avvio: tutte le condizioni operative e contrattuali sono valutate e concordate caso per caso:",
    workflowPillars: [
      {
        title: "Gestione trasparente del rapporto con il cliente",
        detail:
          "Le modalità di interazione con il cliente finale — affiancamento come specialista esterno, eventuale white-label o subappalto tecnico — vengono valutate e definite contrattualmente caso per caso.",
      },
      {
        title: "Riservatezza e NDA su base contrattuale",
        detail:
          "Accordi di riservatezza (NDA), gestione dei dati e tutela della relazione commerciale tra partner e cliente finale vengono concordati formalmente prima di ogni attività.",
      },
      {
        title: "Perimetro, tempistiche e re-test concordati",
        detail:
          "Ogni verifica inizia solo con autorizzazione scritta del titolare dei sistemi; perimetro, tempistiche e l'eventuale re-test sono definiti di volta in volta senza SLA standard non applicabili.",
      },
      {
        title: "Report chiari per partner e cliente",
        detail:
          "Documentazione pensata per supportare il partner nella gestione della remediation, con sintesi comprensibile per il cliente finale e indicazioni tecniche azionabili.",
      },
    ],
    servicesHeading: "Servizi integrabili nelle collaborazioni",
    servicesIntro:
      "A seconda della maturità del cliente finale e dell'obiettivo del progetto, possiamo attivare uno dei due servizi principali:",
    closingHeading: "Valutiamo una collaborazione tecnica",
    closingBody:
      "Se gestisci un MSP, una società IT, una software house o uno studio professionale in Lombardia o in Italia, possiamo fare una chiamata di trenta minuti per capire come integrare le verifiche di sicurezza nei tuoi progetti.",
    partnerCta: "Prenota un confronto tra partner",
  },
  crossLinks: {
    homeServicesEyebrow: "SERVIZI & COLLABORAZIONI",
    homeServicesTitle: "DA DOVE VUOI APPROFONDIRE?",
    homeServicesLinks: {
      pt: "Penetration Testing",
      va: "Vulnerability Assessment",
      collaborazioni: "Collaborazioni per MSP, IT e Studi",
      chiSono: "Chi sono",
    },
    perChiServiceHint: {
      pmi: "Servizi consigliati per PMI:",
      startup: "Servizio mirato per prodotti software:",
      enterprise: "Approcci dedicati:",
    },
    methodologyServicesLabel: "Servizi in cui applico questo metodo:",
  },
};
