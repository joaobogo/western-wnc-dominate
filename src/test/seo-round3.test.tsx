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
  "/blog/roof-inspection-after-storm": "/blog/storm-damage-roof-inspection_1",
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

  it("the redirect sitemap holds 169 URLs and each one redirects in one hop to a live page", () => {
    const xml = readFileSync("public/sitemap-redirects.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>https:\/\/highlandernc\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(169);
    expect(new Set(locs).size).toBe(169);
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
    expect(blogPosts.find((p) => p.slug === "storm-damage-roof-inspection_1")!.content).toContain("Your first 48 to 72 hours");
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

const CITIES = ["franklin-nc", "highlands-nc", "waynesville-nc", "cashiers-nc", "sylva-nc", "murphy-nc", "hayesville-nc", "lake-toxaway-nc"];

describe("section 4: long-question Q&As on the eight city pages", () => {
  for (const slug of CITIES) {
    it(`${slug}: links the cost hub and the deeper guides, no brackets`, () => {
      const town = allTowns.find((t) => t.slug === slug)!;
      const copy = getCityPageCopy(town)!;
      const links = copy.faqs.flatMap((f) => (f.link ? [f.link] : []));
      expect(links.some((l) => l.href.startsWith("/roofing-cost-western-nc")), slug).toBe(true);
      expect(links.length, slug).toBeGreaterThanOrEqual(3);
      for (const l of links) expect(applyRule(rules, l.href.split("#")[0]), `${slug} ${l.href}`).toBeNull();
      for (const f of copy.faqs) {
        expect(`${f.question} ${f.answer}`, slug).not.toMatch(/[[\]]|architect/i);
      }
      const questions = copy.faqs.map((f) => f.question);
      expect(new Set(questions).size, slug).toBe(questions.length);
    });
  }
});
