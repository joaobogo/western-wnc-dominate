import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { applyRule, loadRedirectRules } from "@redirect-rules";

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

describe("HL-03 Franklin hub", () => {
  it("has the spec title, H1, subhead and meta", async () => {
    const { getTownBySlug } = await import("@/data/towns");
    const t = getTownBySlug("franklin-nc")!;
    expect(t.metaTitle).toBe("Franklin, NC Roofers | Repair & Replacement | Highlander");
    expect(t.h1).toBe("Roofers in Franklin, NC");
    expect(t.heroSubhead).toBe("Roof repair, replacement and metal roofing across Macon County");
    expect(t.metaDescription.length).toBeGreaterThanOrEqual(110);
    expect(t.metaDescription.length).toBeLessThanOrEqual(160);
  });

  it("has the four service sections, each 120-200 words with its money link", async () => {
    const { getTownBySlug } = await import("@/data/towns");
    const { getCityPageCopy } = await import("@/data/city-page-copy");
    const copy = getCityPageCopy(getTownBySlug("franklin-nc")!)!;
    const byHeading = Object.fromEntries((copy.hubSections ?? []).map((s) => [s.heading, s]));
    const want: [string, string][] = [
      ["Roof repair in Franklin", "/roofing/roof-repair"],
      ["Roof replacement in Franklin", "/roofing/roof-replacement"],
      ["Standing seam metal roofs in Franklin", "/roofing/metal"],
      ["6-inch seamless gutters in Franklin", "/roofing/gutters"],
    ];
    for (const [h, href] of want) {
      const s = byHeading[h];
      expect(s, h).toBeTruthy();
      const words = s.paragraphs.join(" ").split(/\s+/).length;
      expect(words, h).toBeGreaterThanOrEqual(120);
      expect(words, h).toBeLessThanOrEqual(200);
      expect(s.links.map((l) => l.href)).toContain(href);
    }
    expect(copy.showroomSection?.heading).toBe("Visit our Franklin showroom");
    expect(copy.showroomSection?.link.href).toBe("/locations/franklin-nc");
    expect(copy.proofHeading).toBe("Franklin projects");
    expect(copy.proof.map((p) => p.href)).toContain("/projects/living-room-addition-franklin");
    expect(copy.neighborhoods?.heading).toBe("Franklin neighborhoods we serve");
    for (const n of ["Otto", "Cartoogechaye", "Cowee", "Iotla", "Holly Springs"]) {
      expect(copy.neighborhoods?.items.map((i) => i.name)).toContain(n);
    }
    // Three real Google reviews.
    expect([copy.review, ...(copy.moreReviews ?? [])].filter(Boolean)).toHaveLength(3);
    const qs = copy.faqs.map((f) => f.question);
    expect(qs).toContain("How much does a roof replacement cost in Franklin, NC?");
    expect(qs).toContain("Do you need a permit for a new roof in Macon County?");
    expect(qs).toContain("How fast can you repair a leak in Franklin?");
    expect(copy.faqs.find((f) => f.question.startsWith("How much"))?.link?.href).toBe("/roofing-cost-western-nc");
  });

  it("homepage H1 and anchors, and the showroom page link", () => {
    const hero = readFileSync("src/components/Hero.tsx", "utf8");
    const h1 = hero.slice(hero.indexOf("<h1"), hero.indexOf("</h1>"));
    expect(h1.replace(/<[^>]+>|\{" "\}/g, " ").replace(/\s+/g, " ").trim()).toBe("Roofing & Construction in Franklin, NC");
    const links = readFileSync("src/components/home/PriorityLocalLinks.tsx", "utf8");
    expect(links).toMatch(/anchor: "roofers in Franklin, NC",\s+to: "\/service-areas\/franklin-nc"/);
    expect(links).toMatch(/anchor: "Highlands roofers",\s+to: "\/service-areas\/highlands-nc"/);
    expect(readFileSync("src/pages/LocationPage.tsx", "utf8")).toContain("Franklin roof repair &amp; replacement");
  });
});

describe("HL-04 Highlands page", () => {
  it("has no Cedar in title, H1 or meta, and the spec heading", async () => {
    const { getTownBySlug } = await import("@/data/towns");
    const t = getTownBySlug("highlands-nc")!;
    expect(t.metaTitle).toBe("Highlands, NC Roofers | Standing Seam & Brava | Highlander");
    expect(t.h1).toBe("Highlands, NC Roofers for the Plateau");
    expect(t.heroSubhead).toBe("Standing seam metal and Brava synthetic shake built for 4,118 ft");
    for (const v of [t.metaTitle, t.h1, t.metaDescription]) expect(v).not.toMatch(/\bcedar\b(?! or slate look)/i);
    expect(t.metaDescription.length).toBeLessThanOrEqual(160);
    expect(t.metaDescription).toMatch(/Photo updates for owners/);
  });

  it("the local-factors post links the town page in its first paragraph", async () => {
    const { blogPosts } = await import("@/data/blogs");
    const post = blogPosts.find((p) => p.slug === "roofing-company-highlands-nc-local-factors")!;
    expect(post.content.split("\n\n")[0]).toContain("[Highlands, NC roofing](/service-areas/highlands-nc)");
  });
});

describe("HL-05 hero CTA order and trust bar", () => {
  it("one hero pair and a data-driven trust bar", async () => {
    const { HERO_CTA, CTA } = await import("@/lib/cta-config");
    const { PHONE_DISPLAY } = await import("@/data/business");
    expect(HERO_CTA.call).toBe(`Call ${PHONE_DISPLAY}`);
    expect(HERO_CTA.estimate).toBe(CTA.mobileSticky);
    const { heroTrustItems } = await import("@/components/hero/HeroTrustLine");
    const { GOOGLE_REVIEW_AGGREGATE } = await import("@/data/reviews");
    const items = heroTrustItems();
    expect(items[0]).toBe(`${GOOGLE_REVIEW_AGGREGATE.ratingValue}★ Google · ${GOOGLE_REVIEW_AGGREGATE.reviewCount} reviews`);
    expect(items.slice(1)).toEqual(["Licensed NC General Contractor", "CertainTeed ShingleMaster PREMIER", "VELUX Certified"]);
  });

  it("every roofing, construction and town hero uses the shared pair", () => {
    const files = [
      "StormDamage", "SyntheticRoofing", "RoofReplacement", "Gutters", "MetalRoofing", "SpecialtyRoofing",
      "CommercialRoofing", "Skylights", "ResidentialRoofing", "Siding", "RoofRepair", "MetalRoofingCost",
      "OutdoorLivingSubPage", "RoofingDivision", "Handyman", "TownPage",
    ].map((f) => `src/pages/${f}.tsx`).concat([
      "src/components/construction-page/ConstructionHero.tsx",
      "src/components/service/FocusedServicePage.tsx",
    ]);
    for (const f of files) {
      const src = readFileSync(f, "utf8");
      expect(src, f).toContain("<HeroActions");
      expect(src, f).toContain("<HeroTrustLine");
      const h1 = src.search(/<(motion\.)?h1\b|\{hero\.h1\}|\{p\.h1\}/);
      const hero = src.slice(Math.max(0, h1), src.indexOf("</section>", h1));
      expect(hero, f).not.toMatch(/See What My (Roof|Gutters|Skylights) Needs|Discuss Your (Project|Roof)<|Get My (Metal|Brava) Roof Scoped|Get My Storm Damage Documented|Get My Siding Scope/);
    }
    const town = readFileSync("src/pages/TownPage.tsx", "utf8");
    expect(town.indexOf("<HeroActions")).toBeLessThan(town.indexOf("{mobileLead}"));
  });

  it("phone intros are cut to 45 words at a sentence", async () => {
    const { shortLead } = await import("@/lib/short-lead");
    const long = "One two three four five six seven eight nine ten. ".repeat(6).trim();
    const out = shortLead(long);
    expect(out.split(/\s+/).length).toBeLessThanOrEqual(45);
    expect(out.endsWith(".")).toBe(true);
    expect(shortLead("Short line.")).toBe("Short line.");
  });

  it("the form line reads its hours from business.ts", async () => {
    const { PRIMARY_HOURS_SHORT } = await import("@/data/business");
    expect(PRIMARY_HOURS_SHORT).toBe("Mon\u2013Fri 8\u20135");
    for (const f of ["src/components/FastLeadForm.tsx", "src/components/InspectionForm.tsx"]) {
      expect(readFileSync(f, "utf8"), f).toContain("<FormTalkLine");
    }
  });
});

describe("HL-14 blog service CTA", () => {
  it("covers the 20 spec posts, each mapped to a live service page", async () => {
    const { BLOG_SERVICE_CTA } = await import("@/data/blog-service-cta");
    const { blogPosts } = await import("@/data/blogs");
    expect(Object.keys(BLOG_SERVICE_CTA)).toHaveLength(20);
    for (const slug of Object.keys(BLOG_SERVICE_CTA)) expect(blogPosts.some((p) => p.slug === slug), slug).toBe(true);
    expect(BLOG_SERVICE_CTA["roof-replacement-tax-deductible"].extra?.href).toBe("/financing");
    expect(BLOG_SERVICE_CTA["class-4-shingles-cost"].service).toBe("/roofing/residential");
  });

  it("renders after Key Takeaways and as the closing CTA, with no click handlers", () => {
    const post = readFileSync("src/pages/BlogPost.tsx", "utf8");
    expect(post.indexOf('<ServiceCTA position="top"')).toBeGreaterThan(post.indexOf("Key Takeaways"));
    expect(post).toContain('<ServiceCTA position="end"');
    const cta = readFileSync("src/components/blog/ServiceCTA.tsx", "utf8");
    expect(cta).not.toMatch(/onClick/);
    expect(cta).toContain("HERO_CTA.call");
    expect(cta).toContain("HERO_CTA.estimate");
    expect(cta).toContain('data-gtm-cta="request_inspection"');
  });
});

describe("HL-16 remaining 404s", () => {
  it("each old URL is one 301 hop to a live page, no chain", () => {
    const rules = loadRedirectRules();
    for (const [from, to] of [
      ["/guest-in-law-suites", "/construction/additions"],
      ["/landscape-lighting", "/construction/outdoor-living"],
      ["/wood-shake-installation", "/roofing/brava-synthetic"],
    ]) {
      const hit = applyRule(rules, from);
      expect(hit?.rule.status, from).toBe(301);
      expect(hit!.to).toBe(to);
      expect(applyRule(rules, to), `${to} chains`).toBeNull();
    }
  });
});

describe("HL-15 call and lead parameters", () => {
  type Loose = { dataLayer: Record<string, unknown>[] };
  it("maps every call button placement to one of the six link_location values", async () => {
    const { phoneLinkLocation } = await import("@/lib/gtm");
    expect(phoneLinkLocation("header")).toBe("header");
    expect(phoneLinkLocation("roofing_hero")).toBe("hero");
    expect(phoneLinkLocation("sticky_bar")).toBe("sticky_mobile");
    expect(phoneLinkLocation("footer_cta")).toBe("footer");
    expect(phoneLinkLocation("form_submit_line")).toBe("form_note");
    expect(phoneLinkLocation("blog_service_cta_end")).toBe("body");
    expect(phoneLinkLocation("content")).toBe("body");
  });

  it("phone_click carries page_path and link_location; generate_lead carries form_location", async () => {
    const { trackPhoneClick, trackFormSuccess } = await import("@/lib/gtm");
    (window as unknown as Loose).dataLayer = [];
    window.history.pushState({}, "", "/roofing/roof-repair");
    trackPhoneClick({ phone_number: "+18285247773", link_url: "tel:+18285247773", click_location: "roofing_hero" });
    trackFormSuccess({ form_name: "estimate_request", form_id: "estimate_request", cta_location: "request_estimate_page", lead_id: "hl15-lead-1" });
    const layer = (window as unknown as Loose).dataLayer;
    expect(layer.filter((e) => e.event === "phone_click")).toHaveLength(1);
    expect(layer.find((e) => e.event === "phone_click")).toMatchObject({ page_path: "/roofing/roof-repair", link_location: "hero" });
    expect(layer.filter((e) => e.event === "generate_lead")).toHaveLength(1);
    expect(layer.find((e) => e.event === "generate_lead")).toMatchObject({ form_location: "request_estimate_page" });
    window.history.pushState({}, "", "/");
  });
});

describe("HL-18 commercial and specialty list the installed products only", () => {
  it("no copper, natural cedar, natural slate, coatings or modified bitumen offered", () => {
    const com = readFileSync("src/pages/CommercialRoofing.tsx", "utf8").replace(/^\/\/.*$/gm, "");
    expect(com).not.toMatch(/modified bitumen|coating|silicone|elastomeric/i);
    expect(com).toMatch(/TPO/);
    expect(com).toMatch(/EPDM/);
    expect(com).not.toMatch(/15\+|Years Commercial Experience|several WNC property management groups/);
    const spec = readFileSync("src/pages/SpecialtyRoofing.tsx", "utf8");
    expect(spec).not.toMatch(/copper meets|Copper Accents|zinc|Natural Cedar Shake|cedar-001|cedar-shake-estate-highlands/);
    expect(spec).toContain("Do you install wood shake or stone slate?");
  });
});
