import { BUSINESS, FRANKLIN, FRANKLIN_STREET, SYLVA, napLine } from "@/data/business";
import { REVIEWS } from "@/data/reviews";
import type { TownData } from "@/data/towns";
import type { TownServiceCardLabel } from "@/components/town/TownLandingSections";

/**
 * Hand-written copy for the four main city pages (John's SEO recovery handoff,
 * 30 Nov 2026, section 4). It replaces the template's top intro, the
 * "What roofs face in {town}" block, the proof block and the FAQ; the shared
 * components (hero CTAs, form, review badge, showroom card, drive-time tool,
 * neighbor cards) stay.
 *
 * Rules kept here:
 * - Nothing that was in [brackets] in the handoff is published: those items
 *   wait for Robert's real facts and are simply left out.
 * - Each page states one elevation, read from towns.ts (handoff bug 5).
 * - Every proof item is a documented project (src/data/projects.ts) or a real
 *   Google review; a job from another town is labelled "Nearby — {town}".
 * Titles, meta descriptions and H1s live on the town records in towns.ts.
 */
export interface CityProofItem {
  /** "Nearby — Highlands, NC" for a job from another town; omitted when local. */
  nearby?: string;
  title: string;
  text: string;
  href?: string;
}

export interface CityPageCopy {
  intro: string;
  sectionHeading: string;
  sectionParagraphs: string[];
  proofHeading: string;
  proof: CityProofItem[];
  review?: { quote: string; author: string; source: string };
  faqs: { question: string; answer: string; link?: { href: string; label: string } }[];
  /** One true, town-specific line per service card (handoff bug 6). */
  serviceLines?: Partial<Record<TownServiceCardLabel, string>>;
}

/** The handoff keeps Beth Schumacher's Franklin review (two jobs in five years). Verbatim, never edited. */
const franklinReview = (): CityPageCopy["review"] => {
  const r = REVIEWS.find((x) => x.name === "Beth Schumacher" && x.town === "Franklin");
  return r ? { quote: r.text, author: `${r.name}, ${r.town}`, source: "Google review" } : undefined;
};

const highlandsStandingSeam: CityProofItem = {
  title: "Standing seam metal, Dark Bronze",
  text: "A 3,200 sq ft multi-gable estate roof at a 12/12 pitch, with custom-fabricated panels, finished in 8 days.",
  href: "/projects/standing-seam-metal-dark-bronze-highlands",
};

export const CITY_PAGE_COPY: Record<string, (town: TownData) => CityPageCopy> = {
  "franklin-nc": (town) => ({
    intro: `We're not a crew that drives in from Asheville. Highlander started in Franklin in ${BUSINESS.foundingYear}, and our showroom is still at ${FRANKLIN_STREET}. You can walk in, hold the shingle samples and talk to the people who'll be on your roof. Most of our Franklin work is CertainTeed Landmark Pro dimensional shingles, standing seam metal on the newer builds, and leak repairs on homes in the valley.`,
    sectionHeading: "What Franklin roofs deal with",
    sectionParagraphs: [
      `Franklin sits low for these mountains, at ${town.elevation}, so our roofs see less snow than the plateau. The big threat here is wind. Storms funnel up the Little Tennessee River valley, and the damage shows up the same way every time: lifted shingle tabs on ridgelines, torn ridge caps, and flashing pulled loose around chimneys.`,
      "Older valley farmhouses in Iotla and Cartoogechaye often have a second or third layer of shingles, and sometimes plank decking that has to be checked before anything new goes on. Newer homes on the ridges around Holly Springs and Burningtown get more wind than their builders planned for. On those we use the high-wind nailing pattern and seal the starter course at the eaves and rakes.",
    ],
    proofHeading: "Recent work in Franklin",
    proof: [
      {
        title: "Living room addition, Franklin",
        text: "An engineered LVL gable, a stone fireplace and a wall of mountain-view windows, roofed to match the house.",
        href: "/projects/living-room-addition-franklin",
      },
    ],
    // Beth Schumacher's Google review, read verbatim from the review data.
    review: franklinReview(),
    faqs: [
      {
        question: "Where is your Franklin office?",
        answer: `${napLine(FRANKLIN)}, open ${FRANKLIN.hours[0].label}. You can come by without an appointment.`,
      },
      {
        question: "Which shingle do you install most in Franklin?",
        answer:
          "CertainTeed Landmark Pro, the best-value dimensional shingle for valley homes. For a higher-end look, CertainTeed Presidential or Grand Manor. We don't install 3-tab.",
      },
      {
        question: "Do I need a permit for a new roof in Franklin?",
        answer:
          "Usually, yes. Macon County Building Inspections handles it from its office in Franklin, and we pull the permit and book the inspections for you.",
      },
      {
        question: "Do you work outside town?",
        answer: "Yes, all of Macon County: Otto, Cartoogechaye, Iotla, Holly Springs, Burningtown, and up the mountain to Highlands.",
      },
    ],
  }),

  "highlands-nc": (town) => ({
    intro: `A Highlands roof gets weather most of the Southeast never sees: more than 80 inches of rain a year, ice on the eaves, and strong UV at ${town.elevation}. Most of the homes we work on up here are seasonal, so the owner is often in Florida or Atlanta while we're on the roof. We send photos at every stage, and nothing gets covered up before you've seen it.`,
    sectionHeading: "Roofing on the plateau",
    sectionParagraphs: [
      "On the plateau we install mostly three systems. Standing seam metal, with straight, parallel panels and the valley metal visible, for steep, complicated roofs. Brava synthetic shake or slate, which gives you the look of cedar or slate without the upkeep. Real cedar shake for owners who want the original. We don't recommend Spanish tile up here.",
      "Ice-and-water shield goes in every valley and along every eave. Gutters are 6\" K-style seamless, set so they don't overhang the house, with downspouts placed where the water can actually go on a sloped lot. Inside town limits, the Town of Highlands handles the permit. Club communities like Wildcat Cliffs, Highlands Country Club and Cullasaja Club usually add their own design review, and we prepare that submission for you.",
    ],
    proofHeading: "Recent work in Highlands",
    proof: [
      highlandsStandingSeam,
      {
        title: "Cedar shake estate home",
        text: "Hand-selected cedar with copper ridge accents, finished in 14 days.",
        href: "/projects/cedar-shake-estate-highlands",
      },
    ],
    faqs: [
      {
        question: "I'm not in Highlands most of the year. How does that work?",
        answer: "We do the inspection, send you a written scope and photos, and update you with photos while the work happens.",
      },
      {
        question: "Brava or standing seam?",
        answer: "Brava if you want the shake or slate look. Standing seam for very steep roofs, heavy snow, or a cleaner, modern line.",
      },
      {
        question: "Do you work in Wildcat Cliffs and the other clubs?",
        answer: "Yes. We handle the club's design review paperwork along with the town or county permit.",
      },
    ],
    serviceLines: {
      "Roof Replacement": "Tear-off and re-roof with ice-and-water shield in every valley and along every eave.",
      "Roof Repair": "Leak and flashing repairs, with photos for owners who are away for the season.",
      "Metal Roofing": "Standing seam with straight, parallel panels and visible valley metal for steep, complicated roofs.",
      "Storm Damage": "Wind, ice and rain damage documented with photos, whether you're in town or away.",
      "Additions & Renovations": "Additions and renovations, with the club or town design review submission prepared for you.",
      "Outdoor Living": "Decks and porches built for sloped plateau lots.",
    },
  }),

  "waynesville-nc": (town) => ({
    intro: `Waynesville has some of the oldest houses we work on, Queen Anne and Colonial homes near Main Street and in Frog Level, right next to newer builds going up on the hillsides. Those two kinds of homes need different roofs. Our Waynesville crews work out of the Sylva showroom at ${SYLVA.streetAddress}.`,
    sectionHeading: "What Waynesville roofs deal with",
    sectionParagraphs: [
      `At ${town.elevation}, Waynesville gets real winters. Snow sits on the roof, melts in the day and freezes at night. On older homes with poor attic ventilation, that's how ice dams start. So almost every Waynesville re-roof we do includes a ventilation fix: balanced intake at the soffits and exhaust at the ridge. It protects the new roof and the decking under it.`,
      "On historic homes we match the color and profile so the house still looks like itself. On the newer hillside builds, it's mostly dimensional shingles or standing seam. Work inside town limits goes through the Town of Waynesville, and historic-district homes can need extra review. Outside town it's Haywood County inspections.",
    ],
    proofHeading: "Recent work in Waynesville",
    proof: [
      {
        title: "CertainTeed Landmark in Weathered Wood",
        text: "A full replacement on a 4,100 sq ft multi-level mountain home, done in 4 days.",
        href: "/projects/certainteed-landmark-weathered-wood-waynesville",
      },
    ],
    faqs: [
      {
        question: "Can you re-roof a historic home without changing its look?",
        answer: "Yes. We match the color and profile, and we upgrade what you can't see: underlayment, flashing and ventilation.",
      },
      {
        question: "Why do so many Waynesville roofs get ice dams?",
        answer: "Poor attic ventilation. Heat escapes, melts the snow, and the water refreezes at the cold eave. We fix the airflow as part of the re-roof.",
      },
      {
        question: "Do you do small jobs in Waynesville?",
        answer: "Yes. Our handyman team takes on deck boards, gutter seams, rotted fascia and inspection punch lists.",
        link: { href: "/construction/handyman", label: "See handyman and small repairs" },
      },
    ],
  }),

  "cashiers-nc": () => ({
    intro:
      "In Cashiers, a roof rarely gets to dry out. With 80+ inches of rain, low fog and trees all around the house, moss and algae can grow on a roof that's only a few years old. Leaves pile up in valleys and gutters, and water finds every weak spot in the flashing. We build Cashiers roofs around that: what goes under the shingles, how the valleys are done, and where the water goes when it comes off the roof.",
    sectionHeading: "What Cashiers roofs deal with",
    sectionParagraphs: [
      "Most Cashiers homes sit on wooded lots in places like High Hampton, Cedar Creek, Chinquapin and around Lake Glenville. That means falling branches, roofs that stay shaded and damp, and gutters that fill with debris. We use algae-resistant shingles or Brava synthetic shake or slate, open metal valleys that shed leaves, and 6\" seamless gutters with downspouts that carry water away from the foundation.",
      "The other half of Cashiers work is decks and porches. Wood rots fast in this much moisture, so we usually recommend composite decking when we rebuild. Permits go through Jackson County in Sylva. Communities around Cashiers, Sapphire and Lake Glenville often add their own design review.",
    ],
    proofHeading: "Recent work near Cashiers",
    proof: [
      {
        nearby: "Nearby — Lake Glenville, NC",
        title: "Brava synthetic shake re-roof",
        text: "More than 80 squares of aging wood shake replaced with Brava synthetic cedar shake, with ten new VELUX skylights.",
        href: "/projects/brava-synthetic-shake-glenville",
      },
      { nearby: "Nearby — Highlands, NC", ...highlandsStandingSeam },
    ],
    faqs: [
      {
        question: "Why does my Cashiers roof grow moss so fast?",
        answer:
          "Shade, fog and rain keep it damp. Algae-resistant shingles, cutting back overhanging branches, and keeping the valleys clear make the biggest difference.",
      },
      {
        question: "Synthetic or real cedar in Cashiers?",
        answer: "We usually recommend Brava synthetic shake or slate here. You get the look without the rot risk that comes with this much moisture.",
      },
      {
        question: "Do you work at Lake Glenville and in Sapphire?",
        answer: "Yes, along with the rest of Jackson County.",
      },
    ],
  }),
};

export const getCityPageCopy = (town: TownData): CityPageCopy | undefined => CITY_PAGE_COPY[town.slug]?.(town);
