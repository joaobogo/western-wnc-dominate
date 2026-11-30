import { towns, type TownData } from "./towns";
import { possessive } from "@/lib/possessive";

export interface TownFAQItem {
  question: string;
  answer: string;
}

/**
 * Localized FAQ generator.
 *
 * Produces service-mapped, town-specific Q&A that supplements the hand-written
 * FAQs in `town-proof.ts`. Every answer is derived from real town metadata
 * (elevation, climate exposure, housing profile, service demand mix) and the
 * county's permitting notes — no invented stats, warranties, or 24/7 claims.
 */

const listToProse = (items: string[]): string => {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
};

/**
 * Who issues the permit, per town (SEO handoff 30 Nov 2026, bug 2): the county
 * note used to be pasted whole, so Franklin's answer talked about the Town of
 * Highlands and plateau club review. Offices come from the county notes in
 * src/data/counties.ts; a town office is named only where that note names one.
 */
const COUNTY_PERMIT_OFFICE: Record<string, string> = {
  "Macon County": "Macon County Building Inspections handles it from its office in Franklin",
  "Jackson County": "Jackson County Permitting & Code Enforcement handles it from its office in Sylva",
  "Haywood County": "Haywood County inspections handles it from its office in Waynesville",
  "Swain County": "the Swain County inspections office in Bryson City handles it",
  "Transylvania County": "Transylvania County Building Permitting and Enforcement in Brevard handles it",
  "Cherokee County": "the Cherokee County building inspections office in Murphy handles it",
  "Clay County": "the Clay County building inspections office in Hayesville handles it",
  "Buncombe County": "Buncombe County Permits and Inspections handles it",
  "Henderson County": "Henderson County Building Services in Hendersonville handles it",
};
const TOWN_LIMITS_PERMIT: Record<string, string> = {
  "highlands-nc": "Inside town limits the Town of Highlands handles the permit; outside them, Macon County Building Inspections in Franklin does.",
  "waynesville-nc": "Inside town limits the Town of Waynesville handles it, and historic-district homes can need extra review; outside town it's Haywood County inspections.",
  "asheville-nc": "Inside city limits the City of Asheville handles it; outside them, Buncombe County Permits and Inspections does.",
  "hendersonville-nc": "Inside town limits the City of Hendersonville handles it; outside them, Henderson County Building Services does.",
  "murphy-nc": "Inside Murphy town limits the town handles it; outside them, the Cherokee County building inspections office in Murphy does.",
};
const townPermitAnswer = (town: TownData): string | undefined => {
  const where = TOWN_LIMITS_PERMIT[town.slug] ?? (COUNTY_PERMIT_OFFICE[town.county] ? `${COUNTY_PERMIT_OFFICE[town.county]}.` : undefined);
  if (!where) return undefined;
  return `Usually, yes. ${where.charAt(0).toUpperCase()}${where.slice(1)} We pull the permit and book the inspections for you.`;
};

const elevationNumber = (elevation: string): number =>
  parseInt(elevation.replace(/[^0-9]/g, ""), 10) || 0;

export const buildTownFAQs = (town: TownData): TownFAQItem[] => {
  const mix = town.serviceDemandMix ?? [];
  const elev = elevationNumber(town.elevation);
  const permitting = townPermitAnswer(town);
  const faqs: TownFAQItem[] = [];

  // 1. Service mapping — what we're actually asked for here
  faqs.push({
    question: `What roofing and construction work does Highlander do most in ${town.name}?`,
    answer: `In ${town.name}, the work we're asked for most is ${listToProse(mix).toLowerCase().replace(/\bbrava\b/g, "Brava") || "roofing and exterior construction"}. ${town.housingProfile} That mix shapes how we scope and sequence every ${town.name} project${town.slug === "cashiers-nc" ? ", and those in the surrounding area" : ""}, from first inspection to final walkthrough${town.slug === "highlands-nc" ? ", whether you hire us for a small repair or a full estate re-roof" : ""}.`,
  });

  // 2. Material specification tied to real exposure
  faqs.push({
    question: `Which roofing system holds up best at ${town.elevation} in ${town.name}?`,
    // Bug 1 (SEO handoff 30 Nov 2026): this slot used to take a service name
    // ("historic roof restoration"); it now always names a real roof system.
    answer: `At ${town.elevation}, ${possessive(town.name)} ${town.slug === "cashiers-nc" ? "rain, UV and wind" : "wind, rain and UV"} exposure pushes us toward ${elev >= 3000 ? "standing seam metal or Brava synthetic shake or slate" : "CertainTeed Landmark Pro dimensional shingles, or standing seam metal"}${elev >= 3000 ? ", with wind-rated fastening schedules and reinforced edge metal" : ", with attention to drainage capacity and flashing at every transition"}. We specify against your specific address and exposure rather than ${town.slug === "franklin-nc" ? "defaulting to a single line of roofing products" : "a single default product"}.`,
  });

  // 3. Permitting / process (county-accurate)
  if (permitting) {
    faqs.push({
      question: `Do I need a permit for roofing or construction work in ${town.name}?`,
      answer: permitting,
    });
  }

  // 4. Repair vs. replacement decision — high-intent
  faqs.push({
    question: `Should I repair or replace my roof in ${town.name}?`,
    answer: `If the damage is localized and the deck is sound, a targeted repair is usually the right call. Once you're seeing widespread granule loss, repeat leaks in multiple areas, or failed flashing across the roof, replacement costs less over the life of the home at ${possessive(town.name)} elevation. ${town.slug === "highlands-nc" ? "Our expert roofers tell" : "We tell"} you which one you're looking at during the inspection.`,
  });

  // 5. Construction division mapping
  faqs.push({
    question: `Does Highlander handle additions and remodels in ${town.name}, not just roofing?`,
    answer: `Yes. We're a licensed North Carolina general contractor, so ${town.name} homeowners run roofing and construction through one project team. ${town.constructionContext}`,
  });

  // 6. Local scheduling and coverage
  faqs.push({
    question: `Do you actually serve ${town.name}, or just pass through it?`,
    answer: `${town.name} is a scheduled part of our ${town.county} coverage${town.notableNeighborhoods?.length ? `, including ${listToProse(town.notableNeighborhoods.slice(0, 3))}` : ""}. ${town.marketAuthorityAngle}`,
  });

  return faqs;
};

/** Slug-keyed map of generated FAQs for every town. */
export const generatedTownFAQs: Record<string, TownFAQItem[]> = Object.fromEntries(
  towns.map((t) => [t.slug, buildTownFAQs(t)]),
);

/**
 * Merges hand-written proof FAQs with generated localized ones,
 * de-duplicating by question text. Hand-written entries win.
 */
/** Loose fingerprint used to suppress near-duplicate questions. */
const fingerprint = (q: string) =>
  q
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(
      (w) =>
        w.length > 3 &&
        !["what", "which", "does", "your", "with", "that", "this", "from", "have", "highlander"].includes(w),
    )
    .sort()
    .join(" ");

const overlaps = (a: string, b: string) => {
  const A = new Set(fingerprint(a).split(" ").filter(Boolean));
  const B = new Set(fingerprint(b).split(" ").filter(Boolean));
  if (!A.size || !B.size) return false;
  let hit = 0;
  A.forEach((w) => {
    if (B.has(w)) hit++;
  });
  return hit / Math.min(A.size, B.size) >= 0.6;
};

export const getTownFAQs = (
  slug: string,
  authored?: TownFAQItem[],
): TownFAQItem[] => {
  const generated = generatedTownFAQs[slug] ?? [];
  const existing = authored ?? [];
  const extra = generated.filter((g) => !existing.some((a) => overlaps(a.question, g.question)));
  return [...(authored ?? []), ...extra];
};
