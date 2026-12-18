import RelatedLinks, { type RelatedLinkItem } from "@/components/RelatedLinks";

interface ServiceInternalLinksProps {
  title: string;
  slug: string;
  /** Kept for call-site compatibility; the block no longer carries a CTA. */
  intent?: "estimate" | "consultation";
}

/**
 * Fixed labels for non-blog pages. Blog links take the post's own title.
 * Links render as titles only: a description repeated on 3+ service pages is
 * exactly the boilerplate round 3 removed.
 */
const PAGE_LABELS: Record<string, { label: string; description: string }> = {
  "/roofing-cost-western-nc": { label: "Roof Replacement Cost in Western NC (2026)", description: "Price ranges and what moves the number on a mountain roof." },
  "/roofing/metal/cost": { label: "Metal Roofing Cost in Western NC (2026)", description: "Installed price ranges per square for each metal system." },
  "/roofing/roof-replacement": { label: "Roof Replacement", description: "When a repair stops making sense." },
  "/roofing/roof-repair": { label: "Roof Repair", description: "Leaks, flashing and storm damage on mountain roofs." },
  "/roofing/storm-damage": { label: "Storm Damage Repair", description: "Documentation and repairs after wind, hail and falling trees." },
  "/roofing/metal": { label: "Metal Roofing", description: "Standing seam and metal panel roofs for mountain homes." },
  "/roofing/brava-synthetic": { label: "Brava Synthetic Shake & Slate", description: "The shake or slate look without the upkeep." },
  "/roofing/specialty": { label: "Specialty Roofing", description: "Brava shake and slate, standing seam and complex rooflines." },
  "/roofing/property-managers": { label: "Roofing for Property Managers", description: "Scheduling and documentation for managed properties." },
  "/roofing/gutters": { label: "Seamless Gutters & Gutter Guards", description: "Sized for mountain rainfall and installed with the roof." },
  "/construction/renovations": { label: "Home Renovations", description: "Kitchens, baths, basements and whole-home work." },
  "/exterior-improvements": { label: "Exterior Improvements", description: "Siding, windows, trim and exterior repairs." },
  "/recent-projects": { label: "Recent Projects", description: "Finished work across Western NC, with photos." },
};

/**
 * SEO round 3 (30 Nov 2026): ONE related-links block per service page, at
 * most five links, picked for that service. It replaced three overlapping
 * blocks (generic "Related pages you may find useful", a town grid repeated
 * word for word on 11 pages, and a separate guides line).
 */
export const SERVICE_RELATED: Record<string, string[]> = {
  "roof-replacement": ["/roofing-cost-western-nc", "/roofing/metal/cost", "/blog/roof-lifespan-mountain-home-wnc", "/blog/roof-replacement-timeline", "/blog/roof-underlayment-types"],
  "roof-repair": ["/blog/brown-ceiling-stains", "/blog/shingle-nail-pops", "/roofing/storm-damage", "/roofing/roof-replacement", "/roofing-cost-western-nc"],
  "storm-damage": ["/blog/storm-damage-roof-inspection", "/blog/roof-insurance-claim-process", "/blog/storm-chaser-roofing", "/roofing/roof-repair", "/roofing-cost-western-nc"],
  "metal-roofing": ["/roofing/metal/cost", "/blog/metal-vs-shingle-roof-western-nc", "/blog/metal-shingles-vs-standing-seam", "/blog/best-roofing-materials-highlands-nc", "/blog/skylights-on-metal-roofs"],
  gutters: ["/blog/gutter-size-western-nc-mountain-homes", "/blog/gutter-guards-worth-it-western-nc", "/blog/5-inch-vs-6-inch-gutters", "/blog/gutter-hanger-types", "/blog/gutter-installation-franklin-nc"],
  "residential-roofing": ["/roofing/roof-repair", "/roofing/roof-replacement", "/roofing/metal", "/blog/best-roofing-materials-highlands-nc", "/roofing-cost-western-nc"],
  skylights: ["/blog/skylights-on-metal-roofs", "/blog/skylight-leak-repair", "/blog/skylight-replacement-cost", "/blog/skylight-placement", "/roofing/roof-replacement"],
  "brava-synthetic": ["/blog/synthetic-slate-roofing", "/blog/brava-synthetic-vs-cedar-shake-vs-slate-wnc", "/blog/best-roofing-materials-highlands-nc", "/roofing/specialty", "/roofing-cost-western-nc"],
  "specialty-roofing": ["/blog/brava-synthetic-vs-cedar-shake-vs-slate-wnc", "/blog/skylights-on-metal-roofs", "/blog/synthetic-slate-roofing", "/roofing/brava-synthetic", "/roofing/metal"],
  "commercial-roofing": ["/roofing/property-managers", "/roofing/metal", "/roofing/roof-repair", "/roofing/gutters", "/roofing-cost-western-nc"],
  siding: ["/exterior-improvements", "/construction/renovations", "/roofing/gutters", "/recent-projects"],
};

/** Blog link labels (the posts' own titles). Kept here, not read from blogs.ts, so service pages don't download the whole blog library; seo-round3.test.tsx checks they match. */
export const BLOG_LABELS: Record<string, string> = {
  "5-inch-vs-6-inch-gutters": "5-Inch vs. 6-Inch Gutters: Size Each Roof Run",
  "best-roofing-materials-highlands-nc": "Best Roofing Materials for North Carolina Mountain Homes (2026)",
  "brava-synthetic-vs-cedar-shake-vs-slate-wnc": "Brava Synthetic vs Cedar Shake vs Natural Slate for Mountain Homes",
  "brown-ceiling-stains": "Brown Ceiling Stains: What They Mean and What to Do First",
  "cedar-shake-roofing": "Cedar Shake Roofing in the Mountains: Lifespan and Care",
  "copper-gutters-cost": "Copper Gutters Cost: Per-Foot Budgets and Estimate Extras",
  "copper-roof-lifespan": "Copper Roof Lifespan: How Long It Lasts on a Mountain Home",
  "gutter-guards-worth-it-western-nc": "Gutter Guards in Western NC: Are They Worth It for Mountain Homes?",
  "gutter-installation-franklin-nc": "Gutter Installation in Franklin, NC: Why Water Management Matters",
  "gutter-size-western-nc-mountain-homes": "Why 5-Inch Gutters Overflow in Western North Carolina and How to Size Them Properly",
  "metal-shingles-vs-standing-seam": "Metal Shingles vs. Standing Seam: Which Roof Fits Your Home?",
  "metal-vs-shingle-roof-western-nc": "Metal vs. Shingle Roofing: What's Best for WNC Mountain Homes?",
  "roof-insurance-claim-process": "Roof Insurance Claim Process: 8 Steps From Damage to Payout",
  "roof-lifespan-mountain-home-wnc": "How Long Do Roofs Last in NC? Real Lifespans for Mountain Homes (2026)",
  "roof-replacement-timeline": "Roof Replacement Timeline: What to Expect in Western NC",
  "roof-underlayment-types": "Roof Underlayment Types: Felt, Synthetic and Peel-and-Stick",
  "shingle-nail-pops": "Shingle Nail Pops: Causes, Risks and the Right Repair",
  "skylight-leak-repair": "Skylight Leak Repair for Western NC Mountain Homes",
  "skylight-placement": "Even Daylight, Less Risk: Skylight Placement for Mountain Homes",
  "skylight-replacement-cost": "Skylight Replacement Costs in Western NC: 2026 Guide",
  "skylights-on-metal-roofs": "Skylights on Metal Roofs: How They Are Installed and Flashed",
  "storm-chaser-roofing": "Storm Chaser Roofing in North Carolina: How to Spot and Avoid It",
  "storm-damage-roof-inspection": "Storm Damage Roof Inspection: A Homeowner Photo Checklist",
  "synthetic-slate-roofing": "Synthetic Slate Roofing: Cost, Wind Rating and Mountain Installation",
};

export const serviceRelatedLinks = (slug: string): RelatedLinkItem[] =>
  (SERVICE_RELATED[slug] ?? [])
    .map((href): RelatedLinkItem | null => {
      if (href.startsWith("/blog/")) {
        const label = BLOG_LABELS[href.slice("/blog/".length)];
        return label ? { label, href } : null;
      }
      const page = PAGE_LABELS[href];
      return page ? { label: page.label, href } : null;
    })
    .filter((l): l is RelatedLinkItem => l !== null)
    .slice(0, 5);

const ServiceInternalLinks = ({ title, slug }: ServiceInternalLinksProps) => (
  <RelatedLinks
    eyebrow="Keep Exploring"
    heading={`Related reading for ${title.toLowerCase()}`}
    columns={2}
    links={serviceRelatedLinks(slug)}
  />
);

export default ServiceInternalLinks;
