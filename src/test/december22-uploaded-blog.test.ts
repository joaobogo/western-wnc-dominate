import { describe, it, expect } from "vitest";
import { readFileSync, statSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import suppliedLinks from "./fixtures/december22-upload-links.json";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";
const slug = "roofing-warranties-explained";
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const post = blogPosts.find(p => p.slug === slug)!;
describe("John's approved warranty article release", () => {
  it("keeps exactly the approved indexable URL with one sitemap entry and no redirects", () => {
    expect(blogPosts.filter(p => p.slug === slug)).toHaveLength(1);
    expect(post.canonicalTo).toBeUndefined();
    expect(post.indexable).not.toBe(false);
    expect(readFileSync("public/sitemap.xml", "utf8").split(`<loc>https://highlandernc.com/blog/${slug}</loc>`)).toHaveLength(2);
    expect(resolveUrl(rules, `/blog/${slug}`, { isLive: inventory.isLive }).hops).toHaveLength(0);
  });
  it("retains every supplied destination and direct live Highlander links", () => {
    for (const url of suppliedLinks[slug]) {
      expect(post.content, url).toContain(`](${url})`);
      if (url.startsWith("https://highlandernc.com")) {
        const resolved = resolveUrl(rules, url, { isLive: inventory.isLive });
        expect(resolved.terminal, url).toBe("live");
        expect(resolved.hops, url).toHaveLength(0);
      }
    }
  });
  it("keeps product comparisons separate and removes unsupported Highlander certifications", () => {
    expect(post.content).not.toMatch(/we’re certified|Highlander is certified/i);
    expect(post.content).toContain("comparisons only, not Highlander offers");
    expect(post.content).not.toContain("synthetic slate, cedar shake or copper");
  });
  it("keeps the rental-management partner link in its original paragraph", () => {
    expect(post.content).toMatch(/If you own rental property[^\n]*\]\(https:\/\/aubenrealty.com\/blog\/contractor-management-rentals\)/);
  });
  it("has an optimized bundled cover, compliant metadata and five FAQs", () => {
    expect(statSync(`src/assets/blog/${slug}-hero.webp`).size).toBeLessThan(200000);
    expect(post.metaTitle.length).toBeLessThan(60);
    expect(post.metaTitle.endsWith("| Highlander")).toBe(true);
    expect(post.metaDescription.length).toBeGreaterThanOrEqual(110);
    expect(post.metaDescription.length).toBeLessThanOrEqual(160);
    expect(post.faqs).toHaveLength(5);
  });
});
