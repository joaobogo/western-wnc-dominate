import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";

const suppliedLinks = [
  "https://basc.pnnl.gov/resource-guides/roof-anchor-system-solar-panels",
  "https://codes.iccsafe.org/content/NCBC2018/chapter-15-roof-assemblies-and-rooftop-structures",
  "https://design.roof-tech.us/PDF/Installation-Manuals/RT-APEX-installation-Manual.pdf",
  "https://floridabuilding.org/upload/PR_Stds_Equiv/FL47050_R0_Equiv_EC%20029-2025.pdf",
  "https://highlandernc.com",
  "https://highlandernc.com/blog/metal-shingles-vs-standing-seam",
  "https://highlandernc.com/blog/roof-lifespan-mountain-home-wnc",
  "https://highlandernc.com/blog/skylights-on-metal-roofs",
  "https://highlandernc.com/roofing",
  "https://highlandernc.com/roofing/metal",
  "https://highlandernc.com/roofing/metal/cost",
  "https://ibhs.org/guidance/ricowi-roof-guide-low-slope-metal/",
  "https://iibec.org/publication-post/roof-mounted-solar-roi-and-best-practices/",
  "https://pv-magazine-usa.com/2022/02/15/the-relationship-of-pv-and-metal-roofs-mounting-system-installation/",
  "https://solarenergymgmt.com/roof-structural-load-solar",
  "https://www.energy.gov/cmei/femp/life-cycle-photovoltaic-systems-install-and-commission-photovoltaic-system",
  "https://www.energysage.com/solar/installing-solar-panels-on-different-roof-types/solar-metal-roofs-top-5-things-need-know/",
  "https://www.fm.com/-/media/project/publicwebsites/fmglobal/documentum-new/data-sheet-individual/01-construction/fmds0115.pdf",
  "https://www.metalroofing.com/_files/ugd/14ee74_693128cbda1a41d8a50f8c306f222276.pdf",
  "https://www.metalroofing.com/solar",
];

const duplicateUrls = {
  "/blog/copper-roof-benefits_1": "/blog/copper-roof-benefits",
  "/blog/copper-roof-benefits_2": "/blog/copper-roof-benefits",
  "/blog/soffit-venting-problems_1": "/blog/soffit-venting-problems",
  "/blog/soffit-venting-problems_2": "/blog/soffit-venting-problems",
  "/blog/steep-slope-roofing_1": "/blog/steep-slope-roofing",
};

const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("December 8 uploaded blogs", () => {
  it("publishes solar-on-metal-roof once at its exact filename slug", () => {
    const posts = blogPosts.filter(post => post.slug === "solar-on-metal-roof");
    expect(posts).toHaveLength(1);
    expect(posts[0]?.date).toBe("2026-12-08");
    expect(posts[0]?.canonicalTo).toBeUndefined();
    expect(sitemap.match(/<loc>https:\/\/highlandernc.com\/blog\/solar-on-metal-roof<\/loc>/g)).toHaveLength(1);
    expect(resolveUrl(rules, "/blog/solar-on-metal-roof", { isLive: inventory.isLive }).hops).toHaveLength(0);
  });

  it("retains every supplied source and internal destination", () => {
    const post = blogPosts.find(post => post.slug === "solar-on-metal-roof");
    for (const link of suppliedLinks) {
      expect(post?.content, link).toContain(`](${link})`);
      if (new URL(link).hostname === "highlandernc.com") {
        expect(resolveUrl(rules, link, { isLive: inventory.isLive }).terminal, link).toBe("live");
      }
    }
  });

  for (const [duplicate, canonical] of Object.entries(duplicateUrls)) {
    it(`${duplicate} forwards directly to its existing article`, () => {
      const result = resolveUrl(rules, duplicate, { isLive: inventory.isLive });
      expect(result.hops).toHaveLength(1);
      expect(result.hops[0]?.to.path).toBe(canonical);
      expect(result.hops[0]?.rule.status).toBe(301);
      expect(result.terminal).toBe("live");
    });
  }
});
