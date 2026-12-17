import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { applyRule, loadRedirectRules } from "@redirect-rules";
import { blogPosts, isLinkableBlogPost } from "@/data/blogs";
import { allTowns } from "@/data/towns";
import { getCityPageCopy } from "@/data/city-page-copy";
import { BLOG_LABELS, SERVICE_RELATED, serviceRelatedLinks } from "@/components/ServiceInternalLinks";

// John's "Highlander SEO Round 3" handoff (30 Nov 2026, December core update prep).

const MERGES: Record<string, string> = {
  "/blog/metal-roofing-cost-wnc": "/roofing/metal/cost",
  "/blog/how-much-does-roof-cost-highlands-nc": "/roofing-cost-western-nc",
  "/blog/roof-lifespan-western-nc-by-material": "/blog/roof-lifespan-mountain-home-wnc",
  "/blog/roof-inspection-after-storm": "/blog/storm-damage-roof-inspection",
  "/blog/gutter-drainage-roof-problems-franklin-nc": "/blog/gutter-installation-franklin-nc",
  "/blog/roof-repair-vs-replacement-highlands-nc": "/service-areas/highlands-nc",
  "/blog/roofing-project-planning-highlands-nc": "/blog/roof-replacement-timeline",
};

const rules = loadRedirectRules();
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const inSitemap = (p: string) => sitemap.includes(`<loc>https://highlandernc.com${p}</loc>`);

describe("section 1: seven overlapping posts merged with 301s", () => {
  for (const [from, to] of Object.entries(MERGES)) {
    it(`${from} → ${to} in one forced hop, to a live page`, () => {
      for (const variant of [from, `${from}/`]) {
        const hit = applyRule(rules, variant);
        expect(hit?.rule.status, variant).toBe(301);
        expect(hit?.rule.force, variant).toBe(true);
        expect(hit?.to, variant).toBe(to);
      }
      // no chain: the target is not itself redirected, and it is a listed page
      expect(applyRule(rules, to.split("#")[0]), to).toBeNull();
      expect(inSitemap(to), to).toBe(true);
      expect(inSitemap(from), from).toBe(false);
      const post = blogPosts.find((p) => `/blog/${p.slug}` === from);
      expect(post && isLinkableBlogPost(post), from).toBe(false);
    });
  }

  it("no older rule points at a merged post (no chains)", () => {
    for (const r of rules) for (const from of Object.keys(MERGES)) expect(r.to, r.from).not.toBe(from);
  });

  it("no page links to a merged post", () => {
    for (const p of blogPosts.filter(isLinkableBlogPost)) {
      for (const from of Object.keys(MERGES)) {
        expect(p.content.includes(`(${from})`) || p.content.includes(`(https://highlandernc.com${from})`), `${p.slug} → ${from}`).toBe(false);
      }
    }
  });

  it("the redirect sitemap holds 194 URLs (174 + 21 on 14 Dec 2026, less the Transylvania hub restored 17 Dec) and each one redirects in one hop to a live page", () => {
    const xml = readFileSync("public/sitemap-redirects.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>https:\/\/highlandernc\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(194);
    expect(new Set(locs).size).toBe(194);
    for (const u of ["/construction/outdoor-living/outdoor-kitchens", "/construction/outdoor-kitchen", "/construction/fire-pit", "/outdoor-kitchens-and-grills", "/fire-pits-and-fireplaces"]) expect(locs).toContain(u);
    for (const from of Object.keys(MERGES)) expect(locs).toContain(from);
    for (const loc of locs) {
      const hit = applyRule(rules, loc);
      expect(hit?.rule.status, loc).toBe(301);
      expect(applyRule(rules, hit!.to.split("#")[0]), `${loc} → ${hit!.to} chains`).toBeNull();
    }
  });

  it("the moved sections landed on the surviving pages", () => {
    expect(readFileSync("src/pages/MetalRoofingCost.tsx", "utf8")).toContain('id="standing-seam-vs-exposed-fastener"');
    expect(readFileSync("src/pages/RoofingCostWNC.tsx", "utf8")).toContain('id="highlands"');
    const life = blogPosts.find((p) => p.slug === "roof-lifespan-mountain-home-wnc")!;
    expect(life.content).toMatch(/\| Natural slate \| 75–150 years \| 75\+ years \|/);
    expect(life.title).toBe("How Long Do Roofs Last in NC? Real Lifespans for Mountain Homes (2026)");
    expect(blogPosts.find((p) => p.slug === "gutter-installation-franklin-nc")!.content).toContain("Downspouts dumping at the foundation");
    expect(blogPosts.find((p) => p.slug === "storm-damage-roof-inspection")!.content).toContain("Your first 48 to 72 hours");
  });
});

const SERVICE_PAGES = [
  "StormDamage", "SyntheticRoofing", "RoofReplacement", "RoofRepair", "Gutters", "MetalRoofing",
  "SpecialtyRoofing", "CommercialRoofing", "Skylights", "ResidentialRoofing", "Siding", "ExteriorImprovements",
];

describe("section 2: repeated sections trimmed on the service pages", () => {
  const src = Object.fromEntries(SERVICE_PAGES.map((n) => [n, readFileSync(`src/pages/${n}.tsx`, "utf8")]));

  it('"Pick the next step", "Common concerns" and "Who shows up" blocks are gone', () => {
    for (const [n, s] of Object.entries(src)) {
      expect(s, n).not.toMatch(/<TieredOffer\b|<CommonConcerns\b|<WhoShowsUp\b/);
      expect(s, n).toMatch(/<NextStepLine\b/);
    }
  });

  it("scheduling block only on storm damage", () => {
    for (const [n, s] of Object.entries(src)) expect(/<SchedulingReality\b/.test(s), n).toBe(n === "StormDamage");
  });

  it("cost block only where its factors are specific to the service", () => {
    for (const [n, s] of Object.entries(src)) {
      const m = [...s.matchAll(/<CostContextBlock[^>]*variant="([a-z]+)"/g)].map((x) => x[1]);
      expect(m.length, n).toBeLessThanOrEqual(1);
    }
    const all = Object.values(src).join("\n");
    expect(all.match(/variant="roofing" \/>/g) ?? []).toHaveLength(1); // roof replacement only
  });

  it("reviews only where they are about that service", () => {
    for (const n of ["SyntheticRoofing", "SpecialtyRoofing", "Skylights", "ResidentialRoofing"]) {
      expect(src[n], n).not.toContain("<AttributedReviews");
    }
  });

  it("one related-links block per page, at most five links, all live", () => {
    for (const [n, s] of Object.entries(src)) {
      expect(s, n).not.toMatch(/<RelatedLinks\b|<RelatedGuides\b/);
      expect((s.match(/<ServiceInternalLinks\b/g) ?? []).length, n).toBeLessThanOrEqual(1);
    }
    for (const slug of Object.keys(SERVICE_RELATED)) {
      const links = serviceRelatedLinks(slug);
      expect(links.length, slug).toBeGreaterThanOrEqual(4);
      expect(links.length, slug).toBeLessThanOrEqual(5);
      for (const l of links) expect(applyRule(rules, l.href), `${slug} ${l.href}`).toBeNull();
    }
    // the hand-kept blog labels match live, linkable posts
    for (const [s, title] of Object.entries(BLOG_LABELS)) {
      const post = blogPosts.find((p) => p.slug === s);
      expect(post && isLinkableBlogPost(post), s).toBe(true);
      expect(post!.title, s).toBe(title);
    }
  });
});

// The handoff's exact questions ("architect's" written as "designer's": banned word).
const PDF_QUESTIONS: Record<string, string[]> = {
  "franklin-nc": ["How much does a roof replacement cost in Franklin, NC?" /* HL-03 rename */, "How long will a new roof last in Franklin?", "Should I repair or replace after a storm in Franklin?"],
  "highlands-nc": ["What's the best roof for a house at 4,000 ft in Highlands?", "How much does a metal roof cost in Highlands?", "Can you replace my roof while I'm away for the season?"],
  "waynesville-nc": ["Why does my Waynesville roof get ice dams?", "Can a historic home in Waynesville get a metal roof?", "How long does a re-roof take in Waynesville?"],
  "cashiers-nc": ["Why is there moss on my Cashiers roof?", "Is Brava synthetic shake worth it in Cashiers?", "Should we rebuild our deck with composite in Cashiers?"],
  "sylva-nc": ["Do you have a showroom in Sylva?", "Can you fix a roof between tenants on a Sylva rental?", "What roof problems are most common in Sylva?"],
  "murphy-nc": ["Metal or shingles for a Murphy home?", "Can you work around my vacation rental bookings?", "Who handles permits in Murphy?"],
  "hayesville-nc": ["What's the best decking for Lake Chatuge?", "Can you build an outdoor kitchen on our lakefront deck?", "Do lake houses need a different roof?"],
  "lake-toxaway-nc": ["My metal roof leaks at the screws. Do I need a new roof?", "Can you build to our designer's plans?", "Standing seam or Brava for a lake lodge?"],
};

describe("section 4: long-question Q&As on the eight city pages", () => {
  const townPage = readFileSync("src/pages/TownPage.tsx", "utf8");
  it("every hand-written city page links the cost hub (What a roof costs in {town})", () => {
    expect(townPage).toContain("What a roof costs in ${town.name}");
    expect(townPage).toContain('"/roofing-cost-western-nc#highlands"');
    expect(townPage).toMatch(/moreLinks\.map/);
  });
  for (const [slug, wanted] of Object.entries(PDF_QUESTIONS)) {
    it(`${slug}: the handoff's three questions, live links, no brackets, no duplicates`, () => {
      const town = allTowns.find((t) => t.slug === slug)!;
      const copy = getCityPageCopy(town)!;
      const questions = copy.faqs.map((f) => f.question);
      for (const q of wanted) expect(questions, slug).toContain(q);
      expect(new Set(questions).size, slug).toBe(questions.length);
      for (const f of copy.faqs) {
        expect(`${f.question} ${f.answer}`, slug).not.toMatch(/[[\]]|architect/i);
        if (f.link) expect(applyRule(rules, f.link.href.split("#")[0]), `${slug} ${f.link.href}`).toBeNull();
      }
    });
  }
});

describe("outdoor kitchens merged into outdoor living (no real project)", () => {
  it("301s in one hop to the outdoor living section and is gone from the sitemap", () => {
    for (const v of ["/construction/outdoor-living/outdoor-kitchens", "/construction/outdoor-living/outdoor-kitchens/"]) {
      const hit = applyRule(rules, v);
      expect(hit?.rule.force, v).toBe(true);
      expect(hit?.to, v).toBe("/construction/outdoor-living#outdoor-kitchens");
    }
    expect(inSitemap("/construction/outdoor-living/outdoor-kitchens")).toBe(false);
    expect(readFileSync("src/content/construction/outdoor-living.ts", "utf8")).toContain('id: "outdoor-kitchens"');
    for (const r of rules) expect(r.to, r.from).not.toBe("/construction/outdoor-living/outdoor-kitchens");
  });
});

describe("duplicate Lovable domain closed (1 Dec 2026)", () => {
  const html = readFileSync("index.html", "utf8");
  const head = html.slice(html.indexOf("<head>"), html.indexOf("</head>"));
  it("the host redirect is the first thing in <head>, before analytics and the app bundle", () => {
    expect(head.trimStart().slice("<head>".length).trimStart().startsWith("<script>")).toBe(true);
    const redirectAt = head.indexOf("western-wnc-dominate.lovable.app");
    expect(redirectAt).toBeGreaterThan(-1);
    for (const later of ["googletagmanager", "/src/main.tsx"]) {
      const at = html.indexOf(later);
      if (at > -1) expect(at, later).toBeGreaterThan(redirectAt);
    }
  });
  it("matches exact hostnames only and keeps path, query and hash", () => {
    expect(head).toContain("h === 'western-wnc-dominate.lovable.app' || h === 'www.highlandernc.com'");
    expect(head).toContain("location.replace('https://highlandernc.com' + location.pathname + location.search + location.hash)");
    expect(head.replace(/\/\*[\s\S]*?\*\//g, "")).not.toMatch(/lovableproject|endsWith|indexOf\('lovable/); // no wildcard host matching (comments aside)
    expect(head).toContain("'noindex, nofollow'");
  });
});

describe("round 4: every redirect-sitemap URL lands on an indexable sitemap page", () => {
  const sitemapLocs = new Set([...sitemap.matchAll(/<loc>https:\/\/highlandernc\.com([^<]+)<\/loc>/g)].map((m) => m[1]));
  const redirectLocs = [...readFileSync("public/sitemap-redirects.xml", "utf8").matchAll(/<loc>https:\/\/highlandernc\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
  it("one 301, final page listed in sitemap.xml (so not noindex), never a noindexed hub", () => {
    for (const loc of redirectLocs) {
      const hit = applyRule(rules, loc);
      expect(hit?.rule.status, loc).toBe(301);
      const to = hit!.to.split("#")[0];
      expect(applyRule(rules, to), `${loc} -> ${to} chains`).toBeNull();
      expect(sitemapLocs.has(to), `${loc} -> ${to} is not in sitemap.xml`).toBe(true);
      expect(to, loc).not.toMatch(/^\/service-areas\/(asheville|hendersonville)-nc$/);
    }
  });
  it("14 Dec 2026: Hendersonville roof repair is retired to the main roof repair page", () => {
    expect(applyRule(rules, "/service-areas/hendersonville-nc/roof-repair")?.to).toBe("/roofing/roof-repair");
    expect(sitemapLocs.has("/service-areas/hendersonville-nc/roof-repair")).toBe(false);
  });
  it("no rule anywhere targets the two noindexed hubs", () => {
    for (const r of rules) expect(r.to.replace(/\/$/, ""), r.from).not.toMatch(/\/service-areas\/(asheville|hendersonville)-nc$/);
  });
});
