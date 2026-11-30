import { describe, it, expect } from "vitest";
import { KEPT_SERVICE_TOWN_PAGES } from "@/data/seo-consolidation";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { serviceTownContent, indexableServiceTownPairs, isServiceTownIndexable } from "@/data/service-town-content";
import { counties } from "@/data/counties";

// "What we prerender" (public/prerender-manifest.json) must be a superset of
// "what we ask Google to index" (public/sitemap.xml), and the sitemap must
// never carry a noindex coverage page. Both files are regenerated in prebuild.

const norm = (p: string) => (p === "/" ? "/" : p.replace(/\/+$/, ""));
const sitemapPath = resolve("public/sitemap.xml");
const manifestPath = resolve("public/prerender-manifest.json");
const generated = existsSync(sitemapPath) && existsSync(manifestPath);

const sitemap = generated
  ? new Set([...readFileSync(sitemapPath, "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => norm(new URL(m[1]).pathname)))
  : new Set<string>();
const manifest = generated
  ? new Set((JSON.parse(readFileSync(manifestPath, "utf8")).routes as string[]).map(norm))
  : new Set<string>();

describe.skipIf(!generated)("sitemap vs prerender manifest", () => {
  it("every sitemap URL is in the prerender manifest", () => {
    expect([...sitemap].filter((p) => !manifest.has(p))).toEqual([]);
  });

  it("every hand-written (indexable) service×town page is in the sitemap", () => {
    const missing = indexableServiceTownPairs()
      .map((e) => `/service-areas/${e.townSlug}/${e.serviceSlug}`)
      .filter((p) => !sitemap.has(p));
    expect(missing).toEqual([]);
  });

  it("no noindex service×town page (generated, or hand-written with indexable:false) is in the sitemap, but all are prerendered", () => {
    const coverage = serviceTownContent
      .filter((e) => !isServiceTownIndexable(e.townSlug, e.serviceSlug))
      .map((e) => `/service-areas/${e.townSlug}/${e.serviceSlug}`);
    // Since round 2 of the SEO consolidation (30 Nov 2026) every service×town
    // page left is one of the 17 kept, indexable pages, so this list may be empty.
    expect(coverage.filter((p) => sitemap.has(p))).toEqual([]);
    expect(coverage.filter((p) => !manifest.has(p))).toEqual([]);
  });

  it("the indexable service×town pages are exactly the 17 kept in the SEO consolidation", () => {
    // Round 2 handoff (30 Nov 2026): the kept pages in other towns had no links
    // and were noindex; they are now indexable, linked and in the sitemap.
    const indexable = indexableServiceTownPairs().map((p) => `/service-areas/${p.townSlug}/${p.serviceSlug}`).sort();
    expect(indexable).toEqual([...KEPT_SERVICE_TOWN_PAGES].sort());
    for (const p of indexable) expect(sitemap.has(p), p).toBe(true);
  });

  it("every county hub is prerendered; only the indexable ones are in the sitemap", () => {
    // Indexable since 15 Sep 2026 (SEO spec T2); counties with indexable:false stay noindex,follow.
    const path = (c: { slug: string }) => `/service-areas/county/${c.slug}`;
    expect(counties.map(path).filter((p) => !manifest.has(p))).toEqual([]);
    expect(counties.filter((c) => c.indexable !== false).map(path).filter((p) => !sitemap.has(p))).toEqual([]);
    expect(counties.filter((c) => c.indexable === false).map(path).filter((p) => sitemap.has(p))).toEqual([]);
  });

  it("the noindex funnel steps are prerendered but never in the sitemap", () => {
    for (const p of ["/roofing-intake", "/construction-intake", "/design-intake", "/roofing-builder", "/construction-builder", "/construction/consultation"]) {
      expect(manifest.has(p), `${p} missing from manifest`).toBe(true);
      expect(sitemap.has(p), `${p} must not be in the sitemap`).toBe(false);
    }
  });

  it("manifest routes carry no trailing slash and no duplicates", () => {
    const raw = JSON.parse(readFileSync(manifestPath, "utf8")).routes as string[];
    expect(raw.filter((p) => p !== "/" && p.endsWith("/"))).toEqual([]);
    expect(new Set(raw).size).toBe(raw.length);
  });
});
