import { describe, it, expect } from "vitest";
import { readFileSync, statSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";

const SLUGS = [
  "exposed-fastener-leaks",
  "log-home-roof-insulation",
  "open-vs-closed-valleys",
  "porch-roofing-materials",
  "climate-resilient-roofing",
  "log-home-addition",
];
const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("December 21 BabyLoveGrowth batch", () => {
  for (const slug of SLUGS) {
    const post = blogPosts.find(p => p.slug === slug)!;
    describe(slug, () => {
      it("is published once, indexable, in the sitemap and needs no redirect", () => {
        expect(blogPosts.filter(p => p.slug === slug)).toHaveLength(1);
        expect(post.canonicalTo).toBeUndefined();
        expect(post.indexable).not.toBe(false);
        expect(sitemap.split(`<loc>https://highlandernc.com/blog/${slug}</loc>`)).toHaveLength(2);
        expect(resolveUrl(rules, `/blog/${slug}`, { isLive: inventory.isLive }).hops).toHaveLength(0);
      });
      it("links only to live Highlander pages, with no redirect hops", () => {
        const links = [...post.content.matchAll(/\]\((https:\/\/highlandernc\.com[^)]*)\)/g)].map(m => m[1]);
        expect(links.length).toBeGreaterThan(3);
        for (const url of links) {
          const r = resolveUrl(rules, url, { isLive: inventory.isLive });
          expect(r.terminal, url).toBe("live");
          expect(r.hops, url).toHaveLength(0);
        }
      });
      it("carries no unsupported manufacturer-certification claim", () => {
        expect(post.content).not.toMatch(/certified (in|with)|hold certifications/i);
      });
      it("has a bundled text-free cover and compliant metadata", () => {
        expect(statSync(`src/assets/blog/${slug}-hero.webp`).size).toBeLessThan(200000);
        expect(post.metaTitle.length).toBeLessThan(60);
        expect(post.metaTitle.endsWith("| Highlander")).toBe(true);
        expect(post.metaDescription.length).toBeGreaterThanOrEqual(110);
        expect(post.metaDescription.length).toBeLessThanOrEqual(160);
        expect(post.faqs!.length).toBeGreaterThanOrEqual(4);
        expect(post.content).not.toContain("## FAQ");
        expect(post.content).not.toContain("## Table of Contents");
      });
    });
  }
  it("sends BabyLoveGrowth's duplicate half-round URL to the existing article in one hop", () => {
    const r = resolveUrl(rules, "/blog/half-round-vs-k-style", { isLive: inventory.isLive });
    expect(r.hops).toHaveLength(1);
    expect(r.final.path).toBe("/blog/half-round-vs-k-style-gutters");
    expect(r.terminal).toBe("live");
  });
});
