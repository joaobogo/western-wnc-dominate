import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";
const suppliedLinks = {
  "outdoor-fireplace-on-deck": [
    "https://amsfireplace.com/content/Majestic/courtyard/Courtyard-Outdoor-Fireplace-Manual-Majestic.pdf",
    "https://anvilfield.com/field-guides/landscaping/outdoor-fire-feature-pit-fireplace/",
    "https://blog.myprimechimney.com/blog/gas-fireplace-valve-replacement",
    "https://downloads.hearthnhome.com/installManuals/COURTYARD_OD_36-42_INSTALL_4608-901.pdf",
    "https://foreverglowlighting.com/under-deck-lighting-ideas/",
    "https://highlandernc.com/blog/covered-deck-ideas",
    "https://highlandernc.com/blog/deck-vs-porch-planning-wnc",
    "https://highlandernc.com/blog/hillside-deck-foundation",
    "https://highlandernc.com/construction",
    "https://highlandernc.com/construction/decks",
    "https://highlandernc.com/construction/outdoor-living",
    "https://highlandernc.com/projects/deck-railing-rebuild-sylva",
    "https://monarchfpd.org/resources/Portable-Outdoor-Fireplace-Guide-04-25-13.pdf",
    "https://www.cityofmadison.com/fire/documents/Outdoor%20and%20Open%20Burning%20Guide.pdf",
    "https://www.oak-park.us/files/assets/oakpark/v/1/businessdevelopmentplanning/2024-residential-code-presentation-clif-notes.pdf",
    "https://www.timbertown.com/wp-content/uploads/2025/11/2025_Trex_Decking_Installation_Guideupdated070725.pdf"
  ]
};
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");
describe("December 4 uploaded blogs", () => {
  for (const [slug, links] of Object.entries(suppliedLinks)) {
    it(`${slug} uses its exact uploaded filename once`, () => {
      const posts = blogPosts.filter(post => post.slug === slug);
      expect(posts).toHaveLength(1);
      expect(posts[0]?.date).toBe("2026-12-04");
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
