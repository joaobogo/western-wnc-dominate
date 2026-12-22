import { describe, it, expect } from "vitest";
import { blogPosts, isLinkableBlogPost, linkableBlogPosts, type BlogPost } from "@/data/blogs";
import { canonicalUrlFor } from "@/components/SEOHead";

// P3.5: a post with `canonicalTo` is folded into a survivor. It must drop out
// of every link block and the sitemap, and its head must point at the survivor.
describe("blog consolidation (canonicalTo)", () => {
  // João confirmed these 13 clusters on 7 Oct 2026. Folding any other post needs the owner's OK
  // and an update to this list.
  const CONFIRMED_FOLDED = [
    "how-to-choose-roofing-contractor-franklin-nc",
    "metal-roofing-vs-shingles-cashiers-nc",
    "metal-roofing-vs-shingles-highlands-nc",
    "metal-vs-shingle-roof-franklin-highlands-cashiers",
    "roof-repair-franklin-nc",
    "roof-repair-vs-replacement-cashiers-nc",
    "roof-repair-vs-replacement-cullowhee-nc",
    "roof-repair-vs-replacement-franklin-nc",
    "roof-repair-vs-replacement-sylva-nc",
    "roof-repair-vs-roof-replacement-highlands-nc",
    "roof-replacement-franklin-nc",
    "roofing-company-cashiers-nc-choosing-contractor",
    "roofing-contractor-sylva-nc-roofing-gutters-repairs",
    // John's SEO round 3 handoff (30 Nov 2026), section 1: seven overlapping posts merged with 301s.
    "metal-roofing-cost-wnc",
    "how-much-does-roof-cost-highlands-nc",
    "roof-lifespan-western-nc-by-material",
    "roof-inspection-after-storm",
    "gutter-drainage-roof-problems-franklin-nc",
    "roof-repair-vs-replacement-highlands-nc",
    "roofing-project-planning-highlands-nc",
    // SEO fix list, 14 Dec 2026: 61% the same text as construction-project-highlands-nc.
    "mountain-construction-project-cashiers-nc",
    "fall-winter-preparation-cashiers-nc",
    // John, 22 Dec 2026 (HL-117): twelve thin posts merged with 301s.
    "design-consultation-agreement-construction-project",
    "planning-your-mountain-home-layout",
    "floor-plan-modernization-older-homes",
    "phased-renovation-planning-wnc",
    "designing-for-drainage-foundation-safety",
    "outdoor-living-cashiers-nc-mountain-homes",
    "emergency-roof-repair-wnc",
    "heavy-rain-roofs-gutters-western-nc",
    "understanding-roof-ventilation-mountain-homes",
    "mountain-roof-ventilation-science",
    "roof-leak-repair-western-nc",
    "skylight-leaks-roof-or-skylight-wnc",
  ];

  it("only the owner-confirmed clusters are folded", () => {
    const folded = blogPosts.filter((p) => p.canonicalTo || p.indexable === false).map((p) => p.slug).sort();
    expect(folded).toEqual([...CONFIRMED_FOLDED].sort());
    expect(linkableBlogPosts()).toHaveLength(blogPosts.length - CONFIRMED_FOLDED.length);
  });

  it("isLinkableBlogPost excludes folded posts and keeps the rest", () => {
    const base = blogPosts[0];
    const folded: BlogPost = { ...base, slug: "folded-copy", canonicalTo: base.slug };
    expect(isLinkableBlogPost(base)).toBe(true);
    expect(isLinkableBlogPost(folded)).toBe(false);
  });

  it("every canonicalTo (when set) must name an existing, non-folded survivor", () => {
    const slugs = new Set(blogPosts.map((p) => p.slug));
    for (const p of blogPosts) {
      if (!p.canonicalTo) continue;
      expect(slugs.has(p.canonicalTo), `${p.slug} → ${p.canonicalTo} does not exist`).toBe(true);
      const survivor = blogPosts.find((s) => s.slug === p.canonicalTo)!;
      expect(survivor.canonicalTo, `${p.canonicalTo} is itself folded`).toBeUndefined();
      expect(p.canonicalTo).not.toBe(p.slug);
    }
  });

  it("the canonical URL a folded post would emit is the survivor's URL", () => {
    expect(canonicalUrlFor("/blog/storm-season-prep-bryson-city-nc")).toBe("https://highlandernc.com/blog/storm-season-prep-bryson-city-nc");
  });
});
