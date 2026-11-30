/**
 * Town × service pages that are indexable (in the sitemap), by service.
 *
 * Kept as a small static list so cost and hub pages can link to them without
 * loading the 100 KB service-town content table. A test checks it against
 * `indexableServiceTownPairs()` in src/data/service-town-content.ts, so it
 * cannot drift: when a page is opened or closed there, the test names the
 * change to make here.
 */
// SEO handoff, 30 Nov 2026: the other city x service pages were merged into
// their city page (src/data/seo-consolidation.ts); these are the ones kept.
export const INDEXABLE_TOWN_SERVICES: Record<string, string[]> = {
  "metal-roofing": ["asheville-nc", "bryson-city-nc", "cherokee-nc", "hendersonville-nc", "sylva-nc"],
  roofing: ["waynesville-nc"],
  "roof-repair": ["hendersonville-nc", "lake-toxaway-nc", "murphy-nc"],
  "roof-replacement": ["brevard-nc"],
  construction: ["franklin-nc", "hayesville-nc", "highlands-nc", "lake-toxaway-nc", "murphy-nc", "sylva-nc"],
  "outdoor-living": ["highlands-nc"],
};
