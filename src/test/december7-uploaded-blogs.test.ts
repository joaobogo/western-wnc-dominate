import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";
const suppliedLinks = {
  "copper-roof-benefits": [
    "https://apt.memberclicks.net/assets/Publications/Bulletin/2023/Practice%20Points%20No.%2025_APT53.04.pdf",
    "https://copper.org/wp-content/uploads/2026/04/A4050-Architectural-Handbook.pdf",
    "https://education.nachi.org/coursemedia/course-125/documents/Student-Material-Metal-Roof-InterNACHI.pdf",
    "https://highlandernc.com/blog/copper-chimney-flashing" /* uploaded as _1; that URL now 301s here, so link the final URL (seo:check rule 7) */,
    "https://highlandernc.com/blog/copper-gutters-cost",
    "https://highlandernc.com/blog/copper-roof-cost",
    "https://highlandernc.com/blog/copper-roof-lifespan",
    "https://highlandernc.com/blog/copper-roof-maintenance",
    "https://highlandernc.com/blog/metal-vs-shingle-roof-western-nc",
    "https://highlandernc.com/blog/standing-seam-vs-exposed-fastener",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/metal",
    "https://highlandernc.com/roofing/metal/cost",
    "https://ibhs.org/guidance/ricowi-roof-guide-copper/",
    "https://iibec.org/publication-post/2009-02-hogan/",
    "https://roofobservations.com/roof-cost-guide-general-roof-prices/",
    "https://theroofingbrief.com/roof-lifespan-by-material/",
    "https://up.codes/viewer/north_carolina/irc-2021/chapter/9/roof-assemblies",
    "https://www.consumerreports.org/home-garden/roofing/buying-guide/",
    "https://www.forbes.com/home-improvement/roofing/copper-roofing-cost/",
    "https://www.thisoldhouse.com/roofing/copper-roof-cost",
    "https://www.thisoldhouse.com/roofing/how-to-install-a-copper-roof"
  ],
  "soffit-venting-problems": [
    "https://basc.pnnl.gov/diy-guides/look-and-install-attic-vent-baffles",
    "https://basc.pnnl.gov/resource-guides/disaster-resistant-roof-venting",
    "https://blog.shearwisepro.com/blog/what-is-wind-pressure-on-buildings",
    "https://highlandernc.com/blog/attic-ventilation-waynesville-nc-winter",
    "https://highlandernc.com/blog/cathedral-ceiling-insulation",
    "https://highlandernc.com/blog/fascia-and-soffit-repair",
    "https://highlandernc.com/blog/mountain-roof-ventilation-science",
    "https://highlandernc.com/blog/ridge-vent-vs-box-vent",
    "https://highlandernc.com/blog/roof-ventilation-requirements",
    "https://highlandernc.com/blog/understanding-roof-ventilation-mountain-homes",
    "https://highlandernc.com/blog/wind-driven-rain-leak_2",
    "https://highlandernc.com/exterior-improvements",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/roof-replacement",
    "https://iibec.org/publication-post/attic-ventilation-101/",
    "https://www.energy.gov/sites/default/files/guide_to_durable_attics.pdf",
    "https://www.energystar.gov/saveathome/seal_insulate/do-it-yourself-guide/about-attic-ventilation",
    "https://www.homeinspector.org/reporter-articles/attic-ventilation/",
    "https://www.nachi.org/attic-ventilation-systems-part2-26.htm",
    "https://www.thisoldhouse.com/heating-cooling/improving-attic-ventilation"
  ],
  "steep-slope-roofing": [
    "https://basc.pnnl.gov/resource-guides/asphalt-shingle-roofs",
    "https://highlandernc.com/blog/high-elevation-roofing",
    "https://highlandernc.com/blog/low-slope-roofing-options",
    "https://highlandernc.com/blog/roof-lifespan-mountain-home-wnc",
    "https://highlandernc.com/blog/storm-damage-checklist-western-nc",
    "https://highlandernc.com/blog/synthetic-slate-roofing",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/metal",
    "https://highlandernc.com/roofing/metal/cost",
    "https://highlandernc.com/roofing/residential",
    "https://highlandernc.com/roofing/roof-repair",
    "https://highlandernc.com/roofing/roof-replacement",
    "https://ibhs.org/guidance/ricowi-roof-guide-codes-and-standards/",
    "https://theatticgenius.com/roof-sheathing-mold",
    "https://up.codes/viewer/general-services-administration/irc-2024/chapter/9/roof-assemblies",
    "https://up.codes/viewer/north_carolina/irc-2015/chapter/9/roof-assemblies",
    "https://www.nachi.org/roof-slope-pitch.htm",
    "https://www.nrca.net/roofingguidelines/glossary/detail/Roof%20slope",
    "https://www.nrca.net/roofingguidelines/pdf?id=183609&k=2197499",
    "https://www.pri-group.com/docs/default-source/default-document-library/pri-er-1378e01---2025.09.16-finaleeb448cf-b17b-442a-9b53-16b10d5599f1.pdf?sfvrsn=da0cd568_1"
  ]
};
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");
describe("December 7 uploaded blogs", () => {
  for (const [slug, links] of Object.entries(suppliedLinks)) {
    it(`${slug} uses its exact uploaded filename once`, () => {
      const posts = blogPosts.filter(post => post.slug === slug);
      expect(posts).toHaveLength(1);
      expect(posts[0]?.date).toBe("2026-12-07");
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
