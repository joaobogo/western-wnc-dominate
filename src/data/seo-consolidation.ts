/**
 * SEO consolidation, 30 Nov 2026 (Nov 2026 core update recovery; John's
 * "Highlander SEO Recovery Handoff"). Single source of truth for the city
 * pages that were merged: public/_redirects (301!), the sitemap, the prerender
 * list, the page generators and every link builder read from here, so a
 * merged URL can never be rebuilt or linked again.
 *
 * MERGE_MAP: the 118 rules from highlander-redirects.csv, plus 39 more city ×
 * service pages the map did not list (30 belong to the five merged small
 * towns, 9 others), added with John's OK on 30 Nov using the same pattern.
 * Paid-ads safety: only /service-areas/ paths; no wildcards.
 */
export const MERGE_MAP: Readonly<Record<string, string>> = {
  "/service-areas/brevard-nc/construction": "/service-areas/brevard-nc",
  "/service-areas/sapphire-nc/construction": "/service-areas/sapphire-nc",
  "/service-areas/highlands-nc/additions": "/service-areas/highlands-nc",
  "/service-areas/bryson-city-nc/construction": "/service-areas/bryson-city-nc",
  "/service-areas/asheville-nc/construction": "/construction", // round 4: hub is noindex
  "/service-areas/cashiers-nc/home-repairs": "/service-areas/cashiers-nc",
  "/service-areas/lake-glenville-nc/construction": "/service-areas/lake-glenville-nc",
  "/service-areas/cherokee-nc/construction": "/service-areas/cherokee-nc",
  "/service-areas/waynesville-nc/additions": "/service-areas/waynesville-nc",
  "/service-areas/franklin-nc/home-repairs": "/service-areas/franklin-nc",
  "/service-areas/bryson-city-nc/roofing": "/service-areas/bryson-city-nc",
  "/service-areas/sapphire-nc/storm-damage": "/service-areas/sapphire-nc",
  "/service-areas/bryson-city-nc/roof-replacement": "/service-areas/bryson-city-nc",
  "/service-areas/waynesville-nc/roof-repair": "/service-areas/waynesville-nc",
  "/service-areas/cullowhee-nc/construction": "/service-areas/cullowhee-nc",
  "/service-areas/franklin-nc/gutters": "/service-areas/franklin-nc",
  "/service-areas/hendersonville-nc/roof-replacement": "/roofing/roof-replacement", // round 4: hub is noindex
  "/service-areas/asheville-nc/roofing": "/roofing", // round 4: hub is noindex
  "/service-areas/asheville-nc/roof-replacement": "/roofing/roof-replacement", // round 4: hub is noindex
  "/service-areas/waynesville-nc/metal-roofing": "/service-areas/waynesville-nc",
  "/service-areas/hendersonville-nc/construction": "/construction", // round 4: hub is noindex
  "/service-areas/asheville-nc/roof-repair": "/roofing/roof-repair", // round 4: hub is noindex
  "/service-areas/lake-toxaway-nc/roofing": "/service-areas/lake-toxaway-nc",
  "/service-areas/scaly-mountain-nc/roof-repair": "/service-areas/scaly-mountain-nc",
  "/service-areas/franklin-nc/metal-roofing": "/service-areas/franklin-nc",
  "/service-areas/waynesville-nc/roof-replacement": "/service-areas/waynesville-nc",
  "/service-areas/highlands-nc/metal-roofing": "/service-areas/highlands-nc",
  "/service-areas/brevard-nc/metal-roofing": "/service-areas/brevard-nc",
  "/service-areas/franklin-nc/roof-replacement": "/service-areas/franklin-nc",
  "/service-areas/cashiers-nc/roofing": "/service-areas/cashiers-nc",
  "/service-areas/otto-nc/roofing": "/service-areas/otto-nc",
  "/service-areas/asheville-nc/storm-damage": "/roofing/storm-damage", // round 4: hub is noindex
  "/service-areas/cashiers-nc/roof-repair": "/service-areas/cashiers-nc",
  "/service-areas/sylva-nc/roofing": "/service-areas/sylva-nc",
  "/service-areas/franklin-nc/storm-damage": "/service-areas/franklin-nc",
  "/service-areas/cherokee-nc/roof-repair": "/service-areas/cherokee-nc",
  "/service-areas/murphy-nc/metal-roofing": "/service-areas/murphy-nc",
  "/service-areas/cashiers-nc/storm-damage": "/service-areas/cashiers-nc",
  "/service-areas/scaly-mountain-nc/roofing": "/service-areas/scaly-mountain-nc",
  "/service-areas/cherokee-nc/roofing": "/service-areas/cherokee-nc",
  "/service-areas/cullowhee-nc/roofing-construction": "/service-areas/cullowhee-nc",
  "/service-areas/dillsboro-nc/roof-replacement": "/service-areas/dillsboro-nc",
  "/service-areas/otto-nc/metal-roofing": "/service-areas/otto-nc",
  "/service-areas/waynesville-nc/storm-damage": "/service-areas/waynesville-nc",
  "/service-areas/otto-nc/roof-repair": "/service-areas/otto-nc",
  "/service-areas/sapphire-nc/roof-replacement": "/service-areas/sapphire-nc",
  "/service-areas/hendersonville-nc/storm-damage": "/roofing/storm-damage", // round 4: hub is noindex
  "/service-areas/hayesville-nc/roof-repair": "/service-areas/hayesville-nc",
  "/service-areas/murphy-nc/roofing": "/service-areas/murphy-nc",
  "/service-areas/dillsboro-nc/construction": "/service-areas/dillsboro-nc",
  "/service-areas/highlands-nc/synthetic-brava": "/service-areas/highlands-nc",
  "/service-areas/highlands-nc/roof-repair": "/service-areas/highlands-nc",
  "/service-areas/cashiers-nc/metal-roofing": "/service-areas/cashiers-nc",
  "/service-areas/lake-glenville-nc/roof-repair": "/service-areas/lake-glenville-nc",
  "/service-areas/hayesville-nc/storm-damage": "/service-areas/hayesville-nc",
  "/service-areas/cullowhee-nc/roof-replacement": "/service-areas/cullowhee-nc",
  "/service-areas/sylva-nc/roofing-construction": "/service-areas/sylva-nc",
  "/service-areas/cherokee-nc/roof-replacement": "/service-areas/cherokee-nc",
  "/service-areas/sapphire-nc/roofing": "/service-areas/sapphire-nc",
  "/service-areas/hayesville-nc/metal-roofing": "/service-areas/hayesville-nc",
  "/service-areas/brevard-nc/roofing": "/service-areas/brevard-nc",
  "/service-areas/lake-toxaway-nc/roof-replacement": "/service-areas/lake-toxaway-nc",
  "/service-areas/lake-glenville-nc/storm-damage": "/service-areas/lake-glenville-nc",
  "/service-areas/sapphire-nc/metal-roofing": "/service-areas/sapphire-nc",
  "/service-areas/hayesville-nc/roofing": "/service-areas/hayesville-nc",
  "/service-areas/brevard-nc/outdoor-living": "/service-areas/brevard-nc",
  "/service-areas/brevard-nc/roof-repair": "/service-areas/brevard-nc",
  "/service-areas/highlands-nc/home-repairs": "/service-areas/highlands-nc",
  "/service-areas/highlands-nc/roofing": "/service-areas/highlands-nc",
  "/service-areas/lake-toxaway-nc/metal-roofing": "/service-areas/lake-toxaway-nc",
  "/service-areas/cashiers-nc/roof-replacement": "/service-areas/cashiers-nc",
  "/service-areas/scaly-mountain-nc/metal-roofing": "/service-areas/scaly-mountain-nc",
  "/service-areas/waynesville-nc/construction": "/service-areas/waynesville-nc",
  "/service-areas/highlands-nc/storm-damage": "/service-areas/highlands-nc",
  "/service-areas/cashiers-nc/synthetic-brava": "/service-areas/cashiers-nc",
  "/service-areas/sylva-nc/storm-damage": "/service-areas/sylva-nc",
  "/service-areas/otto-nc/storm-damage": "/service-areas/otto-nc",
  "/service-areas/scaly-mountain-nc/roof-replacement": "/service-areas/scaly-mountain-nc",
  "/service-areas/highlands-nc/roof-replacement": "/service-areas/highlands-nc",
  "/service-areas/cherokee-nc/storm-damage": "/service-areas/cherokee-nc",
  "/service-areas/scaly-mountain-nc/construction": "/service-areas/scaly-mountain-nc",
  "/service-areas/brevard-nc/storm-damage": "/service-areas/brevard-nc",
  "/service-areas/hendersonville-nc/roofing": "/roofing", // round 4: hub is noindex
  "/service-areas/dillsboro-nc/roofing": "/service-areas/dillsboro-nc",
  "/service-areas/bryson-city-nc/storm-damage": "/service-areas/bryson-city-nc",
  "/service-areas/franklin-nc/roof-repair": "/service-areas/franklin-nc",
  "/service-areas/murphy-nc/storm-damage": "/service-areas/murphy-nc",
  "/service-areas/otto-nc/construction": "/service-areas/otto-nc",
  "/service-areas/cashiers-nc/gutters": "/service-areas/cashiers-nc",
  "/service-areas/sylva-nc/roof-replacement": "/service-areas/sylva-nc",
  "/service-areas/lake-glenville-nc/roofing": "/service-areas/lake-glenville-nc",
  "/service-areas/lake-toxaway-nc/storm-damage": "/service-areas/lake-toxaway-nc",
  "/service-areas/lake-glenville-nc/roof-replacement": "/service-areas/lake-glenville-nc",
  "/service-areas/bryson-city-nc/roof-repair": "/service-areas/bryson-city-nc",
  "/service-areas/dillsboro-nc/roof-repair": "/service-areas/dillsboro-nc",
  "/service-areas/cullowhee-nc/roofing": "/service-areas/cullowhee-nc",
  "/service-areas/scaly-mountain-nc/storm-damage": "/service-areas/scaly-mountain-nc",
  "/service-areas/sylva-nc/additions": "/service-areas/sylva-nc",
  "/service-areas/cullowhee-nc/storm-damage": "/service-areas/cullowhee-nc",
  "/service-areas/sapphire-nc/roof-repair": "/service-areas/sapphire-nc",
  "/service-areas/cashiers-nc/construction": "/service-areas/cashiers-nc",
  "/service-areas/highlands-nc/gutters": "/service-areas/highlands-nc",
  "/service-areas/sylva-nc/roof-repair": "/service-areas/sylva-nc",
  "/service-areas/waynesville-nc/gutters": "/service-areas/waynesville-nc",
  "/service-areas/waynesville-nc/handyman": "/construction/handyman",
  "/service-areas/canton-nc": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc": "/service-areas/waynesville-nc",
  "/service-areas/whittier-nc": "/service-areas/waynesville-nc",
  "/service-areas/maggie-valley-nc": "/service-areas/waynesville-nc",
  "/service-areas/tuckasegee-nc": "/service-areas/sylva-nc",
  "/service-areas/highlands": "/service-areas/highlands-nc",
  "/service-areas/county/buncombe-county": "/service-areas/county/haywood-county",
  "/service-areas/county/madison-county": "/service-areas/county/haywood-county",
  "/service-areas/county/henderson-county": "/service-areas/county/haywood-county",
  "/service-areas/county/swain-county": "/service-areas/county/jackson-county",
  "/service-areas/county/transylvania-county": "/service-areas/county/jackson-county",
  "/service-areas/county/cherokee-county": "/service-areas/county/macon-county",
  "/service-areas/county/clay-county": "/service-areas/county/macon-county",
  "/service-areas/asheville-nc/additions": "/construction/additions", // round 4: hub is noindex
  "/service-areas/canton-nc/construction": "/service-areas/waynesville-nc",
  "/service-areas/canton-nc/metal-roofing": "/service-areas/waynesville-nc",
  "/service-areas/canton-nc/roof-repair": "/service-areas/waynesville-nc",
  "/service-areas/canton-nc/roof-replacement": "/service-areas/waynesville-nc",
  "/service-areas/canton-nc/roofing": "/service-areas/waynesville-nc",
  "/service-areas/canton-nc/storm-damage": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc/construction": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc/metal-roofing": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc/roof-repair": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc/roof-replacement": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc/roofing": "/service-areas/waynesville-nc",
  "/service-areas/clyde-nc/storm-damage": "/service-areas/waynesville-nc",
  "/service-areas/cullowhee-nc/metal-roofing": "/service-areas/cullowhee-nc",
  "/service-areas/cullowhee-nc/roof-repair": "/service-areas/cullowhee-nc",
  "/service-areas/dillsboro-nc/metal-roofing": "/service-areas/dillsboro-nc",
  "/service-areas/dillsboro-nc/storm-damage": "/service-areas/dillsboro-nc",
  "/service-areas/hayesville-nc/roof-replacement": "/service-areas/hayesville-nc",
  "/service-areas/lake-glenville-nc/metal-roofing": "/service-areas/lake-glenville-nc",
  "/service-areas/maggie-valley-nc/construction": "/service-areas/waynesville-nc",
  "/service-areas/maggie-valley-nc/metal-roofing": "/service-areas/waynesville-nc",
  "/service-areas/maggie-valley-nc/roof-repair": "/service-areas/waynesville-nc",
  "/service-areas/maggie-valley-nc/roof-replacement": "/service-areas/waynesville-nc",
  "/service-areas/maggie-valley-nc/roofing": "/service-areas/waynesville-nc",
  "/service-areas/maggie-valley-nc/storm-damage": "/service-areas/waynesville-nc",
  "/service-areas/murphy-nc/roof-replacement": "/service-areas/murphy-nc",
  "/service-areas/otto-nc/roof-replacement": "/service-areas/otto-nc",
  "/service-areas/tuckasegee-nc/construction": "/service-areas/sylva-nc",
  "/service-areas/tuckasegee-nc/metal-roofing": "/service-areas/sylva-nc",
  "/service-areas/tuckasegee-nc/roof-repair": "/service-areas/sylva-nc",
  "/service-areas/tuckasegee-nc/roof-replacement": "/service-areas/sylva-nc",
  "/service-areas/tuckasegee-nc/roofing": "/service-areas/sylva-nc",
  "/service-areas/tuckasegee-nc/storm-damage": "/service-areas/sylva-nc",
  "/service-areas/whittier-nc/construction": "/service-areas/waynesville-nc",
  "/service-areas/whittier-nc/metal-roofing": "/service-areas/waynesville-nc",
  "/service-areas/whittier-nc/roof-repair": "/service-areas/waynesville-nc",
  "/service-areas/whittier-nc/roof-replacement": "/service-areas/waynesville-nc",
  "/service-areas/whittier-nc/roofing": "/service-areas/waynesville-nc",
  "/service-areas/whittier-nc/storm-damage": "/service-areas/waynesville-nc",
};

/** Small towns folded into a main city page (their whole /service-areas/{slug} tree is redirected). */
export const MERGED_TOWN_SLUGS: ReadonlySet<string> = new Set(["canton-nc", "clyde-nc", "whittier-nc", "maggie-valley-nc", "tuckasegee-nc"]);

/** County hubs folded into Macon, Jackson or Haywood. */
export const MERGED_COUNTY_SLUGS: ReadonlySet<string> = new Set([
  "buncombe-county", "madison-county", "henderson-county", "swain-county", "transylvania-county", "cherokee-county", "clay-county",
]);

const strip = (path: string) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

/** Where a merged URL now lives, or null when the path is not merged. */
export const mergedTarget = (path: string): string | null => MERGE_MAP[strip(path)] ?? null;

export const isMergedPath = (path: string): boolean => mergedTarget(path) !== null;

/**
 * Parent division page for each service slug (moved here from
 * service-town-content.ts, which re-exports it, so light chunks can use it).
 */
export const DIVISION_PAGE_FOR_SERVICE: Record<string, string> = {
  roofing: "/roofing",
  "roof-repair": "/roofing/roof-repair",
  "roof-replacement": "/roofing/roof-replacement",
  "metal-roofing": "/roofing/metal",
  "storm-damage": "/roofing/storm-damage",
  gutters: "/roofing/gutters",
  skylights: "/roofing/skylights",
  "synthetic-brava": "/roofing/brava-synthetic",
  "home-repairs": "/roofing/roof-repair",
  "roofing-construction": "/roofing",
  construction: "/construction",
  additions: "/construction/additions",
  "outdoor-living": "/construction/outdoor-living",
  renovations: "/construction/renovations",
  siding: "/construction/siding",
  handyman: "/construction/handyman",
};

/**
 * Where an internal link should point. A merged city x service page links to
 * its division page (handoff step 4: "point them to the division page"); a
 * merged town or county links to the page it was merged into. Anything else
 * is returned unchanged.
 */
export const internalHref = (href: string): string => {
  const target = mergedTarget(href);
  if (!target) return href;
  const m = /^\/service-areas\/([^/]+)\/([^/]+)\/?$/.exec(href);
  if (m && m[1] !== "county" && !MERGED_TOWN_SLUGS.has(m[1])) return DIVISION_PAGE_FOR_SERVICE[m[2]] ?? target;
  return target;
};

/**
 * Handoff step 5: merged small towns are no longer linked; the page they were
 * folded into names them in an "Areas we cover" line instead (plain text).
 */
export const AREAS_ALSO_COVERED: Readonly<Record<string, readonly string[]>> = {
  "/service-areas/waynesville-nc": ["Maggie Valley", "Clyde", "Canton", "Whittier"],
  "/service-areas/sylva-nc": ["Tuckasegee"],
  "/service-areas/county/haywood-county": ["Maggie Valley", "Clyde", "Canton"],
  "/service-areas/county/jackson-county": ["Tuckasegee", "Whittier"],
};

/** "A, B and C" */
export const proseList = (items: readonly string[]): string =>
  items.length <= 1 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/**
 * Round 2 (30 Nov 2026, evening): the 17 city x service pages kept in round 1.
 * They are indexable, listed in sitemap.xml and linked from their city page
 * (11 of them had no internal link and were noindex before round 2).
 */
export const KEPT_PAGE_LINKS: Readonly<Record<string, readonly { href: string; label: string }[]>> = {
  "hendersonville-nc": [
    { href: "/service-areas/hendersonville-nc/roof-repair", label: "Roof repair in Hendersonville" },
    { href: "/service-areas/hendersonville-nc/metal-roofing", label: "Metal roofing in Hendersonville" },
  ],
  "asheville-nc": [{ href: "/service-areas/asheville-nc/metal-roofing", label: "Metal roofing in Asheville" }],
  "murphy-nc": [
    { href: "/service-areas/murphy-nc/construction", label: "Home additions & construction in Murphy" },
    { href: "/service-areas/murphy-nc/roof-repair", label: "Roof repair in Murphy" },
  ],
  "brevard-nc": [{ href: "/service-areas/brevard-nc/roof-replacement", label: "Roof replacement in Brevard" }],
  "lake-toxaway-nc": [
    { href: "/service-areas/lake-toxaway-nc/roof-repair", label: "Roof repair at Lake Toxaway" },
    { href: "/service-areas/lake-toxaway-nc/construction", label: "Additions & outdoor living at Lake Toxaway" },
  ],
  "bryson-city-nc": [{ href: "/service-areas/bryson-city-nc/metal-roofing", label: "Metal roofing in Bryson City" }],
  "hayesville-nc": [{ href: "/service-areas/hayesville-nc/construction", label: "Lakefront decks & additions in Hayesville" }],
  "cherokee-nc": [{ href: "/service-areas/cherokee-nc/metal-roofing", label: "Metal roofing in Cherokee" }],
  "sylva-nc": [
    { href: "/service-areas/sylva-nc/construction", label: "Porches, additions & renovations in Sylva" },
    { href: "/service-areas/sylva-nc/metal-roofing", label: "Metal roofing in Sylva" },
  ],
  "franklin-nc": [{ href: "/service-areas/franklin-nc/construction", label: "Additions & construction in Franklin" }],
  "highlands-nc": [
    { href: "/service-areas/highlands-nc/construction", label: "Renovations, porches & additions in Highlands" },
    { href: "/service-areas/highlands-nc/outdoor-living", label: "Outdoor living in Highlands" },
  ],
  "waynesville-nc": [{ href: "/service-areas/waynesville-nc/roofing", label: "Roofing in Waynesville" }],
};

/** Every kept city x service page (the 17), as paths. */
export const KEPT_SERVICE_TOWN_PAGES: ReadonlySet<string> = new Set(
  Object.values(KEPT_PAGE_LINKS).flatMap((links) => links.map((l) => l.href)),
);
