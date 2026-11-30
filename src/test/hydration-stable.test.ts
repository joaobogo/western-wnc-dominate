import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Nov 30, 2026 health check: React hydration errors (#418/#423) on /locations,
// /blog and others. The pre-rendered HTML must match the first client render,
// so render paths may not depend on the visitor's clock or on mount effects
// that the build browser runs before saving the page.
const src = (f: string) => readFileSync(f, "utf8");

describe("pre-rendered pages hydrate without re-rendering", () => {
  it("the blog's New badges and seasonal box use the build day, not the visitor's clock", () => {
    const blog = src("src/pages/Blog.tsx");
    expect(blog).toMatch(/BUILD_NOW = SNAPSHOT_DAY/);
    expect(blog).not.toMatch(/Date\.now\(\)/);
    expect(blog).not.toMatch(/new Date\(\)\.getMonth\(\)/);
  });

  it("the footer year comes from the build", () => {
    const footer = src("src/components/Footer.tsx");
    expect(footer).toMatch(/COPYRIGHT_YEAR/);
    expect(footer).not.toMatch(/\{new Date\(\)\.getFullYear\(\)\}/);
  });

  it("the showroom map keeps its placeholder in the build snapshot", () => {
    expect(src("src/components/locations/ShowroomMap.tsx")).toMatch(/if \(isPrerender\(\)\) return;/);
    const prerender = src("scripts/prerender.mjs");
    expect(prerender.match(/addInitScript\(\(\) => \{ window\.__HL_PRERENDER__ = true; \}\)/g)).toHaveLength(2);
  });
});
