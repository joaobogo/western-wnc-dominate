/**
 * Site Fix Spec 17 Dec 2026 (HL-11): "Also near you" on each town page, the
 * nearest live town pages by road (three, or four where an outer town
 * needs the link). Hand-kept from the map; only towns with an
 * indexable page of their own (no 301s, no noindex pages such as Asheville).
 *
 * This brings back a short version of the nearby-town links the 14 Dec SEO
 * fix list removed: the 17 Dec spec asks for it to lift the outer towns,
 * which had 3–6 in-body links each.
 */
export const NEARBY_TOWNS: Record<string, string[]> = {
  "franklin-nc": ["otto-nc", "highlands-nc", "sylva-nc", "hayesville-nc"],
  "highlands-nc": ["scaly-mountain-nc", "cashiers-nc", "franklin-nc"],
  "cashiers-nc": ["sapphire-nc", "lake-glenville-nc", "highlands-nc", "brevard-nc"],
  "sylva-nc": ["cullowhee-nc", "bryson-city-nc", "waynesville-nc", "cherokee-nc"],
  "bryson-city-nc": ["cherokee-nc", "sylva-nc", "cullowhee-nc"],
  "cherokee-nc": ["bryson-city-nc", "sylva-nc", "waynesville-nc"],
  "waynesville-nc": ["sylva-nc", "cherokee-nc", "cullowhee-nc"],
  "cullowhee-nc": ["sylva-nc", "lake-glenville-nc", "cashiers-nc"],
  "lake-glenville-nc": ["cashiers-nc", "cullowhee-nc", "sapphire-nc"],
  "sapphire-nc": ["cashiers-nc", "lake-toxaway-nc", "lake-glenville-nc", "brevard-nc"],
  "lake-toxaway-nc": ["sapphire-nc", "brevard-nc", "cashiers-nc"],
  "brevard-nc": ["lake-toxaway-nc", "sapphire-nc", "cashiers-nc"],
  "scaly-mountain-nc": ["highlands-nc", "otto-nc", "franklin-nc"],
  "otto-nc": ["franklin-nc", "scaly-mountain-nc", "highlands-nc"],
  "murphy-nc": ["hayesville-nc", "franklin-nc", "bryson-city-nc"],
  "hayesville-nc": ["murphy-nc", "franklin-nc", "otto-nc"],
};
