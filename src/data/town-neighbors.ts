import { towns, type TownData } from "@/data/towns";

// Kept apart from src/lib/local-link-graph.ts on purpose: that file reads the
// full blog library, and components that only need "which towns are nearby"
// (LocalProjectProof on service and intake pages) must not download it.
// vite.config.ts places this file in the small towns chunk.

/**
 * Shared geographic adjacency for Western NC towns. Single source of truth so
 * the nearby-town module and every cross-linking block agree.
 */
// Round 5 (2 Dec 2026): Lake Glenville, Highlands, Cashiers and Sapphire list each other as nearby areas.
export const TOWN_ADJACENCY: Record<string, string[]> = {
  "highlands-nc": ["cashiers-nc", "sapphire-nc", "lake-glenville-nc", "franklin-nc"],
  "cashiers-nc": ["highlands-nc", "sapphire-nc", "lake-glenville-nc", "sylva-nc"],
  "franklin-nc": ["highlands-nc", "otto-nc", "sylva-nc", "cashiers-nc"],
  "sylva-nc": ["dillsboro-nc", "cullowhee-nc", "whittier-nc", "waynesville-nc"],
  "dillsboro-nc": ["sylva-nc", "whittier-nc", "cullowhee-nc", "bryson-city-nc"],
  "cullowhee-nc": ["sylva-nc", "tuckasegee-nc", "dillsboro-nc", "cashiers-nc"],
  "bryson-city-nc": ["cherokee-nc", "whittier-nc", "dillsboro-nc", "sylva-nc"],
  "cherokee-nc": ["bryson-city-nc", "whittier-nc", "maggie-valley-nc", "sylva-nc"],
  "waynesville-nc": ["maggie-valley-nc", "clyde-nc", "canton-nc", "sylva-nc"],
  "asheville-nc": ["hendersonville-nc", "waynesville-nc", "brevard-nc", "sylva-nc"],
  "hendersonville-nc": ["asheville-nc", "brevard-nc", "waynesville-nc", "sapphire-nc"],
  "brevard-nc": ["hendersonville-nc", "lake-toxaway-nc", "sapphire-nc", "asheville-nc"],
  "lake-toxaway-nc": ["sapphire-nc", "cashiers-nc", "brevard-nc", "lake-glenville-nc"],
  "sapphire-nc": ["cashiers-nc", "highlands-nc", "lake-glenville-nc", "lake-toxaway-nc"],
  "lake-glenville-nc": ["cashiers-nc", "highlands-nc", "sapphire-nc", "sylva-nc"],
  "scaly-mountain-nc": ["highlands-nc", "franklin-nc", "otto-nc", "cashiers-nc"],
  "otto-nc": ["franklin-nc", "highlands-nc", "scaly-mountain-nc", "hayesville-nc"],
  "hayesville-nc": ["murphy-nc", "franklin-nc", "otto-nc", "cherokee-nc"],
  "murphy-nc": ["hayesville-nc", "cherokee-nc", "franklin-nc", "bryson-city-nc"],
  "maggie-valley-nc": ["waynesville-nc", "clyde-nc", "cherokee-nc", "canton-nc"],
  "clyde-nc": ["canton-nc", "waynesville-nc", "maggie-valley-nc", "sylva-nc"],
  "canton-nc": ["clyde-nc", "waynesville-nc", "maggie-valley-nc", "sylva-nc"],
  "whittier-nc": ["sylva-nc", "dillsboro-nc", "bryson-city-nc", "cherokee-nc"],
  "tuckasegee-nc": ["cullowhee-nc", "lake-glenville-nc", "sylva-nc", "cashiers-nc"],
};

export const getNeighborTowns = (townSlug: string, limit = 4): TownData[] => {
  const current = towns.find((t) => t.slug === townSlug);
  if (!current) return [];
  const curated = (TOWN_ADJACENCY[townSlug] ?? [])
    .map((s) => towns.find((t) => t.slug === s))
    .filter((t): t is TownData => !!t);
  const seen = new Set([townSlug, ...curated.map((t) => t.slug)]);
  const sameCounty = towns.filter(
    (t) => t.county === current.county && !seen.has(t.slug),
  );
  sameCounty.forEach((t) => seen.add(t.slug));
  const rest = towns.filter((t) => !seen.has(t.slug));
  return [...curated, ...sameCounty, ...rest].slice(0, limit);
};
