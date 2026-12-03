import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBlogBySlug } from "@/data/blogs";
import { allTowns } from "@/data/towns";
import { allCounties } from "@/data/counties";
import { getCityPageCopy } from "@/data/city-page-copy";
import { TOWN_ADJACENCY } from "@/data/town-neighbors";
import { PHONE_DISPLAY } from "@/data/business";
import { normalizeTitle } from "@/lib/seo-length";

// John's Round 5 brief (2 Dec 2026): rank the buying searches we already show for.
const titleOk = (t: string) => t.length >= 50 && t.length <= 60;
const descOk = (d: string) => d.length >= 140 && d.length <= 155 && d.includes(PHONE_DISPLAY);

describe("round 5: titles and descriptions", () => {
  it("Lake Glenville leads with Glenville Roofing Company", () => {
    const t = allTowns.find((x) => x.slug === "lake-glenville-nc")!;
    expect(normalizeTitle(t.metaTitle)).toBe("Glenville Roofing Company | Lake Glenville, NC | Highlander");
    expect(titleOk(normalizeTitle(t.metaTitle))).toBe(true);
    expect(descOk(t.metaDescription)).toBe(true);
    expect(t.h1).toMatch(/^Glenville Roofing Company/);
  });

  it("Macon County", () => {
    const c = allCounties.find((x) => x.slug === "macon-county")!;
    expect(titleOk(c.metaTitle)).toBe(true);
    expect(descOk(c.metaDescription)).toBe(true);
    for (const n of ["Otto", "Cowee", "Iotla", "Scaly Mountain"]) expect(c.places!.map((p) => p.name)).toContain(n);
  });

  it("cost guide and metal roofing", () => {
    const cost = readFileSync("src/pages/RoofingCostWNC.tsx", "utf8");
    expect(cost).toContain('title="New Roof Cost in North Carolina (2026) | Highlander"');
    expect(cost).toContain('id="cost-by-roof-type"');
    expect(cost).toContain('id="class-3-vs-class-4"');
    expect(cost).toContain('q: "How much does a new roof cost in North Carolina?"');
    expect(cost).toContain('q: "Are hail-resistant shingles worth the cost?"');
    expect(cost).toContain("data-mid-cta");
    const metal = readFileSync("src/pages/MetalRoofing.tsx", "utf8");
    expect(metal).toContain('title="WNC Metal Roofing Contractors | Free Estimate | Highlander"');
    expect(metal).toContain('id="metal-roof-quote"');
    expect(metal).toContain('q: "How do I get a metal roof quote?"');
    expect(metal).toContain('to="/blog/standing-seam-vs-exposed-fastener"');
  });

  const POSTS: [string, string, string][] = [
    ["hip-roof-vs-gable-roof", "Hip Roof vs Gable Roof", "/roofing/roof-replacement"],
    ["standing-seam-vs-exposed-fastener", "Standing Seam vs Exposed Fastener", "/roofing/metal"],
    ["drip-edge-vs-gutter-apron", "Drip Edge vs Gutter Apron", "/roofing/gutters"],
    ["shingle-blistering", "Roof Blistering vs Hail Damage", "/roofing/storm-damage"],
  ];
  it.each(POSTS)("%s: A vs B first, verdict, table, pros/cons, WNC section, money link, dated", (slug, phrase, money) => {
    const p = getBlogBySlug(slug)!;
    expect(p.metaTitle!.startsWith(phrase)).toBe(true);
    expect(titleOk(p.metaTitle!)).toBe(true);
    expect(descOk(p.metaDescription!)).toBe(true);
    // December 2026 guide: Quick answer boxes moved these four to 3 Dec.
    expect(p.updated).toBe("2026-12-03");
    expect(p.content).toMatch(/^For a mountain home|^Roof blistering vs hail damage comes down/);
    expect(p.content).toMatch(/\n\| /);
    expect(p.content).toMatch(/## Pros and cons/);
    expect(p.content).toMatch(/## What we install in WNC and why/);
    expect(p.content).toContain(`](${money})`);
    expect(p.content).toContain("](tel:+18285247773)");
  });

  it("hail damage and blistering cross-link instead of competing", () => {
    expect(getBlogBySlug("shingle-blistering")!.content).toContain("](/blog/hail-damage-roof)");
    expect(getBlogBySlug("hail-damage-roof")!.content).toContain("](/blog/shingle-blistering)");
  });

  it("partner backlinks stay", () => {
    expect(getBlogBySlug("hip-roof-vs-gable-roof")!.content).toContain("lahvaclc.com");
    expect(getBlogBySlug("shingle-blistering")!.content).toContain("smartroofingpros.com");
  });
});

describe("round 5: local proof and links", () => {
  it("Lake Glenville shows its real Brava project in the first screen", () => {
    const t = allTowns.find((x) => x.slug === "lake-glenville-nc")!;
    const copy = getCityPageCopy(t)!;
    expect(copy.featuredProject?.slug).toBe("brava-synthetic-shake-glenville");
    expect(copy.sectionHeading).toBe("Roofing in Glenville");
    expect(copy.intro).toMatch(/Glenville/);
    expect(copy.faqs.some((f) => /Glenville/.test(f.question))).toBe(true);
  });

  it("Lake Glenville, Highlands, Cashiers and Sapphire list each other as nearby", () => {
    const four = ["lake-glenville-nc", "highlands-nc", "cashiers-nc", "sapphire-nc"];
    for (const a of four) for (const b of four) if (a !== b) expect(TOWN_ADJACENCY[a], `${a} -> ${b}`).toContain(b);
  });

  it("the cost guide links every hand-written city page", () => {
    const cost = readFileSync("src/pages/RoofingCostWNC.tsx", "utf8");
    for (const s of ["franklin-nc", "highlands-nc", "cashiers-nc", "lake-glenville-nc", "sylva-nc", "waynesville-nc", "murphy-nc", "hayesville-nc", "lake-toxaway-nc"]) {
      expect(cost, s).toContain(`"/service-areas/${s}"`);
    }
  });

  it("homepage shows the Franklin headquarters and links the Franklin service page", () => {
    const home = readFileSync("src/pages/Index.tsx", "utf8");
    expect(home).toContain('aria-labelledby="franklin-hq"');
    expect(home).toContain('to="/service-areas/franklin-nc"');
  });
});
