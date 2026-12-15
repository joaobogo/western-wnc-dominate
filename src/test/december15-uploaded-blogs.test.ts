import { describe, it, expect } from "vitest";
import { readFileSync, statSync } from "node:fs";
import { blogPosts } from "@/data/blogs";
import suppliedLinks from "./fixtures/december15-upload-links.json";
import { loadRedirectRules, loadSiteInventory, resolveUrl } from "../../scripts/lib/redirect-rules.mjs";

const rules = loadRedirectRules();
const inventory = loadSiteInventory();
const sitemap = readFileSync("public/sitemap.xml", "utf8");

describe("John's December 15 approved article URLs", () => {
  for (const [slug, links] of Object.entries(suppliedLinks)) {
    it(`${slug} is published once at the approved unsuffixed URL`, () => {
      const posts = blogPosts.filter(post => post.slug === slug);
      expect(posts).toHaveLength(1);
      expect(posts[0].canonicalTo).toBeUndefined();
      expect(posts[0].indexable).not.toBe(false);
      expect(blogPosts.some(post => post.slug === `${slug}_1`)).toBe(false);
      expect(sitemap.split(`<loc>https://highlandernc.com/blog/${slug}</loc>`)).toHaveLength(2);
      expect(sitemap).not.toContain(`/blog/${slug}_1</loc>`);
      expect(resolveUrl(rules, `/blog/${slug}`, { isLive: inventory.isLive }).hops).toHaveLength(0);
    });
    it(`${slug} retains every uploaded destination and uses live internal links`, () => {
      const post = blogPosts.find(post => post.slug === slug)!;
      for (const link of links) {
        expect(post.content, link).toContain(`](${link})`);
        if (link.startsWith("https://highlandernc.com")) {
          const resolved = resolveUrl(rules, link, { isLive: inventory.isLive });
          expect(resolved.terminal, link).toBe("live");
          expect(resolved.hops, link).toHaveLength(0);
        }
      }
    });
    it(`${slug} ships its own optimized cover and valid metadata`, () => {
      const post = blogPosts.find(post => post.slug === slug)!;
      expect(post.metaTitle.length).toBeLessThan(60);
      expect(post.metaTitle.endsWith("| Highlander")).toBe(true);
      expect(post.metaDescription.length).toBeGreaterThanOrEqual(110);
      expect(post.metaDescription.length).toBeLessThanOrEqual(160);
      expect(post.imageAlt!.length).toBeGreaterThan(20);
      expect(statSync(`src/assets/blog/${slug}-hero.webp`).size).toBeLessThan(200000);
      expect(new Set(Object.keys(suppliedLinks).map(key => blogPosts.find(p => p.slug === key)!.image)).size).toBe(4);
    });
  }
});
