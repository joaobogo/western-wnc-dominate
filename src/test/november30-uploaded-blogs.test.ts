import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";
const suppliedLinks = {
  "copper-roof-maintenance": [
    "https://acm-metals.com/resources/spec-sheets/Classic-Copper-Spec-Sheet.pdf",
    "https://copper.org/wp-content/uploads/2026/10/a1081.pdf",
    "https://highlandernc.com/",
    "https://highlandernc.com/blog/copper-roof-cost",
    "https://highlandernc.com/blog/copper-roof-lifespan",
    "https://highlandernc.com/blog/metal-roof-colors",
    "https://highlandernc.com/blog/spring-roof-maintenance-checklist-wnc",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/gutters",
    "https://highlandernc.com/roofing/metal",
    "https://highlandernc.com/roofing/roof-repair",
    "https://highlandernc.com/service-areas/cashiers-nc/roofing",
    "https://ibhs.org/guidance/ricowi-roof-guide-copper/",
    "https://reverecopper.com/wp-content/uploads/2021/07/Classic-Copper-Brochure.pdf",
    "https://www.ascbp.com/wp-content/uploads/ASCBP-Technical-Bulletins.pdf",
    "https://www.professionalroofing.net/Articles/Copper-a-closer-look--10-01-2009/1571"
  ],
  "timber-frame-porch": [
    "https://highlandernc.com/",
    "https://highlandernc.com/blog/covered-deck-ideas",
    "https://highlandernc.com/blog/deck-vs-porch-planning-wnc",
    "https://highlandernc.com/blog/hillside-deck-foundation",
    "https://highlandernc.com/blog/roof-snow-load-requirements",
    "https://highlandernc.com/blog/screened-porch-vs-sunroom",
    "https://highlandernc.com/construction",
    "https://highlandernc.com/construction/outdoor-living",
    "https://highlandernc.com/roofing",
    "https://rendimension.com/blog/pergola-and-gazebo-rendering-for-builders-and-homeowners",
    "https://tarriver.com/blogs/timber/front-porch-wood-beams-with-timber-posts",
    "https://titansunrooms.com/patio-porch-or-deck-avoiding-foundation-damage",
    "https://up.codes/viewer/north_carolina/irc-2021/chapter/3/building-planning",
    "https://www.buildwithaplan.com/blog/front-porch-addition",
    "https://www.finehomebuilding.com/membership/pdf/385969/021282038.pdf",
    "https://www.finehomebuilding.com/project-guides/framing/timber-frame-hybrids"
  ],
  "cathedral-ceiling-insulation": [
    "https://basc.pnnl.gov/building-assemblies/4a/vented-cathedral-ceiling-2x6-wall-slab-grade",
    "https://basc.pnnl.gov/resource-guides/unvented-attic-insulation",
    "https://basc.pnnl.gov/resource-guides/water-managed-roof-re-roofing-and-adding-insulation-over-sloped-roof",
    "https://basc.pnnl.gov/sites/default/files/images/downloads/IECC%202021%20Building-Notes-Tabloid%205A_3%20BSC%201-8-24.pdf",
    "https://gepettomillworks.com/beadboard-ceiling-restoration",
    "https://highlandernc.com/",
    "https://highlandernc.com/blog/high-elevation-roofing",
    "https://highlandernc.com/blog/mountain-roof-ventilation-science",
    "https://highlandernc.com/blog/ridge-vent-vs-box-vent",
    "https://highlandernc.com/blog/roof-ventilation-requirements",
    "https://highlandernc.com/blog/skylight-installation-western-nc",
    "https://highlandernc.com/blog/understanding-roof-ventilation-mountain-homes",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/roof-repair",
    "https://highlandernc.com/roofing/roof-replacement",
    "https://insulationinstitute.org/wp-content/uploads/2026/09/BI513-Vented-Roofs-Cathedralized-Attics-0926.pdf",
    "https://up.codes/viewer/north_carolina/irc-2015/chapter/11/re-energy-efficiency",
    "https://woodmadeillinois.com/wood-ceiling-accent",
    "https://www.armorthane.com/cathedral-ceiling-insulation/",
    "https://www.bpa.gov/-/media/Aep/energy-efficiency/document-library/bpa-weatherization-specifications-best-practices-guide.pdf",
    "https://www.finehomebuilding.com/project-guides/insulation/five-cathedral-ceilings-that-work",
    "https://www.ncosfm.gov/2017-2024-approved-amendments-241210energy-conservation-code/open",
    "https://www.ncosfm.gov/b-6-2024-ncecc-r402-building-thermal-envelope/open",
    "https://www.ncosfm.gov/june-11-2024-bcc-minutes-final/open",
    "https://www.phrc.psu.edu/assets/docs/Webinars/PHRC-Webinar_Cathedral-Ceiling-Assemblies_HANDOUTS.pdf",
    "https://www1.eere.energy.gov/buildings/publications/pdfs/building_america/moisture_safe_unvented_roofs.pdf"
  ],
  "gutter-slope-problems": [
    "https://highlandernc.com",
    "https://highlandernc.com/",
    "https://highlandernc.com/blog/5-inch-vs-6-inch-gutters",
    "https://highlandernc.com/blog/designing-for-drainage-foundation-safety",
    "https://highlandernc.com/blog/gutter-installation-franklin-nc", // merged 30 Nov 2026 (round 3)
    "https://highlandernc.com/blog/gutter-hanger-types",
    "https://highlandernc.com/blog/gutter-size-western-nc-mountain-homes",
    "https://highlandernc.com/blog/pre-fall-gutter-maintenance-checklist-mountain-homeowners",
    "https://highlandernc.com/exterior-improvements",
    "https://highlandernc.com/roofing/gutters",
    "https://highlandernc.com/roofing/roof-repair",
    "https://prestigioushome.builders/basement-moisture-control",
    "https://www.bobvila.com/exterior/gutter-problems/",
    "https://www.finehomebuilding.com/project-guides/roofing/sloping-and-placing-gutters",
    "https://www.nachi.org/gutters-downspouts-inspection.htm",
    "https://www.thisoldhouse.com/gutters/how-to-repair-a-leaky-gutter"
  ]
};
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");
describe("November 30 uploaded blogs", () => {
  for (const [slug, links] of Object.entries(suppliedLinks)) {
    it(`${slug} uses its exact uploaded filename once`, () => {
      const posts = blogPosts.filter(post => post.slug === slug);
      expect(posts).toHaveLength(1);
      expect(posts[0]?.date).toBe("2026-11-30");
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
});
