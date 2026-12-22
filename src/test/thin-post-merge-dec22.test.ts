import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { blogPosts, linkableBlogPosts } from "@/data/blogs";

// John, 22 Dec 2026 (HL-117): twelve thin posts merged into stronger pages.
const MERGED: Record<string, string> = {
  "design-consultation-agreement-construction-project": "/construction/design",
  "planning-your-mountain-home-layout": "/construction/design",
  "floor-plan-modernization-older-homes": "/construction/renovations",
  "phased-renovation-planning-wnc": "/construction/renovations",
  "designing-for-drainage-foundation-safety": "/construction/outdoor-living/hardscape",
  "outdoor-living-cashiers-nc-mountain-homes": "/construction/outdoor-living",
  "emergency-roof-repair-wnc": "/roofing/storm-damage",
  "heavy-rain-roofs-gutters-western-nc": "/roofing/gutters",
  "understanding-roof-ventilation-mountain-homes": "/blog/roof-ventilation-requirements",
  "mountain-roof-ventilation-science": "/blog/roof-ventilation-requirements",
  "roof-leak-repair-western-nc": "/blog/roof-leaks-in-rain",
  "skylight-leaks-roof-or-skylight-wnc": "/blog/skylight-leak-repair",
};
const redirects = readFileSync("public/_redirects", "utf8").split("\n").map((l) => l.trim().split(/\s+/));
const target = (from: string) => redirects.filter((r) => r[0] === from).map((r) => [r[1], r[2]]);

describe("thin post merge, 22 Dec 2026", () => {
  it("each merged post has one 301 to a live page, with and without a trailing slash", () => {
    for (const [slug, to] of Object.entries(MERGED)) {
      expect(target(`/blog/${slug}`), slug).toEqual([[to, "301!"]]);
      expect(target(`/blog/${slug}/`), slug).toEqual([[to, "301!"]]);
      expect(target(to), `${to} chains`).toEqual([]);
    }
  });

  it("no remaining post links to a merged post", () => {
    for (const p of blogPosts.filter((b) => !(b.slug in MERGED))) {
      for (const slug of Object.keys(MERGED)) expect(p.content.includes(`/blog/${slug})`), `${p.slug} links ${slug}`).toBe(false);
    }
    expect(linkableBlogPosts().some((p) => p.slug in MERGED)).toBe(false);
  });

  it("the useful parts moved to the surviving posts", () => {
    const content = (slug: string) => blogPosts.find((p) => p.slug === slug)!.content;
    expect(content("skylight-leak-repair")).toContain("## Is It the Skylight, the Flashing or Something Else?");
    expect(content("roof-leaks-in-rain")).toContain("### Signs that show before the ceiling stain");
  });

  it("the old Bryson City and Waynesville posts go to their own town page", () => {
    for (const town of ["bryson-city", "waynesville"]) {
      expect(target(`/blog/roof-repair-vs-replacement-${town}-nc`)).toEqual([[`/service-areas/${town}-nc`, "301!"]]);
    }
  });
});
