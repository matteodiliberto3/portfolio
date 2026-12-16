/**
 * Production-safe, strictly READ-ONLY (GET-only) SEO & GEO acceptance test suite.
 * Never performs POST/PUT/PATCH/DELETE mutations, never creates bookings,
 * never modifies Google Calendar, and never sends emails or notifications.
 *
 * Usage:
 *   Local build:  npm run test:seo
 *   Production:   SEO_TEST_BASE_URL=https://matteodiliberto.it npm run test:seo
 */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import net from "node:net";
import test, { after, before } from "node:test";

const CANONICAL_ORIGIN = "https://matteodiliberto.it";
const LINKEDIN_URL = "https://it.linkedin.com/in/matteo-di-liberto-567441204";
const GITHUB_URL = "https://github.com/matteodiliberto3";

let baseUrl = process.env.SEO_TEST_BASE_URL?.replace(/\/$/, "") ?? "";
const isPreview =
  process.env.SEO_TEST_ENV === "preview" ||
  /\.vercel\.app$/i.test(baseUrl ? new URL(baseUrl).hostname : "");
const authHeaders = process.env.VERCEL_AUTOMATION_BYPASS_SECRET
  ? { "x-vercel-protection-bypass": process.env.VERCEL_AUTOMATION_BYPASS_SECRET }
  : {};

function reqHeaders(extra = {}) {
  return { ...authHeaders, ...extra };
}

const FORBIDDEN_TITLE_PATTERNS = [
  /ingegnere informatico/i,
  /computer engineer/i,
  /informatikingenieur/i,
  /design engineer/i,
];

const ROUTE_MATRIX = {
  home: { it: "/", en: "/en", de: "/de" },
  perChi: { it: "/per-chi", en: "/en/who-its-for", de: "/de/fuer-wen" },
  metodologia: { it: "/metodologia", en: "/en/methodology", de: "/de/methodik" },
  prenota: { it: "/prenota", en: "/en/book", de: "/de/termin" },
  chiSono: { it: "/chi-sono", en: "/en/about", de: "/de/ueber-mich" },
  penetrationTesting: {
    it: "/servizi/penetration-testing",
    en: "/en/services/penetration-testing",
    de: "/de/leistungen/penetrationstests",
  },
  vulnerabilityAssessment: {
    it: "/servizi/vulnerability-assessment",
    en: "/en/services/vulnerability-assessment",
    de: "/de/leistungen/schwachstellenanalyse",
  },
  collaborazioni: {
    it: "/collaborazioni",
    en: "/en/partnerships",
    de: "/de/partnerschaften",
  },
  sceglierePenetrationTester: {
    it: "/guide/come-scegliere-penetration-tester",
    en: "/en/guides/how-to-choose-a-penetration-tester",
    de: "/de/ratgeber/penetrationstester-auswaehlen",
  },
};

const P1_ROUTE_KEYS = [
  "chiSono",
  "penetrationTesting",
  "vulnerabilityAssessment",
  "collaborazioni",
];

const GUIDE_ROUTE_KEYS = ["sceglierePenetrationTester"];

const CR001_EXPECTED_CITATIONS = [
  "https://csrc.nist.gov/pubs/sp/800/115/final",
  "https://owasp.org/projects/web-security-testing-guide",
  "https://wstg.owasp.org/v4.2/3-The_OWASP_Testing_Framework/1-Penetration_Testing_Methodologies/",
  "https://www.crest-approved.org/services/penetration-testing/",
];

const FORBIDDEN_ECONOMIC_PATTERNS_CR001 = [
  /€/,
  /\bEUR\b/i,
  /\bpriceRange\b/i,
  /\bPriceSpecification\b/i,
  /tariff[ae]\s+giornalier[ae]/i,
  /fasci[ae]\s+di\s+prezzo/i,
  /listino\s+prezzi/i,
  /calcolatore\s+(?:di\s+)?(?:costi|prezzi|preventivo)/i,
  /costo-penetration-test/i,
  /penetration-testing-cost/i,
  /penetrationstest-kosten/i,
];

const LOCALES = ["it", "en", "de"];
const ROUTE_KEYS = Object.keys(ROUTE_MATRIX);

const ALL_PUBLIC_ROUTES = ROUTE_KEYS.flatMap((routeKey) =>
  LOCALES.map((locale) => ({
    routeKey,
    locale,
    path: ROUTE_MATRIX[routeKey][locale],
    canonicalUrl:
      ROUTE_MATRIX[routeKey][locale] === "/"
        ? CANONICAL_ORIGIN
        : `${CANONICAL_ORIGIN}${ROUTE_MATRIX[routeKey][locale]}`,
  })),
);

const EXPECTED_SEGMENT_COPY = {
  it: {
    pmi: "Se domani il tuo gestionale si fermasse",
    startup: "hai verificato cosa succede quando qualcuno prova ad abusarne",
    enterprise: "Avere molti controlli non significa aver verificato ogni punto critico",
  },
  en: {
    pmi: "If your core business software stopped tomorrow",
    startup: "Have you verified what happens when someone tries to abuse it",
    enterprise: "Having many controls in place does not mean every critical path has been tested",
  },
  de: {
    pmi: "Wenn Ihre zentrale Unternehmenssoftware morgen stillsteht",
    startup: "Haben Sie geprüft, was passiert, wenn es jemand gezielt missbraucht",
    enterprise: "Viele Kontrollinstanzen bedeuten nicht, dass jeder kritische Pfad geprüft wurde",
  },
};

const EXPECTED_LOCALE_MARKERS = {
  it: {
    ogLocale: "it_IT",
    role: "Consulente indipendente in cybersecurity offensiva",
    city: "Milano",
    region: "Lombardia",
  },
  en: {
    ogLocale: "en_US",
    role: "Independent Offensive Security Consultant",
    city: "Milan",
    region: "Lombardy",
  },
  de: {
    ogLocale: "de_DE",
    role: "Unabhängiger Berater für offensive IT-Sicherheit",
    city: "Mailand",
    region: "Lombardei",
  },
};

let serverProcess = null;

function findFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const addr = srv.address();
      const port = typeof addr === "object" && addr ? addr.port : 3199;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url, { redirect: "manual" });
      if (res.status >= 200 && res.status < 500) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Next.js server at ${url}`);
}

function stripScriptsAndStyles(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "");
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
}

function extractAttr(tag, name) {
  const re = new RegExp(`\\b${name}="([^"]*)"`, "i");
  const m = tag.match(re);
  return m ? decodeHtmlEntities(m[1]) : null;
}

function getLinkTags(html) {
  return html.match(/<link\b[^>]*>/gi) ?? [];
}

function getMetaTags(html) {
  return html.match(/<meta\b[^>]*>/gi) ?? [];
}

function getMetaContent(html, key, attr = "name") {
  for (const tag of getMetaTags(html)) {
    const val = extractAttr(tag, attr);
    if (val && val.toLowerCase() === key.toLowerCase()) {
      return extractAttr(tag, "content");
    }
  }
  return null;
}

function getJsonLdBlocks(html) {
  const matches = [
    ...html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  return matches.map((m) => JSON.parse(m[1]));
}

function getHeadings(visibleHtml, level) {
  const re = new RegExp(`<h${level}\\b[^>]*>([\\s\\S]*?)<\\/h${level}>`, "gi");
  return [...visibleHtml.matchAll(re)].map((m) =>
    decodeHtmlEntities(m[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()),
  );
}

function getAnchorTags(visibleHtml) {
  return [...visibleHtml.matchAll(/<a\b([^>]*)>/gi)].map((m) => m[0]);
}

function getArticleBlocks(visibleHtml) {
  return [...visibleHtml.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/gi)].map((m) => ({
    openTag: `<article ${m[1]}>`,
    innerHtml: m[2],
    text: decodeHtmlEntities(m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()),
  }));
}

function getAlternatesMap(html) {
  const alternates = new Map();
  for (const tag of getLinkTags(html)) {
    if (extractAttr(tag, "rel") === "alternate") {
      const hreflang = extractAttr(tag, "hreflang");
      const href = extractAttr(tag, "href");
      if (hreflang && href) alternates.set(hreflang, href);
    }
  }
  return alternates;
}

before(async () => {
  if (baseUrl) return;
  const port = await findFreePort();
  baseUrl = `http://127.0.0.1:${port}`;
  const isWin = process.platform === "win32";
  serverProcess = spawn(
    isWin ? "cmd.exe" : "npx",
    isWin
      ? ["/c", "npx", "next", "start", "-H", "127.0.0.1", "-p", String(port)]
      : ["next", "start", "-H", "127.0.0.1", "-p", String(port)],
    {
      stdio: "ignore",
      env: { ...process.env, NODE_ENV: "production" },
    },
  );
  await waitForServer(`${baseUrl}/`);
});

after(() => {
  if (!serverProcess) return;
  if (process.platform === "win32" && serverProcess.pid) {
    spawn("taskkill", ["/pid", String(serverProcess.pid), "/T", "/F"], {
      stdio: "ignore",
    });
  } else {
    serverProcess.kill("SIGTERM");
  }
});

test("All 27 public routes return HTTP 200 without redirects and correct <html lang>", async () => {
  for (const entry of ALL_PUBLIC_ROUTES) {
    const res = await fetch(`${baseUrl}${entry.path}`, {
      headers: reqHeaders(),
      redirect: "manual",
    });
    assert.equal(
      res.status,
      200,
      `Expected HTTP 200 for ${entry.path}, got ${res.status}`,
    );
    const html = await res.text();
    const langMatch = html.match(/<html\b[^>]*\blang="([^"]+)"/i);
    assert.ok(langMatch, `Missing <html lang> on ${entry.path}`);
    assert.equal(
      langMatch[1],
      entry.locale,
      `Expected <html lang="${entry.locale}"> on ${entry.path}, got "${langMatch[1]}"`,
    );

    const robotsMeta = (getMetaContent(html, "robots", "name") ?? "").toLowerCase();
    if (isPreview) {
      assert.match(
        robotsMeta,
        /noindex/,
        `Preview route ${entry.path} MUST emit noindex, got "${robotsMeta}"`,
      );
    } else {
      assert.match(
        robotsMeta,
        /\bindex\b/,
        `Production/local route ${entry.path} MUST allow indexing, got "${robotsMeta}"`,
      );
      assert.equal(
        /noindex/.test(robotsMeta),
        false,
        `Production/local route ${entry.path} MUST NOT emit noindex`,
      );
    }
  }
});

test("Language is strictly URL-driven: cookies and Accept-Language never alter route language", async () => {
  const cases = [
    {
      name: "Root / with NO cookies and NO Accept-Language -> IT",
      path: "/",
      headers: {},
      expectedLang: "it",
      expectedSubstring: "Funzionare",
    },
    {
      name: "Root / with EN cookie and DE Accept-Language -> still IT",
      path: "/",
      headers: {
        Cookie: "site-locale=en",
        "Accept-Language": "de-DE,de;q=0.9,en;q=0.8",
      },
      expectedLang: "it",
      expectedSubstring: "Funzionare",
    },
    {
      name: "/en with IT cookie and IT Accept-Language -> still EN",
      path: "/en",
      headers: {
        Cookie: "site-locale=it",
        "Accept-Language": "it-IT,it;q=0.9",
      },
      expectedLang: "en",
      expectedSubstring: "Working properly",
    },
    {
      name: "/de with IT cookie and EN Accept-Language -> still DE",
      path: "/de",
      headers: {
        Cookie: "site-locale=it",
        "Accept-Language": "en-US,en;q=0.9",
      },
      expectedLang: "de",
      expectedSubstring: "Funktionieren",
    },
  ];

  for (const tc of cases) {
    const res = await fetch(`${baseUrl}${tc.path}`, {
      headers: reqHeaders(tc.headers),
      redirect: "manual",
    });
    assert.equal(res.status, 200, tc.name);
    const html = await res.text();
    const visibleHtml = stripScriptsAndStyles(html);
    const langMatch = html.match(/<html\b[^>]*\blang="([^"]+)"/i);
    assert.equal(langMatch?.[1], tc.expectedLang, tc.name);
    assert.ok(
      visibleHtml.includes(tc.expectedSubstring),
      `${tc.name}: expected "${tc.expectedSubstring}" in SSR HTML`,
    );
  }
});

test("Canonical, strictly reciprocal hreflang cross-checks, x-default, title, description, OG & Twitter", async () => {
  const seenTitles = new Map();
  const pageAlternates = new Map();

  for (const entry of ALL_PUBLIC_ROUTES) {
    const res = await fetch(`${baseUrl}${entry.path}`, { headers: reqHeaders() });
    const html = await res.text();
    const links = getLinkTags(html);

    // Self-referencing canonical, never localhost/127.0.0.1/www/vercel.app
    const canonicals = links.filter((t) => extractAttr(t, "rel") === "canonical");
    assert.equal(canonicals.length, 1, `Expected 1 canonical tag on ${entry.path}`);
    const canonicalHref = extractAttr(canonicals[0], "href");
    assert.equal(canonicalHref, entry.canonicalUrl, `Canonical mismatch on ${entry.path}`);
    assert.equal(/localhost|127\.0\.0\.1|www\.|\.vercel\.app/i.test(canonicalHref), false);

    // Hreflang + x-default
    const alternates = getAlternatesMap(html);
    pageAlternates.set(entry.canonicalUrl, alternates);

    for (const loc of LOCALES) {
      const targetPath = ROUTE_MATRIX[entry.routeKey][loc];
      const expectedHref =
        targetPath === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${targetPath}`;
      assert.equal(alternates.get(loc), expectedHref, `hreflang="${loc}" mismatch on ${entry.path}`);
    }
    const expectedDefaultPath = ROUTE_MATRIX[entry.routeKey].it;
    const expectedDefault =
      expectedDefaultPath === "/" ? CANONICAL_ORIGIN : `${CANONICAL_ORIGIN}${expectedDefaultPath}`;
    assert.equal(alternates.get("x-default"), expectedDefault, `x-default mismatch on ${entry.path}`);

    // Unique title & meta description
    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    assert.ok(titleMatch && titleMatch[1].trim().length > 10, `Missing/short title on ${entry.path}`);
    const title = decodeHtmlEntities(titleMatch[1].trim());
    assert.ok(
      !seenTitles.has(title),
      `Duplicate title "${title}" shared between ${seenTitles.get(title)} and ${entry.path}`,
    );
    seenTitles.set(title, entry.path);

    const desc = getMetaContent(html, "description", "name");
    assert.ok(desc && desc.length >= 60, `Missing/short meta description on ${entry.path}`);

    // OpenGraph & Twitter
    assert.equal(
      getMetaContent(html, "og:locale", "property"),
      EXPECTED_LOCALE_MARKERS[entry.locale].ogLocale,
      `og:locale mismatch on ${entry.path}`,
    );
    assert.equal(
      getMetaContent(html, "og:url", "property"),
      entry.canonicalUrl,
      `og:url mismatch on ${entry.path}`,
    );
    assert.ok(getMetaContent(html, "og:title", "property"), `Missing og:title on ${entry.path}`);
    assert.ok(getMetaContent(html, "og:description", "property"), `Missing og:description on ${entry.path}`);
    const ogImage = getMetaContent(html, "og:image", "property");
    assert.ok(
      ogImage?.startsWith(`${CANONICAL_ORIGIN}/opengraph-image`),
      `og:image must resolve to canonical origin on ${entry.path}, got "${ogImage}"`,
    );
    assert.equal(
      getMetaContent(html, "twitter:card", "name"),
      "summary_large_image",
      `Missing twitter:card on ${entry.path}`,
    );
  }

  // Strict reciprocity verification: every page A -> B hreflang must have matching B -> A link
  for (const entry of ALL_PUBLIC_ROUTES) {
    const altsA = pageAlternates.get(entry.canonicalUrl);
    for (const [langCode, targetUrl] of altsA.entries()) {
      if (langCode === "x-default") continue;
      const altsB = pageAlternates.get(targetUrl);
      assert.ok(altsB, `hreflang target ${targetUrl} from ${entry.canonicalUrl} was not in canonical set`);
      assert.equal(
        altsB.get(entry.locale),
        entry.canonicalUrl,
        `Non-reciprocal hreflang: ${entry.canonicalUrl} links to ${targetUrl}, but ${targetUrl} does not link back to ${entry.canonicalUrl}`,
      );
    }
  }
});

test("SSR HTML, HTML-parser extraction, WAI-ARIA, and no-JS fallback on /per-chi, /en/who-its-for, /de/fuer-wen", async () => {
  for (const locale of LOCALES) {
    const path = ROUTE_MATRIX.perChi[locale];
    const res = await fetch(`${baseUrl}${path}`, { headers: reqHeaders() });
    const html = await res.text();
    const visibleHtml = stripScriptsAndStyles(html);

    // 1. Real HTML <article role="tabpanel"> elements extracted outside <script>
    const articles = getArticleBlocks(visibleHtml);
    assert.equal(articles.length, 3, `Expected 3 <article> elements on ${path}, got ${articles.length}`);

    // 2. WAI-ARIA tablist / tab / tabpanel wiring
    assert.ok(visibleHtml.includes('role="tablist"'), `Missing role="tablist" on ${path}`);
    for (const segKey of ["pmi", "startup", "enterprise"]) {
      assert.ok(
        visibleHtml.includes(`id="per-chi-tab-${segKey}"`) &&
          visibleHtml.includes(`aria-controls="per-chi-panel-${segKey}"`),
        `Missing WAI-ARIA tab wiring for "${segKey}" on ${path}`,
      );
      const panel = articles.find(
        (a) => extractAttr(a.openTag, "id") === `per-chi-panel-${segKey}`,
      );
      assert.ok(panel, `Missing <article id="per-chi-panel-${segKey}"> on ${path}`);
      assert.equal(extractAttr(panel.openTag, "role"), "tabpanel");
      assert.equal(extractAttr(panel.openTag, "aria-labelledby"), `per-chi-tab-${segKey}`);
      assert.ok(
        panel.text.includes(EXPECTED_SEGMENT_COPY[locale][segKey]),
        `HTML-extracted text for "${segKey}" missing expected copy on ${path}`,
      );
    }

    // 3. Heading outline inside SSR HTML
    assert.equal(getHeadings(visibleHtml, 1).length, 1, `Expected 1 H1 on ${path}`);
    assert.equal(getHeadings(visibleHtml, 2).length, 3, `Expected 3 H2 on ${path}`);
    assert.equal(getHeadings(visibleHtml, 3).length, 3, `Expected 3 H3 on ${path}`);
    assert.equal(getHeadings(visibleHtml, 4).length, 6, `Expected 6 H4 on ${path}`);

    // 4. No-JS progressive enhancement fallback present in SSR HTML
    assert.match(
      html,
      /<noscript>[\s\S]*cyber-chapter-grid\[hidden\][\s\S]*display:\s*grid/i,
      `Missing <noscript> CSS fallback for no-JS accessibility on ${path}`,
    );
  }
});

test("Heading hierarchy is valid across all public routes", async () => {
  for (const entry of ALL_PUBLIC_ROUTES) {
    const res = await fetch(`${baseUrl}${entry.path}`, { headers: reqHeaders() });
    const html = await res.text();
    const visibleHtml = stripScriptsAndStyles(html);

    const h1s = getHeadings(visibleHtml, 1);
    const h2s = getHeadings(visibleHtml, 2);

    assert.equal(h1s.length, 1, `Expected exactly 1 H1 on ${entry.path}, got ${h1s.length}`);
    if (entry.routeKey === "home") {
      assert.ok(h2s.length >= 4, `Expected >=4 H2 headings on ${entry.path}`);
    } else if (entry.routeKey === "metodologia") {
      assert.equal(h2s.length, 3, `Expected 3 H2 pillar headings on ${entry.path}`);
    } else if (entry.routeKey === "perChi") {
      assert.equal(h2s.length, 3, `Expected 3 H2 segment headings on ${entry.path}`);
    } else if (P1_ROUTE_KEYS.includes(entry.routeKey)) {
      assert.ok(h2s.length >= 5, `Expected >=5 H2 headings on P1 commercial page ${entry.path}, got ${h2s.length}`);
    } else if (GUIDE_ROUTE_KEYS.includes(entry.routeKey)) {
      assert.ok(h2s.length >= 11, `Expected >=11 H2 headings on guide page ${entry.path}, got ${h2s.length}`);
    }
  }
});

test("JSON-LD validity, stable @id anchors, Entity SEO consistency, and zero outdated titles", async () => {
  for (const entry of ALL_PUBLIC_ROUTES) {
    const res = await fetch(`${baseUrl}${entry.path}`, { headers: reqHeaders() });
    const html = await res.text();

    for (const pattern of FORBIDDEN_TITLE_PATTERNS) {
      assert.equal(pattern.test(html), false, `Outdated title matched ${pattern} on ${entry.path}`);
    }

    const blocks = getJsonLdBlocks(html);
    const expectedBlocks =
      P1_ROUTE_KEYS.includes(entry.routeKey) || GUIDE_ROUTE_KEYS.includes(entry.routeKey) ? 2 : 1;
    assert.equal(
      blocks.length,
      expectedBlocks,
      `Expected ${expectedBlocks} JSON-LD script block(s) on ${entry.path}, got ${blocks.length}`,
    );
    const allNodes = blocks.flatMap((b) => (Array.isArray(b["@graph"]) ? b["@graph"] : [b]));
    const rawJsonLd = JSON.stringify(blocks);
    assert.equal(
      /"priceRange"|"PriceSpecification"|"price"\s*:/i.test(rawJsonLd),
      false,
      `Economic JSON-LD markup is forbidden on ${entry.path}`,
    );
    const person = allNodes.find((n) => n["@type"] === "Person");
    const website = allNodes.find((n) => n["@type"] === "WebSite");
    const service = allNodes.find((n) => n["@type"] === "ProfessionalService");

    assert.ok(person && website && service, `Incomplete base JSON-LD graph on ${entry.path}`);

    if (entry.routeKey === "chiSono") {
      const profile = allNodes.find((n) => n["@type"] === "ProfilePage");
      const breadcrumb = allNodes.find((n) => n["@type"] === "BreadcrumbList");
      assert.ok(profile, `Missing ProfilePage JSON-LD on ${entry.path}`);
      assert.equal(profile.mainEntity?.["@id"], `${CANONICAL_ORIGIN}/#person`);
      assert.ok(breadcrumb, `Missing BreadcrumbList JSON-LD on ${entry.path}`);
    } else if (
      entry.routeKey === "penetrationTesting" ||
      entry.routeKey === "vulnerabilityAssessment" ||
      entry.routeKey === "collaborazioni"
    ) {
      const detailService = allNodes.find((n) => n["@type"] === "Service");
      const breadcrumb = allNodes.find((n) => n["@type"] === "BreadcrumbList");
      assert.ok(detailService, `Missing Service JSON-LD on ${entry.path}`);
      assert.equal(detailService.provider?.["@id"], `${CANONICAL_ORIGIN}/#person`);
      assert.ok(breadcrumb, `Missing BreadcrumbList JSON-LD on ${entry.path}`);
    } else if (entry.routeKey === "sceglierePenetrationTester") {
      const article = allNodes.find((n) => n["@type"] === "Article");
      const breadcrumb = allNodes.find((n) => n["@type"] === "BreadcrumbList");
      assert.ok(article, `Missing Article JSON-LD on ${entry.path}`);
      assert.equal(article.author?.["@id"], `${CANONICAL_ORIGIN}/#person`);
      assert.equal(article.publisher?.["@id"], `${CANONICAL_ORIGIN}/#person`);
      assert.equal(article.datePublished, "2026-12-16");
      assert.equal(article.dateModified, "2026-12-16");
      assert.ok(
        Array.isArray(article.citation) &&
          CR001_EXPECTED_CITATIONS.every((u) => article.citation.includes(u)),
        `Article.citation missing verified methodological URLs on ${entry.path}`,
      );
      assert.ok(breadcrumb, `Missing BreadcrumbList JSON-LD on ${entry.path}`);
      const pageBlockRaw = JSON.stringify(blocks[1]);
      assert.equal(
        /"Offer"|"PriceSpecification"|"priceRange"/i.test(pageBlockRaw),
        false,
        `Guide page JSON-LD MUST NOT emit Offer/PriceSpecification on ${entry.path}`,
      );
    }
    assert.equal(person["@id"], `${CANONICAL_ORIGIN}/#person`);
    assert.equal(website["@id"], `${CANONICAL_ORIGIN}/#website`);
    assert.equal(service["@id"], `${CANONICAL_ORIGIN}/#service`);
    assert.equal(website.publisher?.["@id"], `${CANONICAL_ORIGIN}/#person`);
    assert.equal(service.founder?.["@id"], `${CANONICAL_ORIGIN}/#person`);

    assert.equal(person.name, "Matteo Di Liberto");
    assert.ok(
      Array.isArray(person.sameAs) &&
        person.sameAs.includes(LINKEDIN_URL) &&
        person.sameAs.includes(GITHUB_URL),
      `Person.sameAs must include LinkedIn and GitHub on ${entry.path}`,
    );
    assert.ok(
      person.knowsAbout.includes("Offensive Cybersecurity") &&
        person.knowsAbout.includes("Ethical Hacking") &&
        person.knowsAbout.includes("Penetration Testing") &&
        person.knowsAbout.includes("Vulnerability Assessment"),
      `Person.knowsAbout missing primary offensive security topics on ${entry.path}`,
    );

    const areaNames = service.areaServed.map((a) => a.name);
    assert.ok(areaNames.includes("Gallarate"));
    assert.ok(areaNames.includes("Varese"));
    assert.ok(areaNames.includes(EXPECTED_LOCALE_MARKERS[entry.locale].city));
    assert.ok(areaNames.includes(EXPECTED_LOCALE_MARKERS[entry.locale].region));

    if (entry.routeKey === "home") {
      const visibleHtml = stripScriptsAndStyles(html);
      assert.ok(visibleHtml.includes(EXPECTED_LOCALE_MARKERS[entry.locale].role));
      assert.ok(visibleHtml.includes("Gallarate") && visibleHtml.includes("Varese"));
      assert.ok(visibleHtml.includes(LINKEDIN_URL) && visibleHtml.includes(GITHUB_URL));
    }
  }
});

test("Internal links are localized per language and all discovered public routes return 200", async () => {
  const checkedPaths = new Set();

  for (const entry of ALL_PUBLIC_ROUTES) {
    const res = await fetch(`${baseUrl}${entry.path}`, { headers: reqHeaders() });
    const visibleHtml = stripScriptsAndStyles(await res.text());
    const anchors = getAnchorTags(visibleHtml);

    for (const loc of LOCALES) {
      const siblingPath = ROUTE_MATRIX[entry.routeKey][loc];
      const hasSwitcherLink = anchors.some(
        (tag) =>
          extractAttr(tag, "href") === siblingPath &&
          extractAttr(tag, "hreflang") === loc,
      );
      assert.ok(
        hasSwitcherLink,
        `Missing language switcher link to ${siblingPath} (hreflang=${loc}) on ${entry.path}`,
      );
    }

    for (const tag of anchors) {
      const href = extractAttr(tag, "href");
      const hreflang = extractAttr(tag, "hreflang");
      if (!href || !href.startsWith("/") || hreflang) continue;

      const cleanPath = href.split("#")[0].split("?")[0] || "/";
      if (entry.locale === "en") {
        assert.ok(
          cleanPath === "/en" || cleanPath.startsWith("/en/"),
          `Unlocalized internal link "${href}" found on EN route ${entry.path}`,
        );
      } else if (entry.locale === "de") {
        assert.ok(
          cleanPath === "/de" || cleanPath.startsWith("/de/"),
          `Unlocalized internal link "${href}" found on DE route ${entry.path}`,
        );
      } else {
        assert.ok(
          !cleanPath.startsWith("/en") && !cleanPath.startsWith("/de"),
          `Cross-locale internal link "${href}" found on IT route ${entry.path}`,
        );
      }

      if (!checkedPaths.has(cleanPath)) {
        checkedPaths.add(cleanPath);
        const linkRes = await fetch(`${baseUrl}${cleanPath}`, {
          headers: reqHeaders(),
          redirect: "manual",
        });
        assert.equal(linkRes.status, 200, `Broken internal link "${cleanPath}" from ${entry.path}`);
      }
    }
  }
});

test("P1 commercial pages render full SSR content and semantic internal cross-links", async () => {
  for (const locale of LOCALES) {
    const ptPath = ROUTE_MATRIX.penetrationTesting[locale];
    const vaPath = ROUTE_MATRIX.vulnerabilityAssessment[locale];
    const partnerPath = ROUTE_MATRIX.collaborazioni[locale];
    const aboutPath = ROUTE_MATRIX.chiSono[locale];
    const bookPath = ROUTE_MATRIX.prenota[locale];

    // Penetration Testing <-> Vulnerability Assessment + booking
    const ptHtml = stripScriptsAndStyles(
      await (await fetch(`${baseUrl}${ptPath}`, { headers: reqHeaders() })).text(),
    );
    assert.ok(ptHtml.includes(`href="${vaPath}"`), `${ptPath} must link to ${vaPath}`);
    assert.ok(ptHtml.includes(`href="${bookPath}"`), `${ptPath} must link to ${bookPath}`);
    assert.ok(ptHtml.includes("<table"), `${ptPath} must include semantic comparison <table>`);

    const vaHtml = stripScriptsAndStyles(
      await (await fetch(`${baseUrl}${vaPath}`, { headers: reqHeaders() })).text(),
    );
    assert.ok(vaHtml.includes(`href="${ptPath}"`), `${vaPath} must link to ${ptPath}`);
    assert.ok(vaHtml.includes(`href="${bookPath}"`), `${vaPath} must link to ${bookPath}`);
    assert.ok(vaHtml.includes("<table"), `${vaPath} must include semantic comparison <table>`);

    // Partnerships -> PT, VA, booking
    const partnerHtml = stripScriptsAndStyles(
      await (await fetch(`${baseUrl}${partnerPath}`, { headers: reqHeaders() })).text(),
    );
    assert.ok(partnerHtml.includes(`href="${ptPath}"`), `${partnerPath} must link to ${ptPath}`);
    assert.ok(partnerHtml.includes(`href="${vaPath}"`), `${partnerPath} must link to ${vaPath}`);
    assert.ok(partnerHtml.includes(`href="${bookPath}"`), `${partnerPath} must link to ${bookPath}`);
    assert.ok(partnerHtml.includes("MSP"), `${partnerPath} must mention MSP`);

    // About -> LinkedIn, GitHub, PT, booking
    const aboutHtml = stripScriptsAndStyles(
      await (await fetch(`${baseUrl}${aboutPath}`, { headers: reqHeaders() })).text(),
    );
    assert.ok(aboutHtml.includes(LINKEDIN_URL), `${aboutPath} must link to LinkedIn`);
    assert.ok(aboutHtml.includes(GITHUB_URL), `${aboutPath} must link to GitHub`);
    assert.ok(aboutHtml.includes(`href="${bookPath}"`), `${aboutPath} must link to ${bookPath}`);
  }
});

test("CR-001 Selection Guide renders SSR content, 12-criterion framework, verified sources, internal links, and zero economic data", async () => {
  for (const locale of LOCALES) {
    const guidePath = ROUTE_MATRIX.sceglierePenetrationTester[locale];
    const res = await fetch(`${baseUrl}${guidePath}`, { headers: reqHeaders() });
    assert.equal(res.status, 200);
    const html = await res.text();
    const visibleHtml = stripScriptsAndStyles(html);

    // Article OpenGraph type
    assert.equal(
      getMetaContent(html, "og:type", "property"),
      "article",
      `Expected og:type="article" on ${guidePath}`,
    );

    // Verified official methodological citations visible in SSR HTML
    for (const url of CR001_EXPECTED_CITATIONS) {
      assert.ok(
        visibleHtml.includes(url),
        `Missing verified source URL ${url} in visible SSR HTML on ${guidePath}`,
      );
    }

    // Printable 12-criterion Selection Framework present in SSR HTML without JS
    assert.ok(visibleHtml.includes("id=\"selection-framework\""), `Missing #selection-framework on ${guidePath}`);
    for (const num of ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"]) {
      assert.ok(
        visibleHtml.includes(`>${num}</span>`),
        `Missing Selection Framework criterion ${num} in SSR HTML on ${guidePath}`,
      );
    }
    assert.ok(visibleHtml.includes("☐"), `Missing printable checkboxes in Selection Framework on ${guidePath}`);

    // Required internal links from CR-001 to all 6 target pages
    for (const targetKey of [
      "chiSono",
      "metodologia",
      "penetrationTesting",
      "vulnerabilityAssessment",
      "collaborazioni",
      "prenota",
    ]) {
      const targetPath = ROUTE_MATRIX[targetKey][locale];
      assert.ok(
        visibleHtml.includes(`href="${targetPath}"`),
        `${guidePath} must link internally to ${targetPath}`,
      );
    }

    // Back-link from Penetration Testing page to CR-001
    const ptPath = ROUTE_MATRIX.penetrationTesting[locale];
    const ptVisible = stripScriptsAndStyles(
      await (await fetch(`${baseUrl}${ptPath}`, { headers: reqHeaders() })).text(),
    );
    assert.ok(
      ptVisible.includes(`href="${guidePath}"`),
      `${ptPath} must link to selection guide ${guidePath}`,
    );

    // Permanent zero-economic-information guardrail
    for (const pattern of FORBIDDEN_ECONOMIC_PATTERNS_CR001) {
      assert.equal(
        pattern.test(html),
        false,
        `Forbidden economic pattern ${pattern} matched on ${guidePath}`,
      );
    }
  }
});

test("sitemap.xml includes all 27 canonical URLs with reciprocal hreflang and excludes noindex/redirect/pricing URLs", async () => {
  const res = await fetch(`${baseUrl}/sitemap.xml`, { headers: reqHeaders() });
  assert.equal(res.status, 200);
  assert.ok((res.headers.get("content-type") ?? "").includes("xml"));
  const xml = await res.text();

  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(locs.length, ALL_PUBLIC_ROUTES.length);

  for (const entry of ALL_PUBLIC_ROUTES) {
    assert.ok(locs.includes(entry.canonicalUrl), `Missing ${entry.canonicalUrl} in sitemap.xml`);
  }

  for (const excluded of [
    "/note",
    "/cybersecurity",
    "/laboratorio",
    "costo-penetration-test",
    "penetration-testing-cost",
    "penetrationstest-kosten",
  ]) {
    assert.equal(xml.includes(excluded), false, `Sitemap must not include ${excluded}`);
  }

  assert.ok(xml.includes('hreflang="it"'));
  assert.ok(xml.includes('hreflang="en"'));
  assert.ok(xml.includes('hreflang="de"'));
  assert.ok(xml.includes('hreflang="x-default"'));
});

test("robots.txt enforces environment-appropriate policy (disallow on preview, allow on production)", async () => {
  const res = await fetch(`${baseUrl}/robots.txt`, { headers: reqHeaders() });
  assert.equal(res.status, 200);
  const txt = await res.text();

  assert.match(txt, /User-Agent:\s*\*/i);
  if (isPreview) {
    assert.match(txt, /Disallow:\s*\/(?:\s|$)/i, "Preview robots.txt must Disallow: /");
    assert.equal(/Allow:\s*\//i.test(txt), false, "Preview robots.txt must not Allow: /");
  } else {
    assert.match(txt, /Allow:\s*\//i);
    assert.match(txt, /Disallow:\s*\/api\//i);
    assert.match(txt, /Sitemap:\s*https:\/\/matteodiliberto\.it\/sitemap\.xml/i);
    assert.equal(/Host:\s*https?:\/\//i.test(txt), false);
    assert.equal(/GPTBot|ClaudeBot|CCBot/i.test(txt), false);
  }
});

test("llms.txt is valid, synchronized with Entity SSOT, lists all 27 canonical URLs, and exposes zero pricing", async () => {
  const res = await fetch(`${baseUrl}/llms.txt`, { headers: reqHeaders() });
  assert.equal(res.status, 200);
  assert.ok((res.headers.get("content-type") ?? "").includes("text/plain"));
  const txt = await res.text();

  assert.ok(txt.includes("Matteo Di Liberto"));
  assert.ok(txt.includes("Independent Offensive Security Consultant"));
  assert.ok(txt.includes("Consulente indipendente in cybersecurity offensiva"));
  assert.ok(txt.includes("Unabhängiger Berater für offensive IT-Sicherheit"));
  assert.ok(txt.includes(LINKEDIN_URL));
  assert.ok(txt.includes(GITHUB_URL));
  assert.ok(txt.includes("Gallarate") && txt.includes("Varese") && txt.includes("Milano") && txt.includes("Lombardia"));

  for (const entry of ALL_PUBLIC_ROUTES) {
    assert.ok(txt.includes(entry.canonicalUrl), `llms.txt missing ${entry.canonicalUrl}`);
  }
  for (const pattern of FORBIDDEN_TITLE_PATTERNS) {
    assert.equal(pattern.test(txt), false, `Outdated title ${pattern} found in llms.txt`);
  }
  for (const pattern of FORBIDDEN_ECONOMIC_PATTERNS_CR001) {
    assert.equal(pattern.test(txt), false, `Forbidden economic pattern ${pattern} found in llms.txt`);
  }
});

test("OpenGraph and Twitter social images return HTTP 200 PNG", async () => {
  for (const imgPath of ["/opengraph-image", "/twitter-image"]) {
    const res = await fetch(`${baseUrl}${imgPath}`, { headers: reqHeaders() });
    assert.equal(res.status, 200, `${imgPath} failed with ${res.status}`);
    assert.ok((res.headers.get("content-type") ?? "").includes("image/png"));
  }
});

test("Previously existing routes work without redirect loops (/cybersecurity, /laboratorio, /note)", async () => {
  for (const legacyPath of ["/cybersecurity", "/laboratorio"]) {
    const res = await fetch(`${baseUrl}${legacyPath}`, {
      headers: reqHeaders(),
      redirect: "manual",
    });
    assert.ok([301, 307, 308].includes(res.status), `Expected redirect on ${legacyPath}, got ${res.status}`);
    const loc = res.headers.get("location") ?? "";
    assert.ok(loc === "/" || loc.endsWith("/"), `Unexpected redirect target "${loc}" for ${legacyPath}`);
    const finalRes = await fetch(`${baseUrl}${legacyPath}`, {
      headers: reqHeaders(),
      redirect: "follow",
    });
    assert.equal(finalRes.status, 200);
  }

  const noteRes = await fetch(`${baseUrl}/note`, {
    headers: reqHeaders(),
    redirect: "manual",
  });
  assert.equal(noteRes.status, 200);
  assert.match(getMetaContent(await noteRes.text(), "robots", "name") ?? "", /noindex/i);
});

test("Negative tests: non-existent routes and unsupported locales return HTTP 404 with noindex", async () => {
  const invalidPaths = [
    "/pagina-inesistente-seo-check",
    "/en/does-not-exist",
    "/de/nicht-vorhanden",
    "/fr",
    "/es/home",
  ];

  for (const p of invalidPaths) {
    const res = await fetch(`${baseUrl}${p}`, {
      headers: reqHeaders(),
      redirect: "manual",
    });
    assert.equal(res.status, 404, `Expected HTTP 404 for invalid path ${p}, got ${res.status}`);
    const html = await res.text();
    const robots = getMetaContent(html, "robots", "name") ?? "";
    assert.match(robots, /noindex/i, `404 page at ${p} must emit noindex`);
  }
});

test("Read-only Booking availability API check (GET-only, zero side effects)", async () => {
  const dispOk = await fetch(`${baseUrl}/api/disponibilita?mese=2026-12&locale=it`, {
    headers: reqHeaders(),
  });
  assert.equal(dispOk.status, 200);
  const dispData = await dispOk.json();
  assert.ok(dispData.window && dispData.timeZone && dispData.slotMinutes);

  const dispBadEn = await fetch(`${baseUrl}/api/disponibilita?mese=invalid&locale=en`, {
    headers: reqHeaders(),
  });
  assert.equal(dispBadEn.status, 400);
  const errEn = await dispBadEn.json();
  assert.equal(errEn.errorCode, "invalidMonth");
  assert.equal(errEn.error, "Invalid month.");

  const dispBadDe = await fetch(`${baseUrl}/api/disponibilita?mese=invalid&locale=de`, {
    headers: reqHeaders(),
  });
  assert.equal(dispBadDe.status, 400);
  const errDe = await dispBadDe.json();
  assert.equal(errDe.errorCode, "invalidMonth");
});
