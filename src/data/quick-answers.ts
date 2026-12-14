/**
 * December 2026 core update guide (John, 3 Dec 2026), section 5: one
 * "Quick answer" box per question page, directly under the H1 and byline.
 *
 * Copy is the guide's, word for word. `lede` supports **bold** and
 * [label](/path) links; the plain text (markers stripped) is also the first
 * FAQPage Question/Answer for the page. Numbers must match the cost and
 * lifespan tables already on the site (quick-answers.test.ts checks them).
 *
 * The reviewer line names the team, not Luke, until Luke confirms
 * (guide §5: "Confirm with Luke first").
 */
export interface QuickAnswerContent {
  /** The target search, asked as a question (first FAQPage entry). */
  question: string;
  /** 1–3 sentences, answer first. */
  lede: string;
  /** Three short key facts. */
  facts: string[];
  /** One service page plus /request-inspection where the guide names them. */
  links: { label: string; href: string }[];
}

export const QA_REVIEWER = "Reviewed by the Highlander roofing team";
export const QA_UPDATED_LABEL = "December 2026";
export const QA_UPDATED_ISO = "2026-12";
/** dateModified / visible "Updated" for every page that got a box. */
export const QA_UPDATED_DATE = "2026-12-03";

const INSPECTION = { label: "Request an inspection", href: "/request-inspection" };

export const BLOG_QUICK_ANSWERS: Record<string, QuickAnswerContent> = {
  "roof-sheathing-thickness": {
    question: "How thick is roof sheathing?",
    lede:
      "Code minimums for roof sheathing are **3/8 inch at 16-inch rafter spacing and 7/16 inch at 24-inch spacing**, and the NRCA recommends going thicker. The full roof is several layers: the deck, the underlayment and the roofing on top. The deck's thickness decides how solid the roof feels and how well it holds fasteners.",
    facts: [
      "Plywood or OSB both work when they carry the right span rating",
      "Snow load and metal roofing are reasons to go thicker in the mountains",
      "Soft spots underfoot usually mean the deck needs replacing during a re-roof",
    ],
    links: [{ label: "Roof replacement", href: "/roofing/roof-replacement" }, INSPECTION],
  },
  "class-4-shingles-cost": {
    question: "How much do hail-resistant (Class 4) shingles cost?",
    lede:
      "Class 4 impact-resistant shingles are commonly quoted at about **$450–$750 per square installed** (one square = 100 sq ft), roughly **$11,250–$18,750 for a 25-square roof**. That's about $2,500–$5,000 more than standard dimensional shingles on the same roof, and nearly all of the extra is material.",
    facts: [
      "In the mountains we see Class 4 roofs last 22–32 years",
      "Ask your insurer about a discount for a UL 2218 Class 4 roof",
      "Worth it most on hail-exposed sites or with a high wind/hail deductible",
    ],
    links: [
      { label: "Roof cost guide", href: "/roofing-cost-western-nc" },
      { label: "Storm damage repair", href: "/roofing/storm-damage" },
      INSPECTION,
    ],
  },
  "roof-lifespan-mountain-home-wnc": {
    question: "How long do roofs last in NC?",
    lede:
      "In the North Carolina mountains, a dimensional asphalt shingle roof usually lasts **18–25 years** and a standing seam metal roof **40 years or more**. Sun, elevation, attic ventilation and installation quality decide whether a roof lands at the low or high end of its range.",
    facts: [
      "Class 4 impact-resistant shingles: 22–32 years",
      "Exposed-fastener metal: 25–35 years · synthetic shake or slate: 40–50 years",
      "Natural slate: 75+ years · cedar shake: 15–25 years in our climate",
    ],
    links: [{ label: "Roof replacement", href: "/roofing/roof-replacement" }, INSPECTION],
  },
  "roof-replacement-tax-deductible": {
    question: "Is a new roof tax deductible?",
    lede:
      "**Usually not.** A new roof on the home you live in is a capital improvement: you can't deduct it in the year you pay, but it adds to your home's cost basis, which can lower the taxable gain when you sell. A roof on a rental is depreciated over time. The federal energy-efficient home improvement credit ended for work placed in service after December 31, 2025.",
    facts: [
      "Keep the invoice and written scope: they prove your basis years later",
      "Damage from a federally declared disaster (like Helene) may qualify as a casualty loss",
      "Ask your tax professional; Highlander doesn't give tax advice",
    ],
    links: [
      { label: "Financing", href: "/financing" },
      { label: "Roof replacement", href: "/roofing/roof-replacement" },
      INSPECTION,
    ],
  },
  "standing-seam-vs-exposed-fastener": {
    question: "Standing seam vs exposed fastener: what's the difference?",
    lede:
      "Standing seam metal hides its fasteners under raised seams, so nothing pierces the weather surface. In Western North Carolina it costs about **$1,300–$2,100 per square installed** and lasts **40+ years**. Exposed-fastener panels are screwed through the face, cost about **$650–$1,100 per square** and last 25–35 years, but their screws and washers need checking and replacing over time.",
    facts: [
      "Exposed ridgelines and low slopes: standing seam",
      "Barns, sheds, porches, tight budgets: exposed fastener",
      "Compared with shingles (18–25 years here), metal costs more up front and lasts much longer",
    ],
    links: [
      { label: "Metal roofing", href: "/roofing/metal" },
      { label: "Metal roofing cost", href: "/roofing/metal/cost" },
      INSPECTION,
    ],
  },
  "hip-roof-vs-gable-roof": {
    question: "Hip roof vs gable roof: which is better?",
    lede:
      "A **hip roof** slopes down on all four sides, which makes it stronger in wind: peak wind pressures can be up to 50% lower than on a comparable gable roof, so it suits exposed ridgelines. A **gable roof** has two slopes meeting at a ridge; it is simpler and cheaper to frame and gives more attic space and easier ventilation.",
    facts: [
      "Windy ridge or gap-wind lot: lean hip",
      "Budget, attic storage, simple venting: lean gable",
      "Hips and valleys need more flashing, so workmanship matters more than the shape",
    ],
    links: [
      { label: "Roof replacement", href: "/roofing/roof-replacement" },
      { label: "Home additions", href: "/construction/additions" },
      INSPECTION,
    ],
  },
  "shingle-blistering": {
    question: "How do you tell hail damage from shingle blistering?",
    lede:
      "**Hail** leaves random hits that line up with a storm date: dark spots where granules were knocked off, a soft or bruised mat, often with dented vents and gutters. **Blistering** shows up as raised bumps that repeat on the sunniest slopes and builds up over time, usually from heat and poor attic ventilation. Insurance treats the two very differently.",
    facts: [
      "Random, after a recent storm: document it as hail",
      "Repeating pattern on sunny slopes: blistering; check ventilation first",
      "Open blisters or exposed mat: call a roofer before it leaks",
    ],
    links: [{ label: "Storm damage repair", href: "/roofing/storm-damage" }, INSPECTION],
  },
  "metal-roof-noise": {
    question: "Are metal roofs noisy?",
    lede:
      "**Not when it's built as a full roof system.** On a home, metal goes over solid decking and underlayment, with attic insulation and a ceiling below, and those layers absorb most rain noise. The loud metal roofs people remember are panels over open framing, like barns and porches. There's no guaranteed decibel number; the assembly decides.",
    facts: [
      "A solid deck and underlayment make the biggest difference",
      "Attic insulation and the ceiling do the rest",
      "Ask for the exact assembly in your written estimate",
    ],
    links: [{ label: "Metal roofing", href: "/roofing/metal" }, INSPECTION],
  },
  "lightning-and-metal-roofs": {
    question: "Do metal roofs attract lightning?",
    // The page already opened with the answer; the guide says to wrap that
    // opening in the box (it is moved here, not repeated below).
    lede:
      "**No.** A metal roof does not attract lightning and does not make your home more likely to be struck. The National Weather Service says height, pointed shape and isolation are the [dominant factors in where a bolt lands](https://www.weather.gov/safety/lightning-myths), not the roofing material. What a metal roof changes is what happens after a strike, and for a home on a ridge or a hillside in Western North Carolina, the details of grounding, wiring and storm habits matter more than the material on top.",
    facts: [
      "Lightning picks the tallest, most isolated point, not the material",
      "If struck, metal spreads the energy and doesn't burn",
      "Exposed ridgeline home: ask about a lightning protection system",
    ],
    links: [{ label: "Metal roofing", href: "/roofing/metal" }, INSPECTION],
  },
  "drip-edge-vs-gutter-apron": {
    question: "Drip edge vs gutter apron: what's the difference?",
    lede:
      "A **drip edge** is metal flashing along the roof's edges that stops water from curling back under the shingles onto the deck and fascia. A **gutter apron** is flashing at the eave that bends down behind the gutter, so runoff lands in the gutter instead of the gap. Most mountain homes need both: drip edge on the rakes, gutter apron along the eaves where gutters hang.",
    facts: [
      "Drip edge reaches at least 2 inches onto the deck (ARMA guidance)",
      "No gutter on that edge: drip edge alone is enough",
      "Rotting fascia behind a gutter is the classic sign of a missing apron",
    ],
    links: [{ label: "Seamless gutters", href: "/roofing/gutters" }, INSPECTION],
  },
  "roof-insurance-claim-process": {
    question: "How do I document roof damage for insurance?",
    lede:
      "Photograph the damage from the ground the same day: wide shots of every slope, close-ups of missing shingles, dented gutters and vents, and any ceiling stains, all date-stamped. Write down the storm date, keep receipts for tarps or emergency repairs, call your insurer before permanent repairs, and get a written inspection report from a local, licensed roofer.",
    facts: [
      "Never climb a wet or damaged roof",
      "Be careful with door-to-door roofers after a storm (NC Department of Justice warning)",
      "Don't sign anything that hands your claim to a contractor you haven't checked",
    ],
    links: [{ label: "Storm damage repair", href: "/roofing/storm-damage" }, INSPECTION],
  },
  // Crawled, not indexed (guide §7): closed early at John's request, 3 Dec 2026.
  // 14 Dec 2026: moved here when the Cashiers fall/winter post merged into it.
  "winter-roof-preparation-highlands": {
    question: "How do you prepare a mountain home for winter?",
    lede:
      "Get the roof inspected and the gutters cleaned after the leaves drop and **before the first hard freeze**. At elevation a house gets more ice, wind and freeze-thaw than in the valley, so the jobs that matter most are clear drainage, sealed flashing, good attic ventilation and a plan for checks on a second home that sits empty.",
    facts: [
      "Late October through November is a typical window for fall prep",
      "Good attic ventilation is one of the strongest defenses against ice dams",
      "Never climb on the roof to remove snow or ice",
    ],
    links: [
      { label: "Roof repair", href: "/roofing/roof-repair" },
      { label: "Seamless gutters", href: "/roofing/gutters" },
      INSPECTION,
    ],
  },
};

/** /roofing-cost-western-nc (guide page #3). */
export const COST_QUICK_ANSWER: QuickAnswerContent = {
  question: "How much does a new roof cost in North Carolina?",
  lede:
    "In Western North Carolina in 2026, a new metal roof costs about **$650–$1,100 per square** (100 sq ft) installed for exposed-fastener panels, **$1,000–$1,700** for metal shingles and **$1,300–$2,100** for standing seam. Roof pitch, site access, decking condition and elevation move the price more than the material you choose.",
  facts: [
    "Class 4 impact-resistant shingles: about $450–$750 per square (published national range)",
    "Dimensional shingles and Brava synthetic: free written estimate",
    "These are ranges, not quotes",
  ],
  links: [
    { label: "Metal roofing cost", href: "/roofing/metal/cost" },
    { label: "Roof replacement", href: "/roofing/roof-replacement" },
    INSPECTION,
  ],
};

/** Plain text of a lede: bold markers and link syntax removed (schema, tests). */
export const quickAnswerPlain = (lede: string): string =>
  lede.replace(/\*\*(.*?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** The box as the page's first FAQPage Question/Answer, ahead of the existing FAQs. */
export const withQuickAnswerFaq = <T extends { question: string; answer: string }>(
  qa: QuickAnswerContent | undefined,
  faqs: T[] | undefined,
): { question: string; answer: string }[] | undefined => {
  if (!qa) return faqs;
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const rest = (faqs ?? []).filter((f) => norm(f.question) !== norm(qa.question));
  return [{ question: qa.question, answer: quickAnswerPlain(qa.lede) }, ...rest];
};
