import { BUSINESS, FRANKLIN, FRANKLIN_STREET, PHONE_DISPLAY, SYLVA, napLine } from "@/data/business";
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
  /** Round 5: a documented project shown right under the hero, with one line on the job. */
  featuredProject?: { slug: string; line: string };
  /** One true, town-specific line per service card (handoff bug 6). */
  serviceLines?: Partial<Record<TownServiceCardLabel, string>>;
  /**
   * Site Fix Spec 17 Dec 2026 (HL-03): one H2 section per money service, each
   * linking its service page. Facts only from the site; no prices, no SLAs.
   */
  hubSections?: { id: string; heading: string; paragraphs: string[]; links: { href: string; label: string }[] }[];
  /** H2 "Visit our <town> showroom" with the lazy, consent-aware map. */
  showroomSection?: { heading: string; paragraphs: string[]; link: { href: string; label: string } };
  /** H2 listing the communities we serve around the town, one true line each. */
  neighborhoods?: { heading: string; intro: string; items: { name: string; text: string }[] };
  /** Extra Google reviews shown with `review`, read verbatim from the review data. */
  moreReviews?: NonNullable<CityPageCopy["review"]>[];
}

/** The handoff keeps Beth Schumacher's Franklin review (two jobs in five years). Verbatim, never edited. */
const franklinReview = (): CityPageCopy["review"] => {
  const r = REVIEWS.find((x) => x.name === "Beth Schumacher" && x.town === "Franklin");
  return r ? { quote: r.text, author: `${r.name}, ${r.town}`, source: "Google review" } : undefined;
};

/** A named Google review from the review data, verbatim. */
const reviewBy = (name: string, town: string): CityPageCopy["review"] => {
  const r = REVIEWS.find((x) => x.name === name && x.town === town);
  return r ? { quote: r.text, author: `${r.name}, ${r.town}`, source: "Google review" } : undefined;
};

/**
 * A review from the Franklin Google listing, verbatim. Every review in the
 * public data was read from that listing, but only some name the town where
 * the work was done, so the label says where it was published, not where the
 * customer lives.
 */
const franklinListingReview = (name: string): CityPageCopy["review"] => {
  const r = REVIEWS.find((x) => x.name === name);
  return r ? { quote: r.text, author: r.name, source: "Google review of our Franklin showroom" } : undefined;
};

const franklinAdditionNearby: CityProofItem = {
  nearby: "Nearby — Franklin, NC",
  title: "Living room addition",
  text: "An engineered LVL gable, a stone fireplace and a wall of mountain-view windows, roofed to match the house.",
  href: "/projects/living-room-addition-franklin",
};

const highlandsStandingSeam: CityProofItem = {
  title: "Standing seam metal, Dark Bronze",
  text: "A 3,200 sq ft multi-gable estate roof at a 12/12 pitch, with custom-fabricated panels, finished in 8 days.",
  href: "/projects/standing-seam-metal-dark-bronze-highlands",
};

export const CITY_PAGE_COPY: Record<string, (town: TownData) => CityPageCopy> = {
  "franklin-nc": (town) => ({
    intro: `We're not a crew that drives in from Asheville. Highlander started in Franklin in ${BUSINESS.foundingYear}, and our showroom is still at ${FRANKLIN_STREET}. You can walk in, hold the shingle samples and talk to the people who'll be on your roof. We roof across Macon County, from Otto and Cartoogechaye to Iotla and Burningtown. Most of our Franklin work is CertainTeed Landmark Pro dimensional shingles, standing seam metal on the newer builds, and leak repairs on homes in the valley.`,
    sectionHeading: "What roofs in the valley deal with",
    sectionParagraphs: [
      `Franklin sits low for these mountains, at ${town.elevation}, so our roofs see less snow than the plateau. The big threat here is wind. Storms funnel up the Little Tennessee River valley, and the damage shows up the same way every time: lifted shingle tabs on ridgelines, torn ridge caps, and flashing pulled loose around chimneys.`,
      "Older valley farmhouses in Iotla and Cartoogechaye often have a second or third layer of shingles, and sometimes plank decking that has to be checked before anything new goes on. Newer homes on the ridges around Holly Springs and Burningtown get more wind than their builders planned for. On those we use the high-wind nailing pattern and seal the starter course at the eaves and rakes.",
    ],
    proofHeading: "Franklin projects",
    proof: [
      {
        title: "Living room addition, Franklin",
        text: "An engineered LVL gable, a stone fireplace and a wall of mountain-view windows, roofed to match the house.",
        href: "/projects/living-room-addition-franklin",
      },
      { ...highlandsStandingSeam, nearby: "Nearby — Highlands, NC" },
    ],
    // Beth Schumacher's Google review, read verbatim from the review data.
    review: franklinReview(),
    // Two more verbatim reviews from the Franklin listing: wind damage and a new roof.
    moreReviews: [franklinListingReview("Joseph Capita"), franklinListingReview("Judy Reynolds")].filter(
      (r): r is NonNullable<CityPageCopy["review"]> => !!r,
    ),
    hubSections: [
      {
        id: "roof-repair-franklin",
        heading: "Roof repair in Franklin",
        paragraphs: [
          "Most Franklin repair calls trace back to wind. Storms run up the Little Tennessee River valley and lift ridge caps and shingle tabs on the exposed side of the roof. The other repairs we see most are pipe boots that have cracked on 15-year-old shingle roofs, chimney and sidewall flashing that was never properly stepped on older homes, and punctures from fallen limbs.",
          "We come out, find where the water is actually getting in, photograph it and give you the repair in writing. If the damage is local and the decking is sound, we repair it. If shingles have lost their seal across a whole slope, a patch won't hold, and we'll tell you that before you spend money on one. If water is coming in now, call during business hours and say so: a tarp or temporary patch can protect the inside until the permanent repair is scheduled.",
        ],
        links: [{ href: "/roofing/roof-repair", label: "How roof repair works with Highlander" }],
      },
      {
        id: "roof-replacement-franklin",
        heading: "Roof replacement in Franklin",
        paragraphs: [
          "Most Franklin roofs we replace are 20 to 30 year asphalt shingle roofs on ranch, split-level and farmhouse homes in the Cartoogechaye, Cowee and Iotla valleys. Poor attic ventilation and worn-out underlayment are the usual reasons a roof here needs replacing rather than another patch. Older valley farmhouses often carry a second or third layer of shingles, and sometimes plank decking, so the decking gets checked before anything new goes on.",
          "For most homes we install CertainTeed Landmark Pro dimensional shingles. We don't install 3-tab. On ridge lots around Holly Springs and Burningtown we use the high-wind nailing pattern and seal the starter course at the eaves and rakes. Most single-family replacements take one to three working days once materials are on site. We pull the Macon County permit, book the inspections and put the scope, materials and price in writing before work starts.",
        ],
        links: [
          { href: "/roofing/roof-replacement", label: "Roof replacement" },
          { href: "/roofing/residential", label: "CertainTeed Landmark Pro shingle roofs" },
        ],
      },
      {
        id: "standing-seam-franklin",
        heading: "Standing seam metal roofs in Franklin",
        paragraphs: [
          "Standing seam metal is what we put on many of the newer builds around Franklin, and on farmhouses, cabins and additions where the roof is part of the look. On a correctly designed system it lasts 40 years or more here; when a metal roof fails, it is usually the install detail, not the panel. We install it as a complete system, with decking, underlayment, panels, trims and fasteners that belong together, seams straight and parallel, and the valley metal visible.",
          "Franklin's mix of pasture-edge homes and wooded lots means two things get planned up front: where snow will slide off over walkways and doors, and how water leaves the eaves where the panels meet the gutters. Over solid decking and underlayment, metal is not noticeably louder than shingles from inside the house, and the color and trim can read anywhere from modern farmhouse to a traditional mountain home.",
        ],
        links: [
          { href: "/roofing/metal", label: "Standing seam metal roofing" },
          { href: "/roofing/metal/cost", label: "Metal roof cost guide" },
        ],
      },
      {
        id: "gutters-franklin",
        heading: "6-inch seamless gutters in Franklin",
        paragraphs: [
          "Gutters in Franklin have to handle heavy rain and the wind coming up the valley. The problems we see most across Macon County are runs too small for the roof above them, seams leaking on old sectional gutters, and downspouts that empty right next to the foundation. We install seamless 6-inch K-style aluminum gutters, rolled on site to the length of each run, with oversized 3x4 downspouts routed away from the house.",
          "Wooded lots in Cartoogechaye, Iotla and Burningtown usually need guards to stay clear, and we fit micro-mesh or reverse-curve guards to the tree cover. Where a gutter is only failing at a seam or a sagging section, we repair it rather than replace the whole system. If you're replacing the roof, plan the gutters with it so the drip edge and gutter attachment are done as one detail. Every gutter job is measured on site and quoted in writing.",
        ],
        links: [{ href: "/roofing/gutters", label: "6-inch seamless gutters" }],
      },
    ],
    showroomSection: {
      heading: "Visit our Franklin showroom",
      paragraphs: [
        `Our showroom is at ${napLine(FRANKLIN)}, open ${FRANKLIN.hours[0].label}. You can walk in without an appointment, hold the shingle samples and talk to the people who will be on your roof. Highlander started here in ${BUSINESS.foundingYear} and the office is still in town, so an estimate visit anywhere in Macon County is a short drive.`,
        "Bring photos of the roof or the leak and we can talk through the options at the counter. The written estimate follows an on-site look at the roof itself, because the decking, flashing and ventilation decide the scope more than the shingles you can see from the yard.",
      ],
      link: { href: "/locations/franklin-nc", label: "Showroom hours and directions" },
    },
    neighborhoods: {
      heading: "Franklin neighborhoods we serve",
      intro: "We roof across Macon County from the Franklin office. These are the communities around town we work in most, and what their roofs usually need.",
      items: [
        { name: "Otto", text: "South of town toward the Georgia line, along the Little Tennessee. Re-roofs and leak repairs on valley homes." },
        { name: "Cartoogechaye", text: "Older valley farmhouses, often with two or three layers of shingles, and wooded lots that need gutter guards." },
        { name: "Cowee", text: "Ranch, split-level and farmhouse homes where 20 to 30 year shingle roofs are coming due." },
        { name: "Iotla", text: "Valley farmhouses where the decking gets checked before a new roof goes on, and gutters that fill from the trees." },
        { name: "Holly Springs", text: "Newer homes on the ridges that take more wind than their builders planned for; we use the high-wind nailing pattern." },
        { name: "Burningtown", text: "Ridge and wooded lots: wind at the ridgeline and gutters that need guards to stay clear." },
      ],
    },
    faqs: [
      {
        question: "Where is your office?",
        answer: `${napLine(FRANKLIN)}, open ${FRANKLIN.hours[0].label}. You can come by without an appointment.`,
      },
      {
        question: "Which shingle do you install most in Franklin?",
        answer:
          "CertainTeed Landmark Pro, the dimensional shingle we install on valley homes. We don't install 3-tab.",
      },
      {
        question: "Do you need a permit for a new roof in Macon County?",
        answer:
          "Usually, yes. Macon County Building Inspections handles it from its office in Franklin, and we pull the permit and book the inspections for you.",
      },
      {
        question: "How fast can you repair a leak in Franklin?",
        answer: `Call ${PHONE_DISPLAY} during business hours, ${FRANKLIN.hours[0].label}, and tell us if water is coming in now. Urgent leaks are triaged during staffed hours and get the earliest available visit, and a tarp or temporary patch can protect the inside until the permanent repair is scheduled.`,
        link: { href: "/roofing/roof-repair", label: "Roof repair" },
      },
      {
        question: "Do you work outside town?",
        answer: "Yes, all of Macon County: Otto, Cartoogechaye, Cowee, Iotla, Holly Springs, Burningtown, and up the mountain to Highlands.",
      },
      {
        question: "How much does a roof replacement cost in Franklin, NC?",
        answer: "Most Franklin homes are dimensional shingle re-roofs. See current ranges on our Western NC roof cost guide. Valley homes cost less to roof than plateau homes because access and snow load are easier.",
        link: { href: "/roofing-cost-western-nc", label: "Western NC roof cost guide" },
      },
      {
        question: "How long will a new roof last in Franklin?",
        answer: "At about 2,100 ft, a dimensional shingle roof usually lasts 18–25 years here, and standing seam metal 40+. Wind off the Little Tennessee valley is what shortens it most.",
        link: { href: "/blog/roof-lifespan-mountain-home-wnc", label: "Roof lifespan guide" },
      },
      {
        question: "Should I repair or replace after a storm in Franklin?",
        answer: "If the damage is local and the decking is sound, repair. If shingles have lost their seal across a whole slope, replace. We document either way for your insurer.",
        link: { href: "/roofing/storm-damage", label: "Storm damage" },
      },
    ],
  }),

  "highlands-nc": (town) => ({
    intro: `A Highlands roof gets weather most of the Southeast never sees: more than 80 inches of rain a year, ice on the eaves, and strong UV at ${town.elevation}. Most of the homes we work on up here are seasonal, so the owner is often in Florida or Atlanta while we're on the roof. We send photos at every stage, and nothing gets covered up before you've seen it.`,
    sectionHeading: "Roofing on the plateau",
    sectionParagraphs: [
      "On the plateau we install mostly three systems. Standing seam metal, with straight, parallel panels and the valley metal visible, for steep, complicated roofs. Brava synthetic shake or slate, which gives you the look of cedar or slate without the upkeep. We don't recommend Spanish tile up here.",
      "Ice-and-water shield goes in every valley and along every eave. Gutters are 6\" K-style seamless, set so they don't overhang the house, with downspouts placed where the water can actually go on a sloped lot. Inside town limits, the Town of Highlands handles the permit. Club communities like Wildcat Cliffs, Highlands Country Club and Cullasaja Club usually add their own design review, and we prepare that submission for you.",
    ],
    proofHeading: "Recent work in Highlands",
    proof: [
      highlandsStandingSeam,
      {
        title: "Cedar shake estate home",
        text: "A real cedar estate roof finished in 14 days. For new shake roofs we now install Brava synthetic shake.",
        href: "/projects/cedar-shake-estate-highlands",
      },
    ],
    faqs: [
      {
        question: "Can you replace my roof while I'm away for the season?",
        answer: "Yes. Most of our Highlands clients are seasonal. We send photos at each stage.",
      },
      {
        question: "Brava or standing seam?",
        answer: "Brava if you want the shake or slate look. Standing seam for very steep roofs, heavy snow, or a cleaner, modern line.",
      },
      {
        question: "Do you work in Wildcat Cliffs and the other clubs?",
        answer: "Yes. We handle the club's design review paperwork along with the town or county permit.",
      },
      {
        question: "What's the best roof for a house at 4,000 ft in Highlands?",
        answer: "Standing seam metal or Brava synthetic shake, with ice-and-water shield in every valley and along the eaves. Dimensional shingles age faster up here.",
        link: { href: "/blog/best-roofing-materials-highlands-nc", label: "Best materials guide" },
      },
      {
        question: "How much does a metal roof cost in Highlands?",
        answer: "Standing seam runs $1,300–$2,100 per square installed in Western NC. Steep pitches and complex estate roofs on the plateau usually land at the upper end.",
        link: { href: "/roofing/metal/cost", label: "Metal roofing cost" },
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
        question: "Why does my Waynesville roof get ice dams?",
        answer: "Poor attic ventilation. Heat melts the snow and it refreezes at the cold eave. We fix intake and ridge ventilation as part of the re-roof.",
      },
      {
        question: "Do you do small jobs in Waynesville?",
        answer: "Yes. Our handyman team takes on deck boards, gutter seams, rotted fascia and inspection punch lists.",
        link: { href: "/construction/handyman", label: "See handyman and small repairs" },
      },
      {
        question: "Can a historic home in Waynesville get a metal roof?",
        answer: "Often yes. Inside the historic district, the town reviews it. We help pick a profile and color that fit the house.",
        link: { href: "/roofing/metal", label: "Metal roofing" },
      },
      {
        question: "How long does a re-roof take in Waynesville?",
        answer: "Our documented Waynesville job, a 4,100 sq ft CertainTeed Landmark re-roof, took 4 days. Most homes take 2–5 days depending on size and weather.",
        link: { href: "/projects/certainteed-landmark-weathered-wood-waynesville", label: "See the Waynesville re-roof" },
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
        question: "Why is there moss on my Cashiers roof?",
        answer: "Shade, fog and 80+ inches of rain keep it damp. Algae-resistant shingles, trimming overhanging limbs and clear valleys fix most of it.",
      },
      {
        question: "Is Brava synthetic shake worth it in Cashiers?",
        answer: "On wooded, wet lots, usually yes. You get the shake look without the rot and moss risk of real cedar.",
        link: { href: "/roofing/brava-synthetic", label: "Brava synthetic roofing" },
      },
      {
        question: "Do you work at Lake Glenville and in Sapphire?",
        answer: "Yes, along with the rest of Jackson County.",
      },
      {
        question: "Should we rebuild our deck with composite in Cashiers?",
        answer: "In this much moisture, composite outlasts wood by years and doesn't need yearly sealing. We check the ledger and footings first.",
        link: { href: "/construction/decks", label: "Decks" },
      },
    ],
  }),

  // ── Round 2 (30 Nov 2026, evening) ─────────────────────────────────────
  "sylva-nc": (town) => ({
    intro: `Highlander's second showroom is in Sylva, at ${SYLVA.streetAddress}, so Sylva jobs are local for us. A lot of our work here is older homes near Historic Downtown, rental houses that need a fast, solid repair between tenants, and newer homes on the hillsides along Cope Creek, Fisher Creek and out toward Webster.`,
    sectionHeading: "What Sylva roofs deal with",
    sectionParagraphs: [
      `Sylva sits in the Tuckasegee River valley at ${town.elevation}. Valley fog and river humidity mean roofs stay damp longer, so the problems we see most are moss on north-facing slopes, rotted decking at the eaves, and flashing that has quietly let water in around chimneys and walls for years.`,
      "On older downtown homes we keep the outside looking like it always has and fix what you can't see: underlayment, flashing and ventilation. For rental owners, we scope the job in writing up front and schedule it so the house isn't sitting empty longer than it has to. Permits go through Jackson County Permitting & Code Enforcement, here in Sylva.",
      // 11 Dec 2026 (NeuronWriter pass, "roofers sylva nc"): materials, metal and commercial, from the Sylva town data and the roof replacement page.
      "For most Sylva homes, a dimensional asphalt shingle such as CertainTeed Landmark PRO is the practical choice, and algae-resistant shingle systems suit a valley where moss and damp are the main enemy. Metal roofing, including standing seam, is the longer-term option. We also handle commercial roof maintenance and replacement for Jackson County businesses.",
    ],
    proofHeading: "Recent work in Sylva",
    proof: [
      {
        title: "Deck rebuild, Sylva",
        text: "Full deck board replacement, new joists and a rebuilt railing.",
        href: "/projects/deck-railing-rebuild-sylva",
      },
    ],
    faqs: [
      {
        question: "Do you have a showroom in Sylva?",
        answer: `Yes: ${SYLVA.streetAddress}, ${SYLVA.hours[0].label}.`,
      },
      {
        question: "Can you fix a roof between tenants on a Sylva rental?",
        answer: "Yes. Written scope and price up front, scheduled around your tenants.",
      },
      {
        question: "Can you re-roof an older downtown home without changing its look?",
        answer: "Yes. We match the profile and color and upgrade the underlayment, flashing and ventilation underneath.",
      },
      {
        question: "Who handles permits in Sylva?",
        answer: "Jackson County Permitting & Code Enforcement, in Sylva. We pull the permit and book the inspections.",
      },
      {
        question: "What roof problems are most common in Sylva?",
        answer: "River-valley humidity: moss on north slopes, rotted decking at the eaves, and old chimney flashing.",
        link: { href: "/roofing/roof-repair", label: "Roof repair" },
      },
      {
        question: "Do you inspect Sylva roofs after a storm or hail?",
        answer: "Yes. Wind and hail can damage shingles without leaving holes, so we inspect the roof, photograph what we find and give you documentation to share with your insurer.",
        link: { href: "/roofing/storm-damage", label: "Storm damage" },
      },
      {
        question: "Do you install metal roofing in Sylva?",
        answer: "Yes. Metal roofing, including standing seam, is an option for Sylva homes, and we put the scope and price in writing before the work starts.",
        link: { href: "/roofing/metal", label: "Metal roofing" },
      },
      {
        question: "Do you work on commercial roofs in Sylva?",
        answer: "Yes. We do commercial roof maintenance and replacement for Jackson County businesses.",
        link: { href: "/roofing/commercial", label: "Commercial roofing" },
      },
    ],
  }),

  "murphy-nc": (town) => ({
    intro: `Murphy is the lowest and westernmost town we work in, at ${town.elevation}. The homes here are mostly practical: ranch houses, family homes near the town center, retirement places, and vacation rentals out by Hiwassee Lake, Bear Paw and Hanging Dog. Owners want a roof that lasts and doesn't need much attention.`,
    sectionHeading: "What Murphy roofs deal with",
    sectionParagraphs: [
      "Murphy gets more heat and summer storms than the high towns, and less snow. Long, humid summers wear out older shingles faster, and thunderstorms rolling down the Hiwassee valley lift loose tabs and test old flashing. On lake properties, tall trees mean branches on the roof and gutters full of leaves.",
      "For vacation rentals, the roof job has to fit between bookings, so we plan the schedule with you before we start. Inside town limits, the Town of Murphy is involved. Otherwise permits go through Cherokee County building inspections in Murphy.",
    ],
    proofHeading: "Recent work near Murphy",
    proof: [franklinAdditionNearby],
    faqs: [
      {
        question: "Can you work around my vacation rental bookings?",
        answer: "Yes. We set the start date around your calendar.",
      },
      {
        question: "Metal or shingles for a Murphy home?",
        answer: "Shingles cost less up front. Standing seam lasts longer and handles summer storms and falling limbs better.",
        link: { href: "/roofing/metal/cost", label: "Metal roofing cost" },
      },
      {
        question: "Do you serve Hiwassee Dam, Bear Paw and Hanging Dog?",
        answer: "Yes, along with the rest of Cherokee County.",
      },
      {
        question: "Who handles permits in Murphy?",
        answer: "Cherokee County inspections, in Murphy. Inside town limits the Town of Murphy is involved. We pull them.",
        link: { href: "/roofing/roof-repair", label: "Roof repair" },
      },
    ],
  }),

  "hayesville-nc": () => ({
    intro:
      "Most of what we do in Hayesville is on or near Lake Chatuge: vacation homes, retirement places and rural properties out toward Shooting Creek and Tusquittee. That's why decks and outdoor kitchens are as big a part of our Hayesville work as roofs. People here live outside as much as inside.",
    sectionHeading: "What Hayesville roofs and decks deal with",
    sectionParagraphs: [
      "Wind comes across the open water of the Chatuge basin with nothing to slow it down, so lakefront roofs need tight edge metal and a high-wind nailing pattern at the eaves and rakes. Lake humidity is hard on wood: deck boards cup, joists rot from the top down, and railings loosen.",
      "When we rebuild a lakefront deck, we usually recommend composite boards and hidden fasteners. We check the ledger and footings before anything new goes on. Permits go through Clay County building inspections in Hayesville.",
    ],
    proofHeading: "Recent work near Hayesville",
    proof: [franklinAdditionNearby],
    faqs: [
      {
        question: "Can you build an outdoor kitchen on our lakefront deck?",
        answer: "Yes. We size the deck for it and roof it if you want it covered.",
        link: { href: "/construction/outdoor-living", label: "Outdoor living" },
      },
      {
        question: "What's the best decking for Lake Chatuge?",
        answer: "Composite with hidden fasteners. Lake humidity rots wood joists and cups boards.",
        link: { href: "/construction/decks", label: "Decks" },
      },
      {
        question: "Do you work in Shooting Creek and Tusquittee?",
        answer: "Yes, and across Clay County.",
      },
      {
        question: "Who handles permits in Hayesville?",
        answer: "Clay County building inspections, in Hayesville. We pull the permit and book the inspections.",
      },
      {
        question: "Do lake houses need a different roof?",
        answer: "Wind across the open water needs tight edge metal and high-wind nailing at the eaves and rakes.",
      },
    ],
  }),

  "lake-toxaway-nc": (town) => ({
    intro:
      "Lake Toxaway homes are lake lodges: heavy timber, stone chimneys, and roofs that are standing seam or synthetic shake more often than not. Many owners work with their own designer, and we're used to building to their drawings. We coordinate the roof, porch or addition so it all ties in.",
    sectionHeading: "What Lake Toxaway roofs deal with",
    sectionParagraphs: [
      `At ${town.elevation}, around Lake Toxaway Estates, West Club Boulevard and Toxaway Falls, roofs take heavy rain, winter ice and a lot of tree debris. On older metal roofs, the most common problem we fix isn't the metal. It's the screws. Exposed fasteners back out and their rubber washers break down, and each one becomes a small leak.`,
      "Our fix is to replace the fasteners across the whole roof, re-seal the penetrations, and add leaf guards so the gutters keep working under the trees. When a roof is due for replacement, we usually recommend standing seam or Brava synthetic shake. Permits go through Transylvania County.",
    ],
    proofHeading: "Recent work at and near Lake Toxaway",
    proof: [
      {
        nearby: "Nearby — Lake Glenville, NC",
        title: "Brava synthetic shake re-roof",
        text: "More than 80 squares of aging wood shake replaced with Brava synthetic cedar shake, with ten new VELUX skylights.",
        href: "/projects/brava-synthetic-shake-glenville",
      },
    ],
    // Tom Scott's Google review: the metal-roof screw job at his Lake Toxaway cabin. Verbatim.
    review: reviewBy("Tom Scott", "Lake Toxaway"),
    faqs: [
      {
        question: "My metal roof leaks at the screws. Do I need a new roof?",
        answer: "Usually not. Replacing the fasteners and re-sealing the penetrations fixes most of those leaks. We did exactly that for Tom Scott's Lake Toxaway cabin.",
      },
      {
        question: "Can you build to our designer's plans?",
        answer: "Yes. We build to the design team's drawings and handle the roof tie-ins.",
      },
      {
        question: "Standing seam or Brava for a lake lodge?",
        answer: "Standing seam for the longest life and a clean line. Brava for the shake look without the upkeep.",
        link: { href: "/roofing/brava-synthetic", label: "Brava synthetic roofing" },
      },
      {
        question: "Who handles permits at Lake Toxaway?",
        answer: "Transylvania County. We pull the permit and book the inspections.",
      },
    ],
  }),
  // Round 5 (2 Dec 2026): "glenville roofing company" ranked #16 with no clicks.
  // Every fact below is already on the site: towns.ts, town-proof.ts, showrooms.ts
  // and the documented Brava project (projects.ts).
  "lake-glenville-nc": (town) => ({
    intro: `Highlander Building Services is a Glenville roofing company serving Lake Glenville, NC from our Sylva showroom, about 30 minutes away. Around the lake we install Brava synthetic shake and standing seam metal, repair leaks and size gutters for 70+ inches of rain a year. Our latest Glenville job is an 80-square Brava synthetic shake re-roof with ten new VELUX skylights.`,
    featuredProject: {
      slug: "brava-synthetic-shake-glenville",
      line: "80+ squares of worn wood shake replaced with Brava synthetic cedar shake and ten new VELUX skylights in Glenville's Stillpoint community.",
    },
    sectionHeading: "Roofing in Glenville",
    sectionParagraphs: [
      `Lake Glenville sits at about ${town.elevation}, the highest major lake east of the Mississippi, and gets 70+ inches of rain a year with persistent fog. Pine cover holds needles and moisture against the roof, which is what wore out the wood shake on our Stillpoint job.`,
      "Most lake homes here get standing seam metal or Brava synthetic shake, with ice-and-water shield, high-temperature underlayment and oversized gutters and downspouts sized for plateau rainfall and ice loading.",
      "We work all around the lake and along the Highway 107 corridor, including Trillium, Norton and the Pines at Lake Glenville. Owners here plan around the summer season, so we schedule early and stage materials to protect docks, landscaping and steep drives.",
      // 15 Dec 2026 (NeuronWriter "roofing company lake glenville nc", 62): the page never said roofing contractor, shingles, roof inspection or new roof. Facts from services.ts and the Sylva copy.
      "As a roofing contractor for the lake, we also inspect roofs, repair leaks and storm damage, and put on new roofs in dimensional asphalt shingles such as CertainTeed Landmark PRO, our most-installed residential shingle. From tear-off to final inspection, we manage every detail with CertainTeed-certified craftsmanship.",
    ],
    proofHeading: "Recent work at Lake Glenville",
    proof: [
      {
        title: "Brava synthetic shake re-roof, Glenville",
        text: "A staged tear-off of 80+ squares of aging wood shake, new 3/4\" decking, full ice-and-water shield under a Class A fire-rated underlayment, Brava synthetic cedar shake in New Cedar and ten new VELUX skylights. Each section was dried in the day it was opened.",
        href: "/projects/brava-synthetic-shake-glenville",
      },
    ],
    faqs: [
      {
        question: "Do you serve both Lake Glenville and Glenville, NC?",
        answer: "Yes. Lake Glenville and Glenville refer to the same community, and we cover the whole lake and the Highway 107 corridor.",
      },
      {
        question: "What roof do you recommend for a Lake Glenville home?",
        answer: "For most lakefront homes, standing seam metal or Brava synthetic shake, with oversized gutters and high-temperature underlayment sized to plateau rainfall and ice loading.",
        link: { href: "/roofing/brava-synthetic", label: "Brava synthetic roofing" },
      },
      {
        question: "Have you done a roof in Glenville before?",
        answer: "Yes. In Glenville's Stillpoint community we replaced more than 80 squares of wood shake with Brava synthetic shake and installed ten new VELUX skylights.",
        link: { href: "/projects/brava-synthetic-shake-glenville", label: "See the Glenville project" },
      },
      {
        question: "Can Highlander handle construction at Lake Glenville too?",
        answer: "Yes. Our construction side builds screened porches, decks and additions, coordinated with our roofing crews when the project touches both.",
      },
    ],
  }),
};

export const getCityPageCopy = (town: TownData): CityPageCopy | undefined => CITY_PAGE_COPY[town.slug]?.(town);
