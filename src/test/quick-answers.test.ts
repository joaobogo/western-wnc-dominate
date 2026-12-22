import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getBlogBySlug } from "@/data/blogs";
import {
  BLOG_QUICK_ANSWERS,
  COST_QUICK_ANSWER,
  QA_REVIEWER,
  QA_UPDATED_DATE,
  quickAnswerPlain,
  withQuickAnswerFaq,
} from "@/data/quick-answers";
import { BLOG_VISUALS } from "@/components/visuals/QuestionVisuals";
import { metalSystems } from "@/data/metal-roof-cost";
import { screenedPorchesContent, screenedPorchGuide } from "@/content/construction/screened-porches";

// John's December 2026 core update guide (3 Dec 2026).
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

describe("December 2026 guide: Quick answer boxes", () => {
  const all = Object.entries(BLOG_QUICK_ANSWERS);

  it("covers the 10 blog question pages plus the extras, each live and indexable", () => {
    // 10 question posts + the insurance extra + the Cashiers post (closed early,
    // 3 Dec), which moved to the main winter-prep post when it merged on 14 Dec.
    expect(all).toHaveLength(12);
    for (const [slug] of all) {
      const post = getBlogBySlug(slug);
      expect(post, slug).toBeTruthy();
      expect(post!.canonicalTo, slug).toBeFalsy();
      expect(post!.indexable, slug).not.toBe(false);
      // Posts refreshed after the boxes went in carry their later, real revision date.
      const revised: Record<string, string> = { "winter-roof-preparation-highlands": "2026-12-14", "roof-sheathing-thickness": "2026-12-22" };
      expect(post!.updated, slug).toBe(revised[slug] ?? QA_UPDATED_DATE);
      expect(sitemap, slug).toContain(`https://highlandernc.com/blog/${slug}<`);
    }
  });

  it("answer first, 40–70 words (the lightning page keeps its existing opening), three facts", () => {
    for (const [slug, qa] of [...all, ["roofing-cost-western-nc", COST_QUICK_ANSWER] as const]) {
      const n = words(quickAnswerPlain(qa.lede));
      if (slug !== "lightning-and-metal-roofs") {
        expect(n, slug).toBeGreaterThanOrEqual(40);
        expect(n, slug).toBeLessThanOrEqual(70);
      }
      expect(qa.facts, slug).toHaveLength(3);
      expect(qa.lede, slug).not.toMatch(/\[[A-Z ]+\]|TODO/);
    }
  });

  it("links: a service page and /request-inspection, all to indexable sitemap pages", () => {
    for (const [slug, qa] of [...all, ["roofing-cost-western-nc", COST_QUICK_ANSWER] as const]) {
      expect(qa.links.map((l) => l.href), slug).toContain("/request-inspection");
      expect(qa.links.length, slug).toBeGreaterThanOrEqual(2);
      for (const l of qa.links) expect(sitemap, `${slug} -> ${l.href}`).toContain(`https://highlandernc.com${l.href}<`);
    }
  });

  it("numbers match the site's cost and lifespan tables", () => {
    // The cost page's table reads the metal ranges from metal-roof-cost.ts.
    const metal = metalSystems.map((m) => m.rangePerSquare.replace(/ – /g, "–")).join(" | ");
    for (const r of ["$650–$1,100", "$1,000–$1,700", "$1,300–$2,100"]) {
      expect(metal).toContain(r);
      expect(COST_QUICK_ANSWER.lede).toContain(r);
    }
    expect(readFileSync("src/pages/RoofingCostWNC.tsx", "utf8")).toContain("About $450–$750 (published national range)");
    const table = getBlogBySlug("roof-lifespan-mountain-home-wnc")!.content;
    for (const row of [
      "| Dimensional asphalt shingles | 25–30 years | 18–25 years |",
      "| Class 4 impact-resistant shingles | 30–50 years | 22–32 years |",
      "| Exposed-fastener metal | 25–40 years | 25–35 years |",
      "| Standing seam metal | 40–50+ years | 40+ years |",
      "| Synthetic shake or slate | 50 years | 40–50 years |",
      "| Natural cedar shake | 30 years | 15–25 years |",
      "| Natural slate | 75–150 years | 75+ years |",
    ]) expect(table).toContain(row);
    const seam = getBlogBySlug("standing-seam-vs-exposed-fastener")!.content;
    expect(seam).toContain("| Installed price per square in WNC | $1,300–$2,100 | $650–$1,100 |");
    expect(getBlogBySlug("class-4-shingles-cost")!.content).toContain("$11,250 to $18,750");
  });

  it("the reviewer line names the team until Luke confirms", () => {
    expect(QA_REVIEWER).toBe("Reviewed by the Highlander roofing team");
    const box = readFileSync("src/components/seo/QuickAnswer.tsx", "utf8");
    for (const cls of ['className={`quick-answer', 'aria-labelledby="qa-title"', 'id="qa-title" className="qa-label"', 'className="qa-question"', 'className="qa-lede"', 'className="qa-facts"', 'className="qa-meta"', "<time dateTime="]) {
      expect(box).toContain(cls);
    }
  });

  it("the box is the first Question/Answer in FAQPage schema, with no duplicate", () => {
    const qa = BLOG_QUICK_ANSWERS["metal-roof-noise"];
    const faqs = withQuickAnswerFaq(qa, [{ question: "Are metal roofs noisy?", answer: "old" }, { question: "Other?", answer: "x" }])!;
    expect(faqs[0]).toEqual({ question: qa.question, answer: quickAnswerPlain(qa.lede) });
    expect(faqs.map((f) => f.question)).toEqual(["Are metal roofs noisy?", "Other?"]);
    const blogPage = readFileSync("src/pages/BlogPost.tsx", "utf8");
    expect(blogPage).toContain("faqs: withQuickAnswerFaq(quickAnswer, post.faqs)");
    expect(blogPage).toContain('author: "Highlander Team"');
    expect(blogPage).toContain("dateModified: post.updated ?? post.date");
    expect(readFileSync("src/pages/RoofingCostWNC.tsx", "utf8")).toContain("withQuickAnswerFaq(COST_QUICK_ANSWER");
  });

  it("titles and H1s are unchanged (freeze)", () => {
    const cost = readFileSync("src/pages/RoofingCostWNC.tsx", "utf8");
    expect(cost).toContain('title="New Roof Cost in North Carolina (2026) | Highlander"');
    expect(getBlogBySlug("roof-sheathing-thickness")!.title).toMatch(/Sheathing/);
    expect(screenedPorchesContent.hero.h1).toBe("Screened Porches & Sunrooms in Western NC");
    expect(screenedPorchesContent.title).toBe("Screened Porch Builder in Franklin, NC | Highlander");
  });
});

describe("December 2026 guide: page fixes", () => {
  it("the lightning page's opening moved into the box, not repeated", () => {
    const c = getBlogBySlug("lightning-and-metal-roofs")!.content;
    expect(c).not.toContain("No. A metal roof does not attract lightning");
    expect(BLOG_QUICK_ANSWERS["lightning-and-metal-roofs"].lede).toContain("A metal roof does not attract lightning");
  });

  it("architectural-shingle-lifespan agrees with the lifespan page", () => {
    const p = getBlogBySlug("architectural-shingle-lifespan")!;
    expect(p.content).toContain("Manufacturers rate dimensional shingles for 25–30 years; on Western North Carolina homes we usually see 18–25.");
    expect(p.content).not.toMatch(/22 to 30 years/);
    expect(p.excerpt).not.toMatch(/22 to 30 years/);
  });

  it("each page in the guide's summary has its visual (blistering: a pattern diagram until real photos)", () => {
    expect(Object.keys(BLOG_VISUALS).sort()).toEqual(
      Object.keys(BLOG_QUICK_ANSWERS).filter((s) => s !== "winter-roof-preparation-highlands").sort(),
    );
    expect(readFileSync("src/pages/RoofingCostWNC.tsx", "utf8")).toContain("<CostRangesVisual />");
    const v = readFileSync("src/components/visuals/QuestionVisuals.tsx", "utf8");
    expect((v.match(/<svg /g) ?? []).length).toBe((v.match(/<title id=/g) ?? []).length);
    expect(readFileSync("src/index.css", "utf8")).toMatch(/@media \(prefers-reduced-motion: no-preference\) \{\n {2}\.anim \.qv-grow/);
  });

  it("the insurance checklist PDF exists", () => {
    expect(readFileSync("public/downloads/roof-damage-checklist.pdf").subarray(0, 4).toString()).toBe("%PDF");
  });

  it("screened porches: the guide's quick answer and 600–900 added words, no prices", () => {
    expect(screenedPorchesContent.quickAnswer.answer).toBe(
      "A screened porch adds bug-free outdoor living under a roof tied into your house. In Western North Carolina most are built in spring and summer, so winter is the time to plan, design and permit.",
    );
    expect(screenedPorchesContent.faqs[0].question).toBe(screenedPorchesContent.quickAnswer.question);
    const text = JSON.stringify(screenedPorchGuide);
    const added = words(text.replace(/[{}[\]",:]/g, " ").replace(/\b(heading|intro|items|term|text|outro|columns|rows|note|steps|when|what|costDrivers|comparison|mountains|permits|timeline)\b/g, ""));
    expect(added).toBeGreaterThanOrEqual(600);
    expect(added).toBeLessThanOrEqual(900);
    expect(text).not.toMatch(/\$\d/);
    expect(text).toMatch(/Macon County/);
    expect(text).toMatch(/Jackson County/);
    expect(screenedPorchGuide.timeline.steps.map((s) => s.when)).toEqual(["Dec–Feb", "Mar–Apr", "May"]);
  });
});
