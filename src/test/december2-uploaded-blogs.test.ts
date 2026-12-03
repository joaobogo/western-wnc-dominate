import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";
const suppliedLinks = {
  "unvented-roof-assembly": [
    "https://basc.pnnl.gov/resource-guides/below-deck-spray-foam-insulation-existing-roofs",
    "https://basc.pnnl.gov/resource-guides/unvented-attic-insulation",
    "https://brightonaircorp.com/post/duct-sealing-methods",
    "https://buildingscience.com/documents/reports/rr-0108-unvented-roof-systems/view",
    "https://goindigoenergy.com/blog/flat-roof-solar",
    "https://highlandernc.com/blog/cathedral-ceiling-insulation",
    "https://highlandernc.com/blog/high-elevation-roofing",
    "https://highlandernc.com/blog/mountain-roof-ventilation-science",
    "https://highlandernc.com/blog/roof-ventilation-requirements",
    "https://highlandernc.com/blog/understanding-roof-ventilation-mountain-homes",
    "https://highlandernc.com/construction",
    "https://highlandernc.com/roofing",
    "https://images.greenbuildingadvisor.com/app/uploads/2022/02/02234723/CHAPTER_8_ROOF-CEILING_CONSTRUCTION-1.pdf",
    "https://www.greenbuildingadvisor.com/article/vented-vs-unvented-roofs-need-primer",
    "https://www.ncosfm.gov/b-6-2024-ncecc-r402-building-thermal-envelope/open",
    "https://www.ncosfm.gov/june-11-2024-bcc-minutes-final/open",
    "https://www.phila.gov/media/20250519132029/PB_014_FAQ-Moisture-and-condensation-control-of-low-slope-roof-assembly-FAQ-2021-Codes.pdf",
    "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/spray_foam_insulation_osb.pdf",
    "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/unvented-roofs-asphalt-shingles-cold-hothumid.pdf"
  ],
  "copper-chimney-flashing": [
    "https://basc.pnnl.gov/resource-guides/chimneys-connected-roof-structure",
    "https://bsesc.energy.gov/energy-basics/waterproofing-chimneys",
    "https://highlandernc.com",
    "https://highlandernc.com/",
    "https://highlandernc.com/blog/chimney-cricket-requirements",
    "https://highlandernc.com/blog/chimney-flashing-repair",
    "https://highlandernc.com/blog/copper-roof-cost",
    "https://highlandernc.com/blog/copper-roof-lifespan",
    "https://highlandernc.com/blog/roof-flashing-types",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/roof-repair",
    "https://highlandernc.com/roofing/roof-replacement",
    "https://steelcobuildings.com/metal-building-roof-systems-panel-types-insulation-and-long-term-performance",
    "https://theroofingbrief.com/chimney-flashing-replacement-cost/",
    "https://www.finehomebuilding.com/project-guides/roofing/flashing-a-chimney",
    "https://www.finehomebuilding.com/project-guides/roofing/how-to-bend-copper-chimney-flashing",
    "https://www.finehomebuilding.com/project-guides/roofing/time-tested-approach-to-chimney-flashing",
    "https://www.forbes.com/home-improvement/roofing/cost-to-replace-flashing-around-chimney/",
    "https://www.fs.usda.gov/t-d/pubs/pdfpubs/pdf15232802/Part08-Pages-165-196.pdf",
    "https://www.jlconline.com/how-to/roofing/flashing/flashing-field-guide/",
    "https://www.thisoldhouse.com/roofing/leakproof-flashing",
    "https://www.thisoldhouse.com/roofing/what-is-roof-flashing"
  ]
};
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");
describe("December 2 uploaded blogs", () => {
  for (const [slug, links] of Object.entries(suppliedLinks)) {
    it(`${slug} uses its exact uploaded filename once`, () => {
      const posts = blogPosts.filter(post => post.slug === slug);
      expect(posts).toHaveLength(1);
      expect(posts[0]?.date).toBe("2026-12-02");
      expect(posts[0]?.canonicalTo).toBeUndefined();
      expect(sitemap.match(new RegExp(`<loc>https://highlandernc.com/blog/${slug}</loc>`, "g"))).toHaveLength(1);
      expect(resolveUrl(rules, `/blog/${slug}`, {isLive: inventory.isLive}).hops).toHaveLength(0);
    });
    it(`${slug} retains every uploaded source and internal destination`, () => {
      const post = blogPosts.find(post => post.slug === slug);
      for (const link of links) {
        expect(post?.content, link).toContain(`](${link})`);
        if (new URL(link).hostname === "highlandernc.com") {
          expect(resolveUrl(rules, link, {isLive: inventory.isLive}).terminal, link).toBe("live");
        }
      }
    });
  }
  it("the old copper-chimney-flashing_1 URL forwards once to the clean slug (Dec 2026 guide)", () => {
    const r = resolveUrl(rules, "/blog/copper-chimney-flashing_1", {isLive: inventory.isLive});
    expect(r.hops).toHaveLength(1);
    expect(r.terminal).toBe("live");
  });
});
