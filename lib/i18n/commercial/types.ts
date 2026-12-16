export interface FaqEntry {
  question: string;
  answer: string;
}

export interface ComparisonRow {
  dimension: string;
  va: string;
  pt: string;
}

export interface CommercialCopy {
  common: {
    homeBreadcrumb: string;
    bookCallCta: string;
    directCallCta: string;
    exploreMethodCta: string;
    explorePtCta: string;
    exploreVaCta: string;
    explorePartnershipsCta: string;
    exploreAboutCta: string;
    vaColumnLabel: string;
    ptColumnLabel: string;
    dimensionColumnLabel: string;
  };
  comparisonRows: readonly ComparisonRow[];
  chiSono: {
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    summaryCardTitle: string;
    summaryItems: ReadonlyArray<{ label: string; value: string }>;
    missionHeading: string;
    missionParagraphs: readonly string[];
    missionStatement: string;
    backgroundHeading: string;
    backgroundParagraphs: readonly string[];
    specializationsHeading: string;
    primarySpecsTitle: string;
    primarySpecs: ReadonlyArray<{ title: string; detail: string }>;
    secondarySpecsTitle: string;
    secondarySpecsNote: string;
    secondarySpecs: readonly string[];
    educationHeading: string;
    educationIntro: string;
    educationItems: ReadonlyArray<{
      status: string;
      title: string;
      organization: string;
      detail: string;
    }>;
    evidenceHeading: string;
    evidenceIntro: string;
    evidenceDistinctionNote: string;
    evidenceItems: ReadonlyArray<{ label: string; title: string; detail: string }>;
    operationsHeading: string;
    operationsItems: ReadonlyArray<{ label: string; value: string }>;
    profilesHeading: string;
    profilesIntro: string;
    closingHeading: string;
    closingBody: string;
  };
  penetrationTesting: {
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    problemHeading: string;
    problemParagraphs: readonly string[];
    problemStatement: string;
    scopeHeading: string;
    scopeIntro: string;
    scopeItems: ReadonlyArray<{ code: string; title: string; detail: string }>;
    whenHeading: string;
    whenItems: ReadonlyArray<{ trigger: string; detail: string }>;
    processHeading: string;
    processIntro: string;
    processSteps: ReadonlyArray<{ step: string; title: string; detail: string }>;
    deliverablesHeading: string;
    deliverablesIntro: string;
    deliverables: ReadonlyArray<{ audience: string; title: string; detail: string }>;
    pricingHeading: string;
    pricingIntro: string;
    limitsTitle: string;
    limitsItems: readonly string[];
    variablesTitle: string;
    variablesItems: readonly string[];
    comparisonHeading: string;
    comparisonIntro: string;
    faqHeading: string;
    faqs: readonly FaqEntry[];
    closingHeading: string;
    closingBody: string;
  };
  vulnerabilityAssessment: {
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    problemHeading: string;
    problemParagraphs: readonly string[];
    problemStatement: string;
    methodologyHeading: string;
    methodologyIntro: string;
    methodologySteps: ReadonlyArray<{ code: string; title: string; detail: string }>;
    triageHeading: string;
    triageIntro: string;
    triageCriteria: ReadonlyArray<{ title: string; detail: string }>;
    deliverablesHeading: string;
    deliverables: ReadonlyArray<{ label: string; title: string; detail: string }>;
    comparisonHeading: string;
    comparisonIntro: string;
    faqHeading: string;
    faqs: readonly FaqEntry[];
    closingHeading: string;
    closingBody: string;
  };
  collaborazioni: {
    breadcrumb: string;
    eyebrow: string;
    h1: string;
    lead: string;
    independenceStatement: string;
    independenceHeading: string;
    independenceParagraphs: readonly string[];
    partnersHeading: string;
    partnersIntro: string;
    partners: ReadonlyArray<{
      code: string;
      role: string;
      headline: string;
      detail: string;
      outcome: string;
    }>;
    workflowHeading: string;
    workflowIntro: string;
    workflowPillars: ReadonlyArray<{ title: string; detail: string }>;
    servicesHeading: string;
    servicesIntro: string;
    closingHeading: string;
    closingBody: string;
    partnerCta: string;
  };
  crossLinks: {
    homeServicesEyebrow: string;
    homeServicesTitle: string;
    homeServicesLinks: {
      pt: string;
      va: string;
      collaborazioni: string;
      chiSono: string;
    };
    perChiServiceHint: {
      pmi: string;
      startup: string;
      enterprise: string;
    };
    methodologyServicesLabel: string;
  };
}
