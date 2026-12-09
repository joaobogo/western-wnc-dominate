import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";

const slug = "downspout-extensions-vs-drains";
const suppliedLinks = [
  "https://basc.pnnl.gov/resource-guides/gutters-and-downspouts",
  "https://highlandernc.com/blog/designing-for-drainage-foundation-safety",
  "https://highlandernc.com/blog/heavy-rain-roofs-gutters-western-nc",
  "https://highlandernc.com/blog/rain-chains-vs-downspouts",
  "https://highlandernc.com/blog/under-deck-drainage",
  "https://highlandernc.com/construction",
  "https://highlandernc.com/roofing",
  "https://highlandernc.com/roofing/gutters",
  "https://ruralstormwater.wsu.edu/documents/2022/03/options-for-managing-drainage.pdf/",
  "https://www.nrcs.usda.gov/sites/default/files/2024-07/Home_Drainage_Guide.v25.pdf",
  "https://www.princegeorgescountymd.gov/sites/default/files/media-document/PGC_Residential%20Manual.pdf",
  "https://www.thisoldhouse.com/gutters/how-to-extend-a-downspout",
];

const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("December 9 uploaded blog", () => {
  it("publishes downspout-extensions-vs-drains once at its exact filename slug", () => {
    const posts = blogPosts.filter(post => post.slug === slug);
    expect(posts).toHaveLength(1);
    expect(posts[0]?.canonicalTo).toBeUndefined();
    expect(sitemap.match(new RegExp(`<loc>https://highlandernc.com/blog/${slug}</loc>`, "g"))).toHaveLength(1);
    expect(resolveUrl(rules, `/blog/${slug}`, { isLive: inventory.isLive }).hops).toHaveLength(0);
  });

  it("retains every supplied source and internal destination", () => {
    const post = blogPosts.find(post => post.slug === slug);
    for (const link of suppliedLinks) {
      expect(post?.content, link).toContain(`](${link})`);
      if (new URL(link).hostname === "highlandernc.com") {
        expect(resolveUrl(rules, link, { isLive: inventory.isLive }).terminal, link).toBe("live");
      }
    }
  });
});
