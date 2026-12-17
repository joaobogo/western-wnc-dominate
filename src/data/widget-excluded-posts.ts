/**
 * Blog posts about products Highlander does not install as a standard offer
 * (copper, real cedar shake, Class 4 impact shingles). The posts stay live,
 * indexed and in the sitemap; they are only kept out of every "related posts" /
 * "Worth reading" recommendation block so service, town and blog pages don't
 * steer visitors to products the company doesn't sell.
 *
 * Source: Site Fix Spec 17 Dec 2026, HL-02 step 1 (docs/site-fix-2026-12).
 */
export const WIDGET_EXCLUDED_POST_SLUGS: ReadonlySet<string> = new Set([
  "copper-gutters-patina",
  "copper-roof-benefits",
  "copper-chimney-flashing",
  "copper-roof-maintenance",
  "copper-roof-lifespan",
  "copper-roof-cost",
  "copper-gutters-cost",
  "cedar-shake-roofing",
  "cedar-shake-maintenance",
  "class-4-shingles-cost",
]);

/** True when a post may appear in a recommendation block. */
export const isRecommendablePost = (p: { slug: string }) => !WIDGET_EXCLUDED_POST_SLUGS.has(p.slug);

/**
 * Posts that point at products Highlander installs (CertainTeed Landmark Pro,
 * standing seam metal, Brava synthetic shake, 6-inch K-style gutters). Link
 * blocks list these first when they match the topic.
 */
export const INSTALLED_PRODUCT_RE = /landmark|dimensional shingle|standing seam|brava|synthetic shake|6-inch|6 inch|k-style|seamless gutter/i;

/**
 * Short note shown at the top of each off-list product post (HL-02 step 3):
 * what Highlander installs instead, with a link to that service page.
 * Full rewrites of these posts go to BabyLoveGrowth, not here (spec G9).
 */
export const BLOG_PRODUCT_NOTES: Record<string, { text: string; href: string; anchor: string }> = {
  "copper-gutters-patina": { text: "Highlander installs seamless 6-inch K-style aluminum gutters. Here's how copper compares.", href: "/roofing/gutters", anchor: "See our 6-inch seamless gutters" },
  "copper-gutters-cost": { text: "Highlander installs seamless 6-inch K-style aluminum gutters. Here's how copper compares.", href: "/roofing/gutters", anchor: "See our 6-inch seamless gutters" },
  "copper-roof-benefits": { text: "Highlander installs standing seam metal roofs, not copper roofs. Here's how copper compares.", href: "/roofing/metal", anchor: "See our standing seam metal roofs" },
  "copper-roof-cost": { text: "Highlander installs standing seam metal roofs, not copper roofs. Here's how copper compares.", href: "/roofing/metal", anchor: "See our standing seam metal roofs" },
  "copper-roof-lifespan": { text: "Highlander installs standing seam metal roofs, not copper roofs. Here's how copper compares.", href: "/roofing/metal", anchor: "See our standing seam metal roofs" },
  "copper-roof-maintenance": { text: "Highlander installs standing seam metal roofs, not copper roofs. Here's how copper compares.", href: "/roofing/metal", anchor: "See our standing seam metal roofs" },
  "copper-chimney-flashing": { text: "Copper flashing isn't a standard Highlander offer. We repair and replace chimney flashing as part of roof repair.", href: "/roofing/roof-repair", anchor: "See our roof repair" },
  "cedar-shake-roofing": { text: "Highlander installs Brava synthetic shake: the cedar look without the upkeep.", href: "/roofing/brava-synthetic", anchor: "See Brava synthetic shake" },
  "cedar-shake-maintenance": { text: "Highlander installs Brava synthetic shake: the cedar look without the upkeep.", href: "/roofing/brava-synthetic", anchor: "See Brava synthetic shake" },
  "class-4-shingles-cost": { text: "Highlander installs CertainTeed Landmark Pro dimensional shingles. Here's how Class 4 shingles compare.", href: "/roofing/residential", anchor: "See our shingle roofs" },
};
