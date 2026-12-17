import { describe, it, expect } from "vitest";
import { normalizeTitle, normalizeDescription } from "@/lib/seo-length";
import { REVIEW_LINE, napLine, FRANKLIN, SYLVA } from "@/data/business";
import { towns } from "@/data/towns";
import { homeFaqs } from "@/data/home-faqs";

// P3.6 — on-page targeting for the homepage and the four core town pages.
const CORE = ["franklin-nc", "highlands-nc", "cashiers-nc", "sylva-nc"];
const town = (slug: string) => towns.find((t) => t.slug === slug)!;

describe("homepage head (P3.6)", () => {
  const title = "Roofing & Construction Company in Franklin, NC | Highlander";
  const description = `Roofing in Franklin, Highlands, Cashiers, Sylva and Western NC, with construction for additions, renovations and outdoor living. ${REVIEW_LINE}.`;

  it("description survives the 160-char guard with the rating line intact", () => {
    expect(description.length).toBeLessThanOrEqual(160);
    expect(normalizeDescription(description)).toBe(description);
    expect(normalizeDescription(description)).toContain(REVIEW_LINE);
    expect(description.startsWith("Roofing in Franklin")).toBe(true);
    expect(description).toContain("construction");
  });

  it("title fits the 60-char guard and keeps the primary keyword first", () => {
    const rendered = normalizeTitle(title);
    expect(rendered.length).toBeLessThanOrEqual(60);
    expect(rendered.startsWith("Roofing & Construction Company in Franklin, NC")).toBe(true);
  });

  it("both showroom NAP lines come from business.ts", () => {
    expect(napLine(FRANKLIN)).toBe("40 Depot Street, Franklin, NC 28734");
    expect(napLine(SYLVA)).toBe("28 Cross Stitch Mountain Rd, Sylva, NC 28779");
  });

  it("homepage FAQ questions exist for the FAQPage schema", () => {
    expect(homeFaqs.length).toBeGreaterThan(3);
  });
});

// SEO handoff (30 Nov 2026), section 4: John wrote new titles and H1s for
// Franklin, Highlands, Waynesville and Cashiers. Each renders in full (no cut
// words) inside the 60-char guard; the brand suffix gives way to the keywords.
const HANDOFF_HEADS: Record<string, { title: string; h1: string | undefined }> = {
  // Franklin updated 5 Dec 2026 (John): Macon County added; "roofing macon nc" sat at position 8 in Search Console.
  // Site Fix Spec 17 Dec 2026 (HL-03): title, H1 and a separate subhead.
  "franklin-nc": { title: "Franklin, NC Roofers | Repair & Replacement | Highlander", h1: "Roofers in Franklin, NC" },
  "highlands-nc": { title: "Highlands, NC Roofers | Standing Seam & Brava | Highlander", h1: "Highlands, NC Roofers for the Plateau" },
  "waynesville-nc": { title: "Waynesville, NC Roofers | Re-roofs & Metal | Highlander", h1: "Waynesville, NC Roofing — From Historic Main Street to Lake Junaluska" },
  "cashiers-nc": { title: "Cashiers, NC Roofers | Metal & Brava Shake | Highlander", h1: "Cashiers, NC Roofing for Rain, Fog and Wooded Lots" },
  // Round 2 (30 Nov 2026, evening).
  "sylva-nc": { title: "Sylva, NC Roofers & Showroom | Highlander", h1: "Roofers in Sylva, NC — Our Jackson County Showroom Is Right Here" },
  "murphy-nc": { title: "Murphy, NC Roofing: Homes, Rentals & Hiwassee Lake Houses", h1: "Murphy, NC Roofing — From Town Center to Hiwassee Lake" },
  "hayesville-nc": { title: "Hayesville, NC Roofing & Lakefront Decks: Lake Chatuge", h1: "Hayesville, NC Roofing and Lakefront Building on Lake Chatuge" },
  "lake-toxaway-nc": { title: "Lake Toxaway Roofing: Standing Seam & Shake for Lake Homes", h1: "Lake Toxaway, NC Roofing: Metal, Brava Shake & Additions" },
  // Site Fix Spec 17 Dec 2026 (HL-12): Waynesville, Cashiers and Sylva titles,
  // Cashiers and Lake Toxaway H1s (≤60, town first), and the five below (their
  // H1 stays the template default, so no h1 field in towns.ts).
  "cullowhee-nc": { title: "Cullowhee, NC Roofing & Roof Repair | Highlander", h1: undefined },
  "dillsboro-nc": { title: "Dillsboro, NC Roofing & Roof Replacement | Highlander", h1: undefined },
  "brevard-nc": { title: "Brevard, NC Roofers | Metal & Shingle Roofs | Highlander", h1: undefined },
  "sapphire-nc": { title: "Sapphire, NC Roofing: Standing Seam & Brava | Highlander", h1: undefined },
  "cherokee-nc": { title: "Cherokee, NC Roofing & Roof Repair | Highlander", h1: undefined },
  // Round 5 (2 Dec 2026): "glenville roofing company" ranked #16 with no clicks.
  "lake-glenville-nc": { title: "Glenville Roofing Company | Lake Glenville, NC | Highlander", h1: "Glenville Roofing Company — Lake Glenville, NC" },
};

describe("handoff city pages (30 Nov 2026)", () => {
  it.each(Object.keys(HANDOFF_HEADS))("%s renders the handoff title in full and its H1", (slug) => {
    const t = town(slug);
    const rendered = normalizeTitle(t.metaTitle);
    expect(rendered).toBe(HANDOFF_HEADS[slug].title);
    expect(rendered.length).toBeLessThanOrEqual(60);
    expect(t.h1).toBe(HANDOFF_HEADS[slug].h1);
    // The description is published whole, never trimmed mid-thought.
    expect(t.metaDescription.length).toBeLessThanOrEqual(160);
    expect(normalizeDescription(t.metaDescription)).toBe(t.metaDescription);
  });
});

describe("core town pages (P3.6)", () => {
  it.each(CORE.filter((s) => !HANDOFF_HEADS[s]))("%s has a 'Roofers in <Town>, NC' title and a hand-written H1", (slug) => {
    const t = town(slug);
    expect(t.metaTitle.startsWith(`Roofers in ${t.name}, NC`)).toBe(true);
    const rendered = normalizeTitle(t.metaTitle);
    expect(rendered.length).toBeLessThanOrEqual(60);
    expect(rendered.startsWith(`Roofers in ${t.name}, NC`)).toBe(true);
    expect(t.h1).toBeTruthy();
    expect(t.h1!.startsWith(`Roofers in ${t.name}, NC`)).toBe(true);
  });

  it("rendered core titles are unique", () => {
    const rendered = CORE.map((s) => normalizeTitle(town(s).metaTitle));
    expect(new Set(rendered).size).toBe(rendered.length);
  });

  it("no other town borrowed a core H1", () => {
    const others = towns.filter((t) => !CORE.includes(t.slug) && !HANDOFF_HEADS[t.slug] && t.h1);
    expect(others).toEqual([]);
  });
});

// Search Console, Oct 2026: local searches ranking on page 2. Each target page's
// rendered title carries the words people actually searched.
describe("page-2 local searches (Oct 2026)", () => {
  it.each([
    ["lake-glenville-nc", ["Glenville", "Roofing Company"]],
    // Handoff titles (30 Nov 2026) keep the searched words; the brand suffix gives way.
    ["highlands-nc", ["Highlands", "Roofers"]],
    ["franklin-nc", ["Franklin", "Roofers"]],
    ["waynesville-nc", ["Waynesville", "Roofers"]], // HL-12 (17 Dec 2026) spec title
  ])("%s title targets its search terms", (slug, terms) => {
    const rendered = normalizeTitle(town(slug).metaTitle);
    expect(rendered.length).toBeLessThanOrEqual(60);
    if (!HANDOFF_HEADS[slug]) expect(rendered.endsWith("| Highlander")).toBe(true);
    for (const term of terms) expect(rendered).toContain(term);
  });
});
