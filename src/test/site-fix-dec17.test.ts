import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Regression guards for the 17 Dec 2026 site fix spec
 * (docs/site-fix-2026-12/SPEC.md, checklist in TRACKER.md).
 */

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : [];
  });
}

describe("HL-01: one readable copy of the heading inside every <h1>", () => {
  it("no <h1> holds an sr-only copy or an aria-hidden copy of its own text", () => {
    const offenders: string[] = [];
    for (const file of walk("src")) {
      const src = readFileSync(file, "utf8");
      const re = /<(motion\.)?h1\b[\s\S]*?<\/(motion\.)?h1>/g;
      for (const m of src.matchAll(re)) {
        if (/className="sr-only"|aria-hidden="true"/.test(m[0].replace(/<(\w+)[^>]*\baria-hidden="true"[^>]*\/>/g, ""))) {
          offenders.push(file);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});

describe("HL-06: internal tools stay out of the index", () => {
  const headers = readFileSync("public/_headers", "utf8");

  it("serves /front-desk and every sub-path with noindex, nofollow", () => {
    expect(headers).toMatch(/^\/front-desk\n\s+X-Robots-Tag: noindex, nofollow$/m);
    expect(headers).toMatch(/^\/front-desk\/\*\n\s+X-Robots-Tag: noindex, nofollow$/m);
  });

  it("serves /construction-builder with noindex, follow (header and meta agree)", () => {
    expect(headers).toMatch(/^\/construction-builder\n\s+X-Robots-Tag: noindex, follow$/m);
    const page = readFileSync("src/pages/ConstructionBuilder.tsx", "utf8");
    expect(page).toContain('path="/construction-builder"');
    expect(page).not.toMatch(/path="\/construction-builder"\s+noindex\s*(\/>|\n)/);
    expect(page.match(/noindex="follow"/g)?.length).toBe(2);
  });

  it("keeps the internal tools out of the sitemap", () => {
    const sitemap = readFileSync("public/sitemap.xml", "utf8");
    for (const p of ["/front-desk", "/construction-builder", "/roofing-builder", "/roofing-intake", "/construction-intake", "/design-intake", "/consultation", "/construction/consultation", "/thank-you", "/lp/"]) {
      // exact URL, or anything under it ("/lp/" covers every landing page)
      const exact = p.endsWith("/") ? null : `highlandernc.com${p}</loc>`;
      if (exact) expect(sitemap).not.toContain(exact);
      expect(sitemap).not.toContain(`highlandernc.com${p.replace(/\/$/, "")}/`);
    }
  });
});

describe("HL-02: product accuracy", () => {
  it("keeps off-list product posts out of every recommendation pool", async () => {
    const { WIDGET_EXCLUDED_POST_SLUGS, BLOG_PRODUCT_NOTES } = await import("@/data/widget-excluded-posts");
    const { pickArticles } = await import("@/lib/proof-kit");
    const { getRelatedBlogs, recommendableBlogPosts, linkableBlogPosts } = await import("@/data/blogs");
    const { getServiceBlogLinks, getTownBlogLinks } = await import("@/lib/internal-links");
    const topics = ["roofing", "replacement", "repair", "metal", "gutters", "storm", "skylights", "commercial", "all"] as const;
    for (const t of topics) for (const p of pickArticles(t, 50)) expect(WIDGET_EXCLUDED_POST_SLUGS.has(p.slug)).toBe(false);
    for (const p of recommendableBlogPosts()) expect(WIDGET_EXCLUDED_POST_SLUGS.has(p.slug)).toBe(false);
    for (const slug of WIDGET_EXCLUDED_POST_SLUGS) {
      // still live and in the sitemap pool
      expect(linkableBlogPosts().some((p) => p.slug === slug)).toBe(true);
      // never recommended from a sibling post
      for (const other of linkableBlogPosts().slice(0, 40)) {
        expect(getRelatedBlogs(other.slug, 10).some((p) => p.slug === slug)).toBe(false);
      }
      // every excluded post explains what Highlander installs instead
      expect(BLOG_PRODUCT_NOTES[slug]?.href).toMatch(/^\/roofing/);
    }
    const links = [
      ...getServiceBlogLinks("Copper Gutters", "gutters", 20),
      ...getServiceBlogLinks("Cedar Shake Roofing", "specialty", 20),
      ...getTownBlogLinks("Highlands", 50),
    ];
    for (const l of links) expect(WIDGET_EXCLUDED_POST_SLUGS.has(l.href.replace("/blog/", ""))).toBe(false);
  });

  it("offers only 6-inch K-style aluminum gutters on the gutters page", () => {
    const src = readFileSync("src/pages/Gutters.tsx", "utf8");
    expect(src).not.toMatch(/copper/i);
    expect(src).not.toMatch(/5-inch and 6-inch/);
    expect(src).toContain("6-inch K-style aluminum gutters");
  });

  it("names Landmark Pro (not Presidential or Grand Manor) on Franklin and drops real cedar offers", () => {
    const copy = readFileSync("src/data/city-page-copy.ts", "utf8");
    expect(copy).not.toMatch(/Presidential|Grand Manor/);
    expect(copy).toContain("We don't install 3-tab.");
    expect(copy).not.toContain("Real cedar shake for owners who want the original");
    expect(readFileSync("src/data/business.ts", "utf8")).not.toMatch(/cedar shake and Brava/);
  });
});
