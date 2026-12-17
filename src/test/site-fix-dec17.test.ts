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
