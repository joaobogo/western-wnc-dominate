import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import {
  AREAS_ALSO_COVERED,
  DIVISION_PAGE_FOR_SERVICE,
  MERGE_MAP,
  MERGED_COUNTY_SLUGS,
  MERGED_TOWN_SLUGS,
  internalHref,
  isMergedPath,
} from "@/data/seo-consolidation";
import { allTowns, towns } from "@/data/towns";
import { counties } from "@/data/counties";
import { serviceTownContent, serviceTownHref } from "@/data/service-town-content";
import { buildTownFAQs } from "@/data/town-faqs-generated";
import { getCityPageCopy } from "@/data/city-page-copy";
import { projectDetails } from "@/data/projects";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";

// John's "Highlander SEO Recovery Handoff" (30 Nov 2026): cut the templated
// city pages with 301s, fix the template bugs, rewrite the four main cities.

// SEO fix list, 14 Dec 2026: 16 of the 17 kept pages were retired (301), and
// John retired the last one (hendersonville-nc/roof-repair) later that day.
const RETIRED_DEC14: Record<string, string> = {
  "franklin-nc/construction": "/service-areas/franklin-nc", "highlands-nc/construction": "/service-areas/highlands-nc",
  "highlands-nc/outdoor-living": "/service-areas/highlands-nc", "sylva-nc/construction": "/service-areas/sylva-nc",
  "sylva-nc/metal-roofing": "/service-areas/sylva-nc", "asheville-nc/metal-roofing": "/roofing/metal",
  "hendersonville-nc/metal-roofing": "/roofing/metal", "bryson-city-nc/metal-roofing": "/roofing/metal",
  "cherokee-nc/metal-roofing": "/roofing/metal", "brevard-nc/roof-replacement": "/roofing/roof-replacement",
  "waynesville-nc/roofing": "/roofing", "murphy-nc/roof-repair": "/roofing/roof-repair",
  "lake-toxaway-nc/roof-repair": "/roofing/roof-repair", "murphy-nc/construction": "/construction",
  "hayesville-nc/construction": "/construction", "lake-toxaway-nc/construction": "/construction",
  "hendersonville-nc/roof-repair": "/roofing/roof-repair",
};

const csv = readFileSync("scripts/fixtures/seo-consolidation-2026-11-30.csv", "utf8").trim().split("\n").slice(1);
const handoffMap = new Map(csv.map((l) => l.split(",").slice(0, 2) as [string, string]));
const redirects = readFileSync("public/_redirects", "utf8").split("\n");
const rules = redirects.map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => l.split(/\s+/));
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const manifest: string[] = JSON.parse(readFileSync("public/prerender-manifest.json", "utf8")).routes;

describe("the 118-rule map from the handoff, plus the 39 John approved", () => {
  it("contains every handoff rule exactly, and 157 rules in all", () => {
    expect(handoffMap.size).toBe(118);
    // Round 4 (1 Dec 2026): the Asheville and Hendersonville hubs are noindex, so
    // John repointed their merged service pages to the division page instead.
    const round4 = /^\/service-areas\/(asheville|hendersonville)-nc\/[^/]+$/;
    // 17 Dec 2026 (Site Fix Spec HL-17, John approved): the Transylvania County
    // hub is its own page again, so its 30 Nov rule is gone.
    const unmerged = new Set(["/service-areas/county/transylvania-county"]);
    for (const [from, to] of handoffMap) {
      if (unmerged.has(from)) expect(MERGE_MAP[from], from).toBeUndefined();
      else if (round4.test(from) && to.startsWith("/service-areas/")) expect(MERGE_MAP[from], from).toBe(DIVISION_PAGE_FOR_SERVICE[from.split("/").pop()!]);
      else expect(MERGE_MAP[from], from).toBe(to);
    }
    expect(Object.keys(MERGE_MAP)).toHaveLength(157 + 17 - 1);
  });

  it("14 Dec 2026: all 17 retired city x service pages 301 to the fix list's targets", () => {
    for (const [p, to] of Object.entries(RETIRED_DEC14)) expect(MERGE_MAP[`/service-areas/${p}`], p).toBe(to);
  });

  it("never touches the main city pages or the three county hubs", () => {
    for (const t of towns) expect(isMergedPath(`/service-areas/${t.slug}`), t.slug).toBe(false);
    for (const c of ["macon-county", "jackson-county", "haywood-county"]) expect(isMergedPath(`/service-areas/county/${c}`)).toBe(false);
  });

  it("is paid-ads safe: only /service-areas/ paths, no wildcards, and no chains", () => {
    for (const [from, to] of Object.entries(MERGE_MAP)) {
      expect(from.startsWith("/service-areas/"), from).toBe(true);
      expect(from, from).not.toMatch(/[:*?]/);
      expect(isMergedPath(to), `${from} -> ${to} chains`).toBe(false);
    }
  });

  it("each rule is a forced 301 (with its trailing-slash twin) that wins over every other rule", () => {
    for (const [from, to] of Object.entries(MERGE_MAP)) {
      for (const f of [from, `${from}/`]) {
        const first = rules.findIndex((r) => r[0] === f);
        expect(first, f).toBeGreaterThanOrEqual(0);
        expect(rules[first].slice(1), f).toEqual([to, "301!"]);
        // Nothing before it could catch the same path (the www/http host rules are full URLs).
        // A query-conditioned rule ("/* _r=:r ...", 14 Dec 2026) only fires when that parameter is present.
        expect(rules.slice(0, first).some((r) => r[0] === f || (!r[0].startsWith("http") && r[0].includes("*") && !/=/.test(r[1])))).toBe(false);
      }
    }
  });

  it("no older rule still points at a merged page (one hop, never two)", () => {
    for (const r of rules) {
      if (r.length < 2) continue;
      const target = r[1].replace(/^https:\/\/highlandernc\.com/, "");
      expect(isMergedPath(target), `${r[0]} -> ${r[1]}`).toBe(false);
    }
  });

  it("merged pages leave the sitemap and the prerender list; city pages stay built", () => {
    for (const from of Object.keys(MERGE_MAP)) {
      expect(sitemap.includes(`<loc>https://highlandernc.com${from}</loc>`), from).toBe(false);
      expect(manifest.includes(from), from).toBe(false);
    }
    for (const t of towns) expect(manifest.includes(`/service-areas/${t.slug}`), t.slug).toBe(true);
  });
});

describe("links and lists follow the merge", () => {
  it("merged small towns and counties leave the page lists, but leads still match them", () => {
    for (const slug of MERGED_TOWN_SLUGS) {
      expect(towns.some((t) => t.slug === slug), slug).toBe(false);
      expect(allTowns.some((t) => t.slug === slug), slug).toBe(true);
    }
    expect(counties.map((c) => c.slug).sort()).toEqual(["haywood-county", "jackson-county", "macon-county", "transylvania-county"]);
    for (const slug of MERGED_COUNTY_SLUGS) expect(isMergedPath(`/service-areas/county/${slug}`), slug).toBe(true);
  });

  it("no service-town page is generated for a merged URL", () => {
    for (const e of serviceTownContent) expect(isMergedPath(`/service-areas/${e.townSlug}/${e.serviceSlug}`), `${e.townSlug}/${e.serviceSlug}`).toBe(false);
  });

  it("a link to a merged city x service page goes to the division page; a merged town to its parent", () => {
    expect(internalHref("/service-areas/franklin-nc/roof-repair")).toBe("/roofing/roof-repair");
    expect(internalHref("/service-areas/highlands-nc/metal-roofing")).toBe("/roofing/metal");
    expect(internalHref("/service-areas/waynesville-nc/handyman")).toBe("/construction/handyman");
    expect(internalHref("/service-areas/whittier-nc")).toBe("/service-areas/waynesville-nc");
    expect(internalHref("/service-areas/county/swain-county")).toBe("/service-areas/county/jackson-county");
    expect(internalHref("/roofing/metal")).toBe("/roofing/metal");
    expect(serviceTownHref("franklin-nc", "roof-repair")).toBe("/roofing/roof-repair");
    expect(serviceTownHref("highlands-nc", "construction")).toBe("/construction");
    expect(serviceTownHref("hendersonville-nc", "roof-repair")).toBe("/roofing/roof-repair");
  });

  it("the parent page names the merged small towns in an Areas we cover line", () => {
    expect(AREAS_ALSO_COVERED["/service-areas/waynesville-nc"]).toEqual(["Maggie Valley", "Clyde", "Canton", "Whittier"]);
    expect(AREAS_ALSO_COVERED["/service-areas/sylva-nc"]).toEqual(["Tuckasegee"]);
  });
});

describe("template bugs (handoff section 3)", () => {
  const faqFor = (slug: string) => buildTownFAQs(allTowns.find((t) => t.slug === slug)!);

  it("1. the roof-system FAQ names a real system, never a service", () => {
    for (const t of towns) {
      const a = buildTownFAQs(t).find((f) => f.question.startsWith("Which roofing system"))!.answer;
      expect(a, t.slug).toMatch(/CertainTeed Landmark Pro|standing seam metal|Brava synthetic/);
      expect(a, t.slug).not.toMatch(/restoration|dimensional asphalt roofing/i);
    }
  });

  it("2. each town's permit answer names its own office (Franklin no longer talks about Highlands)", () => {
    const franklin = faqFor("franklin-nc").find((f) => /permit/i.test(f.question))!.answer;
    expect(franklin).toContain("Macon County Building Inspections");
    expect(franklin).not.toMatch(/Highlands|club/i);
    expect(faqFor("sylva-nc").find((f) => /permit/i.test(f.question))!.answer).toContain("Permitting & Code Enforcement");
  });

  it("3. no Highlands's or Cashiers's anywhere in the generated copy", () => {
    for (const t of towns) expect(JSON.stringify(buildTownFAQs(t)), t.slug).not.toMatch(/s's\b/);
  });

  it("4 + 5. crew badge and elevation come from one source", () => {
    const page = readFileSync("src/pages/TownPage.tsx", "utf8");
    // Site Fix Spec 17 Dec 2026 (HL-05): the hero proof line became the shared
    // trust bar; no crew-base claim is hard-coded and the call uses the showroom's number.
    expect(page).not.toMatch(/Franklin-based crews/);
    expect(page).toContain("phoneTel={telHref(callPhoneE164(showroom.location))}");
    expect(readFileSync("src/data/town-proof.ts", "utf8")).not.toContain('"2,800 ft"');
  });

  it("6. service cards no longer repeat one sentence with the town name swapped", () => {
    expect(readFileSync("src/components/town/TownLandingSections.tsx", "utf8")).not.toMatch(/desc: \(t: TownData\)/);
  });

  it("7. the trust band names a job from this town, or leaves the line out", () => {
    const { container: local } = render(<MemoryRouter><ConversionTrustBlock variant="band" town="Highlands" /></MemoryRouter>);
    expect(local.textContent).toMatch(/Recent: .*Highlands, NC/);
    const { container: none } = render(<MemoryRouter><ConversionTrustBlock variant="band" town="Otto" /></MemoryRouter>);
    expect(none.textContent).not.toMatch(/Recent:/);
  });
});

describe("the four rewritten city pages (handoff section 4)", () => {
  const SLUGS = ["franklin-nc", "highlands-nc", "waynesville-nc", "cashiers-nc", "sylva-nc", "murphy-nc", "hayesville-nc", "lake-toxaway-nc"];

  it.each(SLUGS)("%s publishes no [bracketed] placeholder and only documented proof", (slug) => {
    const town = allTowns.find((t) => t.slug === slug)!;
    const copy = getCityPageCopy(town)!;
    // Every published string (not the JSON punctuation around them).
    const strings: string[] = [];
    const walk = (v: unknown): void => {
      if (typeof v === "string") strings.push(v);
      else if (v && typeof v === "object") Object.values(v).forEach(walk);
    };
    walk(copy);
    for (const t of [...strings, town.metaTitle, town.metaDescription, town.h1 ?? ""]) expect(t).not.toMatch(/\[|\]|Robert/);
    for (const p of copy.proof) {
      const project = projectDetails.find((x) => `/projects/${x.slug}` === p.href);
      expect(project, p.title).toBeTruthy();
      // A job from another town is labelled with that town.
      if (!project!.location.startsWith(town.name)) expect(p.nearby, p.title).toBe(`Nearby — ${project!.location}`);
    }
    // One elevation per page: the section states the towns.ts value.
    if (slug !== "cashiers-nc" && slug !== "hayesville-nc") expect(copy.intro + copy.sectionParagraphs.join(" ")).toContain(town.elevation);
  });

  it("Franklin keeps Beth Schumacher's review, verbatim from the review data", () => {
    const copy = getCityPageCopy(allTowns.find((t) => t.slug === "franklin-nc")!)!;
    expect(copy.review?.author).toBe("Beth Schumacher, Franklin");
    expect(copy.review?.quote).toMatch(/multiple trees falling on the roof/);
  });

  it("Waynesville's small-jobs answer links the handyman page", () => {
    const copy = getCityPageCopy(allTowns.find((t) => t.slug === "waynesville-nc")!)!;
    expect(copy.faqs.find((f) => f.question.startsWith("Do you do small jobs"))!.link!.href).toBe("/construction/handyman");
  });
});

describe("round 2 handoff (30 Nov 2026, evening)", () => {
  it("14 Dec 2026: no city x service page is kept, listed in sitemap.xml or linked", async () => {
    const { KEPT_PAGE_LINKS, KEPT_SERVICE_TOWN_PAGES } = await import("@/data/seo-consolidation");
    expect(KEPT_SERVICE_TOWN_PAGES.size).toBe(0);
    expect(Object.keys(KEPT_PAGE_LINKS)).toHaveLength(0);
    expect(sitemap).not.toMatch(/<loc>https:\/\/highlandernc\.com\/service-areas\/(?!county\/)[^/<]+\/[^/<]+<\/loc>/);
  });

  it("the temporary redirect sitemap lists the 118 handoff URLs, is not in robots.txt and no rule catches it", () => {
    const xml = readFileSync("public/sitemap-redirects.xml", "utf8");
    const locs = [...xml.matchAll(/<loc>https:\/\/highlandernc\.com([^<]+)<\/loc>/g)].map((m) => m[1]);
    // Round 3 (30 Nov 2026) replaced the file with a 169-URL version: the 118
    // city URLs plus 51 redirected blog posts; 1 Dec 2026 added the 5 outdoor-
    // kitchen URLs from PR #61 (see seo-round3.test.tsx).
    // 14 Dec 2026 added 21: the 17 retired city x service pages, two blog posts,
    // /finance and /hibu-video-splash. 17 Dec 2026 (HL-17) took the Transylvania
    // County hub out again: it is a live page now.  22 Dec 2026 (HL-117) added 12 merged posts.
    expect(locs).toHaveLength(206);
    const city = locs.filter((l) => l.startsWith("/service-areas/"));
    const live = "/service-areas/county/transylvania-county";
    expect(new Set(city)).toEqual(new Set([...[...handoffMap.keys()].filter((k) => k !== live), ...Object.keys(RETIRED_DEC14).map((p) => `/service-areas/${p}`)]));
    expect(readFileSync("public/robots.txt", "utf8")).not.toContain("sitemap-redirects");
    expect(rules.some((r) => r[0] === "/sitemap-redirects.xml" || r[0] === "/sitemap-*")).toBe(false);
  });

  it("no banned word slipped in from the handoff copy (the archi- words)", () => {
    for (const slug of ["lake-toxaway-nc", "murphy-nc"]) {
      const town = allTowns.find((t) => t.slug === slug)!;
      const text = JSON.stringify(getCityPageCopy(town)) + town.metaDescription;
      expect(text, slug).not.toMatch(/architect/i);
    }
  });
});
