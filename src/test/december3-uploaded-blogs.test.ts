import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";
const suppliedLinks = {
  "snow-guards-metal-roof": [
    "https://3482954.fs1.hubspotusercontent-na1.net/hubfs/3482954/Resources/Technical%20Documents/MCA-ColdClimates.pdf",
    "https://basc.pnnl.gov/resource-guides/managing-snow-loads-roofs-and-decks",
    "https://highlandernc.com",
    "https://highlandernc.com/blog/mountain-roof-ventilation-science",
    "https://highlandernc.com/blog/roof-snow-load-requirements",
    "https://highlandernc.com/roofing",
    "https://highlandernc.com/roofing/metal",
    "https://highlandernc.com/roofing/metal/cost",
    "https://highlandernc.com/service-areas/highlands-nc",
    "https://iibec.org/the-art-and-science-of-snow-mitigation-on-metal-rooftops/",
    "https://ncbia.org/wp-content/uploads/2025/06/2025-WCS-Monday-2024-NC-Residential-Code-Updates.pdf",
    "https://proofterior.com/roof-upgrades-renotec-roof-coating-system",
    "https://shop.iccsafe.org/media/wysiwyg/material/5711L24-Sample.pdf",
    "https://www.atas.com/wp-content/uploads/2019/05/MCA_Roofing_Installation_Ch_8.pdf",
    "https://www.atas.com/wp-content/uploads/2019/07/0618a-Snow-Retention.pdf",
    "https://www.poa.usace.army.mil/Portals/34/docs/engineering/MP-01-5663,%20Minimizing%20the%20Adverse%20Effects%20of%20Snow%20and%20Ice%20on%20Roofs.pdf",
    "https://www.sentrigard.com/resources-files/Technical-Documents-Bulletins/Snowguards.pdf"
  ]
};
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");
describe("December 3 uploaded blogs", () => {
  for (const [slug, links] of Object.entries(suppliedLinks)) {
    it(`${slug} uses its exact uploaded filename once`, () => {
      const posts = blogPosts.filter(post => post.slug === slug);
      expect(posts).toHaveLength(1);
      expect(posts[0]?.date).toBe("2026-12-03");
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
