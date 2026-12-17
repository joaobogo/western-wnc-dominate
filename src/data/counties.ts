import { PHONE_DISPLAY, REVIEW_RATING } from "@/data/business";
import { MERGED_COUNTY_SLUGS } from "@/data/seo-consolidation";
export interface CountyFact {
  label: string;
  value: string;
  icon?: string;
}

export interface CountyData {
  slug: string;
  name: string;
  /**
   * Indexation. Default true since 15 Sep 2026 (SEO spec T2): the county hubs
   * are the destination for ~300 legacy doorway URLs from communities with no
   * page of their own, so they have to be indexable to hold that equity.
   * `false` = a market H3 dropped; the page stays reachable but noindex.
   */
  indexable?: boolean;
  description: string;
  towns: string[];
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  facts: CountyFact[];
  housingContext: string;
  climateRealities: string;
  /** Practical permitting and inspection notes for this county. */
  permitting?: string;
  faqs?: { q: string; a: string }[];
  /** Round 5: places outside the main town, one true line each (no template paragraphs). */
  places?: { name: string; line: string; href?: string }[];
}

/** Every county hub we have had, merged ones included (lead and town lookups). */
export const allCounties: CountyData[] = [
  {
    slug: "macon-county",
    name: "Macon County",
    description: "Macon County is Highlander's home county and original operating base. From Highlands to Franklin, the company provides roofing and construction services across a mix of plateau and valley properties.",
    towns: ["Highlands", "Franklin", "Scaly Mountain", "Otto"],
    metaTitle: "Macon County, NC Roofing | Franklin Roofers | Highlander",
    metaDescription: `Roofing across Macon County, NC: Otto, Cowee, Iotla, Scaly Mountain and the Highlands road, from our Franklin base. Free estimates: ${PHONE_DISPLAY}.`,
    places: [
      { name: "Otto", line: "A Little Tennessee valley community just south of Franklin, at about 2,050 ft, where valley moisture and wind funneling wear on ridge caps, valleys and gutters.", href: "/service-areas/otto-nc" },
      { name: "Cowee", line: "North of Franklin in the Cowee valley, where many of the roofs we replace are 20 to 30 year asphalt shingles on ranch and farmhouse-style homes." },
      { name: "Iotla", line: "Older valley farmhouses here often carry a second or third layer of shingles, and sometimes plank decking that has to be checked before anything new goes on." },
      { name: "Scaly Mountain", line: "Between Franklin and Highlands at roughly 3,700 ft, with heavy wind, ice loading and fast freeze-thaw that punish underlayment and flashing.", href: "/service-areas/scaly-mountain-nc" },
      { name: "The Highlands road (US 64)", line: "The climb from Franklin at about 2,100 ft to Highlands at 4,118 ft, so roofs along it range from valley specs to plateau specs." },
    ],
    heroImage: "/media/wnc-town-overlook.jpg",
    facts: [
      { label: "Dispatch", value: "Franklin Hub" },
      { label: "Credentials", value: "Licensed GC" },
      { label: "Rating", value: `${REVIEW_RATING}/5 on Google` },
      { label: "Coverage", value: "Full County" }
    ],
    housingContext: "Macon County features a unique blend of high-end mountain estates on the plateau and traditional single-family homes and farms in the valley.",
    climateRealities: "Homes here face extreme variables — from 4,000+ ft icing on the Highlands plateau to high-wind channeling in the Franklin valley.",
    permitting: "Macon County permits are issued through the county Building Inspections department in Franklin, with the Town of Highlands handling work inside town limits separately. Roof replacements generally require a permit, and plateau projects in club and gated communities usually add a community design review step. We pull the permit and schedule inspections on every project.",
    faqs: [
      { q: "Do I need a permit to replace a roof in Macon County?", a: "In most cases yes, and we handle it. Permitting differs between unincorporated Macon County and work inside the Town of Highlands limits, so we confirm jurisdiction before scheduling." },
      { q: "How different are Highlands and Franklin projects?", a: "Substantially. Highlands sits above 4,000 feet with ice loading and high UV, while Franklin sits near 2,100 feet in a valley with storm funneling and heavy canopy. Materials and detailing are specified differently for each." },
      { q: "Is Highlander actually based in Macon County?", a: "Yes. Franklin is Highlander's home base and primary showroom. Scheduling depends on the project, weather, access, and current workload." },
      { q: "What roof repairs do you see most here?", a: "In the valley it is mostly wind damage: lifted shingle tabs on ridgelines, torn ridge caps and flashing pulled loose around chimneys. Older farmhouses often have two or three layers of shingles and plank decking that has to be checked before a tear-off." },
      { q: "Should I repair or replace my roof?", a: "If the damage is local and the decking is sound, repair it. If shingles have lost their seal across a whole slope, replace. Either way we document the roof for your insurer." },
      // 11 Dec 2026 (NeuronWriter pass, "roofing macon county nc"): hail, leak points and the town list. Facts from the storm damage page and the place notes above.
      { q: "How do I know if hail damaged my roof in Macon County?", a: "Hail doesn't always punch holes. More often it bruises shingles and breaks the granule surface, so they age faster, and that can be invisible from the ground. A roof inspection is the reliable way to find it, and we photograph what we find so you have documentation for your insurer." },
      { q: "Where do roofs in Macon County usually start to leak?", a: "Leaks often start at the details rather than the open field of shingles: flashing around chimneys, valleys, ridge caps and lifted shingle tabs on older roofs. On Scaly Mountain and the Highlands plateau, ice loading and freeze-thaw also wear on underlayment and flashing." },
      { q: "Which parts of Macon County do you roof?", a: "We roof across the county from our Franklin base: Franklin itself, Otto, Cowee, Iotla, Scaly Mountain and Highlands, plus homes along the Highlands road (US 64), which climbs from about 2,100 feet at Franklin to 4,118 feet at Highlands." },
    ]
  },
  {
    slug: "jackson-county",
    name: "Jackson County",
    description: "From the temperate rainforest of Cashiers to the historic district of Sylva, we provide Jackson County with specialized mountain-rated roofing and construction.",
    towns: ["Cashiers", "Sylva", "Cullowhee", "Dillsboro", "Lake Glenville", "Sapphire", "Tuckasegee", "Whittier"],
    metaTitle: "Jackson County, NC Roofing | Highlander Building Services",
    metaDescription: "Expert roofing and construction for Jackson County, NC. Serving Sylva, Cashiers, Cullowhee, and Dillsboro with specialized mountain-rated systems.",
    heroImage: "/media/wnc-valley-fog-sunrise.jpg",
    facts: [
      { label: "Regional Base", value: "Sylva Hub" },
      { label: "Specialty", value: "Moisture Systems" },
      { label: "Portfolio", value: "Historic + New" },
      { label: "Status", value: "Served from Sylva" }
    ],
    housingContext: "Jackson County property spans from luxury resort communities in Cashiers to historic residential hubs in Sylva and university housing in Cullowhee.",
    climateRealities: "This county contains some of the wettest high-elevation terrain in the US, requiring advanced moisture management and superior drainage engineering.",
    permitting: "Jackson County permits are handled through the county Permitting and Code Enforcement office in Sylva, with steep-slope and stormwater considerations common on plateau and lakefront parcels. Cashiers, Sapphire, and Lake Glenville projects frequently involve community design review in addition to the county permit.",
    faqs: [
      { q: "Who pulls permits for Jackson County work?", a: "We do. County permitting, inspection scheduling, and final sign-off are part of every project we run in Sylva, Cashiers, Cullowhee, Dillsboro, Lake Glenville, and Sapphire." },
      { q: "Why is moisture management such a focus here?", a: "Parts of the Jackson County plateau receive 80-plus inches of rain a year with persistent fog. Drainage capacity, underlayment coverage, and flashing detail matter more here than almost anywhere else in the state." },
      { q: "Do you work on both lakefront and downtown properties?", a: "Yes. The specification changes — lakefront and plateau homes get heavier moisture and wind detailing, downtown Sylva and Dillsboro homes often need preservation-sensitive work." },
    ]
  },
  {
    slug: "swain-county",
    name: "Swain County",
    description: "Serving the gateway to the Smokies. We specialize in vacation rental durability and low-maintenance roofing systems for Bryson City property owners.",
    towns: ["Bryson City", "Cherokee"],
    metaTitle: "Swain County, NC Roofing | Highlander Building Services",
    metaDescription: "Reliable roofing and construction in Swain County, NC. Specialized services for Bryson City homes and vacation rentals near the Smokies.",
    heroImage: "/media/wnc-aerial-neighborhood.jpg",
    facts: [
      { label: "Market Focus", value: "Vacation Rentals" },
      { label: "Top Material", value: "Metal Roofing" },
      { label: "Response", value: "Priority Support" },
      { label: "Rating", value: `${REVIEW_RATING}/5 Stars` }
    ],
    housingContext: "Swain County is dominated by high-traffic vacation rentals, mountain cabins, and riverside residences that require high-durability, low-maintenance finishes.",
    climateRealities: "High humidity from the Smoky Mountains and sudden afternoon deluges demand superior flashing details and mold-resistant roofing systems.",
    permitting: "Swain County permitting runs through the county inspections office in Bryson City, and work on the Qualla Boundary follows tribal review processes rather than county permitting. We confirm which applies before scoping and handle the coordination either way.",
    faqs: [
      { q: "Do you work on the Qualla Boundary in Cherokee?", a: "Yes. Approvals there follow tribal processes rather than county permitting, and we confirm the correct path before starting." },
      { q: "Why is metal roofing so common in Swain County?", a: "Heavy rain, dense canopy, and high-turnover vacation rentals reward a roof that sheds debris and needs little between-guest maintenance." },
      { q: "Can you schedule around a rental calendar?", a: "Yes. We regularly sequence Bryson City rental work around bookings, including tight shoulder-season windows." },
    ]
  },
  {
    slug: "haywood-county",
    // 14 Dec 2026 (John): noindex,follow and out of the sitemap and internal
    // links. The page stays, and can come back if Robert's job list shows real
    // Haywood / Waynesville work.
    indexable: false,
    name: "Haywood County",
    description: "Providing precision roofing modernization and structural home additions across Waynesville and Haywood County. We balance historic character with modern performance.",
    towns: ["Waynesville", "Maggie Valley", "Clyde", "Canton"],
    metaTitle: "Haywood County, NC Roofing | Highlander Building Services",
    metaDescription: "Professional roofing and construction across Haywood County, NC. Serving Waynesville with expert care for historic and modern properties.",
    heroImage: "/media/wnc-ridge-elevation-home.jpg",
    facts: [
      { label: "Specialty", value: "Historic Districts" },
      { label: "Focus", value: "Structural Additions" },
      { label: "Response", value: "Rapid Dispatch" },
      { label: "Service", value: "Dual Division" }
    ],
    housingContext: "Haywood County features established historic districts in Waynesville and significant ridgetop development requiring complex structural engineering.",
    climateRealities: "Waynesville's elevation brings significant winter snow accumulation and regular freeze-thaw cycles that test attic ventilation and roof deck integrity.",
    permitting: "Haywood County permits are issued through the county inspections department in Waynesville, with the town handling work inside its own limits and historic-district properties requiring additional review. Freeze-thaw detailing and ventilation corrections are the two items inspectors see most on re-roofs here.",
    faqs: [
      { q: "Do historic Waynesville homes need special approval?", a: "Properties inside designated historic areas can require additional review on visible exterior changes. We confirm the requirements before finalizing materials." },
      { q: "What is the most common Haywood County roofing problem?", a: "Ventilation. A large share of the homes we open up were never balanced for intake and exhaust, which quietly shortens the life of every covering above it." },
      { q: "Do you handle additions as well as roofing in Haywood County?", a: "Yes. We are a licensed North Carolina general contractor, so additions, remodels, and roofing run under one project lead." },
    ]
  },
  {
    slug: "buncombe-county",
    // H3: market dropped 15 Sep 2026 — reachable, but out of the index.
    indexable: false,
    name: "Buncombe County",
    description: "Serving the vibrant mountain hub of Asheville and its surrounding towns. We specialize in everything from historic district preservation to modern premium roofing systems.",
    towns: ["Asheville"],
    metaTitle: "Buncombe County, NC Roofing | Highlander Building Services",
    metaDescription: "Roofing and construction availability in Buncombe County, NC. Asheville projects are accepted based on current service-area capacity.",
    heroImage: "/media/highlander-roof-green-log-home.jpg",
    facts: [
      { label: "Coverage", value: "Asheville Region" },
      { label: "Specialty", value: "Historic + Modern" },
      { label: "Credentials", value: "Licensed GC" },
      { label: "Rating", value: `${REVIEW_RATING}/5 on Google` }
    ],
    housingContext: "Buncombe County features a high-density mix of historic urban estates, modern ridgetop home design, and rapidly growing residential suburbs.",
    climateRealities: "Buncombe's varied topography creates significant microclimates, from urban heat islands to high-wind exposure on the surrounding peaks.",
    permitting: "Buncombe County permits are issued through county Permits and Inspections, with the City of Asheville handling work inside city limits and additional review for local historic districts such as Montford. Scheduling in the Asheville market moves faster when the permit path is confirmed before the contract is signed.",
    faqs: [
      { q: "Does Highlander take Asheville projects?", a: "Yes, within our scheduling capacity. Check our Service Areas page or call for current Asheville availability." },
      { q: "Are historic district projects different?", a: "Yes. Visible exterior changes in Asheville's local historic districts can require review, which adds lead time we plan for up front." },
      { q: "What roofing systems suit Asheville homes?", a: "The stock ranges from historic Montford homes to modern Town Mountain builds, so it varies — standing-seam metal, synthetic composite, and heavy dimensional asphalt all have their place here." },
    ]
  },
  {
    slug: "henderson-county",
    // H3: market dropped 15 Sep 2026 — reachable, but out of the index.
    indexable: false,
    name: "Henderson County",
    description: "Providing Hendersonville and the surrounding plateau with high-reliability roofing and residential construction designed for longevity.",
    towns: ["Hendersonville", "Fletcher", "Mills River"],
    metaTitle: "Henderson County, NC Roofing | Highlander Building Services",
    metaDescription: "Roofing and construction availability for Henderson County, NC, including Hendersonville, Fletcher, and Mills River, based on current scheduling capacity.",
    heroImage: "/media/highlander-roof-charcoal-mountains.jpg",
    facts: [
      { label: "Regional Center", value: "Hendersonville" },
      { label: "Service", value: "Dual Division" },
      { label: "Status", value: "Served from Sylva" },
      { label: "Rating", value: `${REVIEW_RATING}/5 Stars` }
    ],
    housingContext: "Henderson County is characterized by established retirement communities, historic downtown residential districts, and new multi-generational developments.",
    climateRealities: "The Hendersonville plateau experiences significant afternoon thunderhead development and localized hail events that test roof integrity year-round.",
    permitting: "Henderson County permits are issued through the county Building Services office in Hendersonville, with municipal permitting inside town limits for Hendersonville, Fletcher, and Mills River. Wind and impact considerations show up regularly in this county's material selection.",
    faqs: [
      { q: "Why do you recommend impact-resistant shingles here?", a: "Henderson County sees enough hail and wind events that Class 4 impact-resistant lines are frequently worth the modest upcharge, and some insurers discount for them." },
      { q: "Do you serve Fletcher and Mills River too?", a: "Yes, both are inside our Henderson County coverage along with Hendersonville." },
      { q: "Can you handle age-in-place exterior work?", a: "Yes — deck safety upgrades, low-maintenance siding, and entry modifications are common requests in this county." },
    ]
  },
  {
    slug: "transylvania-county",
    name: "Transylvania County",
    // Site Fix Spec 17 Dec 2026 (HL-17, approved by John): the hub comes back
    // as its own page. It was folded into Jackson County on 30 Nov 2026.
    description: "Roofing and construction in Transylvania County, NC: Brevard, Lake Toxaway and Rosman, with Sapphire just over the Jackson County line. Heavy rain is the main thing a roof here has to handle.",
    towns: ["Brevard", "Lake Toxaway"],
    metaTitle: "Brevard & Transylvania County, NC Roofing | Highlander",
    metaDescription: `Roofing in Transylvania County, NC: Brevard, Lake Toxaway and Rosman. Standing seam, Brava shake, Landmark Pro and 6-inch gutters. Call ${PHONE_DISPLAY}.`,
    places: [
      { name: "Brevard", line: "The county seat, at about 2,200 ft, with bungalows and newer homes near Pisgah Forest. Most of what we do here is shingle and metal re-roofs, gutters sized for heavy rain, and decks and porches.", href: "/service-areas/brevard-nc" },
      { name: "Lake Toxaway", line: "Lake lodges with heavy timber and stone chimneys. Older metal roofs here often leak at the screws, not the panels; replacing the fasteners and re-sealing usually fixes it.", href: "/service-areas/lake-toxaway-nc" },
      { name: "Rosman", line: "Upriver from Brevard on the French Broad, with older valley homes where we check the decking and attic ventilation before a re-roof." },
      { name: "Sapphire (Jackson County)", line: "Just west of Lake Toxaway on US 64. Permits there go through Jackson County, not Transylvania.", href: "/service-areas/sapphire-nc" },
    ],
    heroImage: "/media/wnc-metal-standing-seam.jpg",
    facts: [
      { label: "Towns", value: "Brevard, Lake Toxaway" },
      { label: "Common roofs", value: "Standing seam / Brava" },
      { label: "Gutters", value: "6-inch K-style" },
      { label: "Credentials", value: "Licensed NC GC" }
    ],
    housingContext: "Transylvania County runs from in-town Brevard homes to lake lodges around Lake Toxaway, many of them second homes whose owners are away for part of the year.",
    climateRealities: "The county is called the Land of Waterfalls because it gets a lot of rain. On a roof that means valleys, flashing and gutters do more work here than in most of the region, so we size gutters and detail the valleys for it.",
    permitting: "Transylvania County permits are issued through county Building Permitting and Enforcement in Brevard. We pull the permit and book the inspections. Work inside Brevard city limits and inside private lake communities can add a review step, which we confirm before we schedule.",
    faqs: [
      { q: "Do you work in Brevard and at Lake Toxaway?", a: "Yes. Both are part of our regular service area, along with Rosman and the US 64 corridor toward Sapphire and Cashiers." },
      { q: "My metal roof leaks at the screws. Do I need a new roof?", a: "Usually not. Exposed fasteners back out and their rubber washers break down. Replacing the fasteners and re-sealing the penetrations fixes most of those leaks; we did that for Tom Scott's Lake Toxaway cabin." },
      { q: "What roof holds up best to the rain here?", a: "Standing seam metal sheds water fastest and lasts longest. Brava synthetic shake gives the cedar or slate look without the upkeep. CertainTeed Landmark Pro shingles are the lower-cost choice. Whichever you pick, the valleys, flashing and gutters matter as much as the roof itself." },
      { q: "Who handles roofing permits in Transylvania County?", a: "Transylvania County Building Permitting and Enforcement, in Brevard. We pull the permit and book the inspections." },
    ]
  },
  {
    slug: "cherokee-county",
    name: "Cherokee County",
    description: "Serving the westernmost corner of North Carolina with reliable, team-led roofing and residential home improvements.",
    towns: ["Murphy", "Andrews"],
    metaTitle: "Cherokee County, NC Roofing | Highlander Building Services",
    metaDescription: "Professional roofing and construction across Cherokee County, NC. Serving Murphy and Andrews with local accountability.",
    heroImage: "/media/wnc-cedar-slate-roof.jpg",
    facts: [
      { label: "Market Hub", value: "Murphy" },
      { label: "Primary Need", value: "Replacement" },
      { label: "Response", value: "Priority Support" },
      { label: "Rating", value: `${REVIEW_RATING}/5 on Google` }
    ],
    housingContext: "Cherokee County features a blend of traditional residential homes, seasonal cabins, and a growing influx of retirees building custom mountain retreats.",
    climateRealities: "Western humidity and valley wind patterns demand durable materials and high-quality flashing at all structural transitions.",
    permitting: "Cherokee County permits are handled through the county building inspections office in Murphy, with municipal permitting for work inside Murphy and Andrews town limits. Project timing is confirmed from the actual scope, access, weather, and current scheduling rather than assumed from county location.",
    faqs: [
      { q: "Do you service the far western counties?", a: "Cherokee County is included in Highlander's Western North Carolina service area. Call or send a request to confirm current project availability for Murphy or Andrews." },
      { q: "What work is most common in Cherokee County?", a: "Dimensional shingle replacements, deck and porch repair, siding replacement, and storm-damage mitigation on family homes and vacation properties." },
      { q: "What should I do about storm damage in Murphy?", a: "For active water intrusion, call during staffed business hours and explain what is happening. Outside office hours, send a request for follow-up. Assessment timing and temporary protection depend on conditions and availability." },
    ]
  }
  ,
  {
    slug: "madison-county",
    name: "Madison County",
    description: "Rugged and authentic. We serve Madison County's ridgetop farms and historic riverside towns with specialized roofing and structural construction.",
    towns: ["Mars Hill"],
    metaTitle: "Madison County, NC Roofing | Highlander Building Services",
    metaDescription: "Professional roofing and construction across Madison County, NC. Serving Mars Hill with rugged, reliable mountain service.",
    heroImage: "/media/wnc-storm-clouds-ridge.jpg",
    facts: [
      { label: "Coverage", value: "Madison County" },
      { label: "Top Material", value: "Metal Roofing" },
      { label: "Focus", value: "Historic + Ridgetop" },
      { label: "Status", value: "Western NC Service Area" }
    ],
    housingContext: "Madison County is known for its historic riverfront home design and expansive, high-elevation agricultural and residential ridgetops.",
    climateRealities: "Significant ridgetop wind exposure and winter icing events require commercial-grade flashing and heavy-duty metal roofing systems.",
    permitting: "Madison County permits are issued through the county building inspections office in Marshall. Ridgetop parcels frequently raise access and wind-exposure questions that are worth resolving during scoping rather than during installation.",
    faqs: [
      { q: "What makes ridgetop roofing different?", a: "Sustained wind exposure. Fastening schedules, ridge and hip detailing, and edge metal all need to be specified for wind rather than assumed." },
      { q: "Do you serve Mars Hill and the surrounding area?", a: "Yes, Madison County is part of our regular Western North Carolina coverage." },
      { q: "Is metal the right choice for a Madison County farm building?", a: "Often yes — metal handles wind and shedding well, and on outbuildings the cost efficiency is strong." },
    ]
  },
  {
    slug: "clay-county",
    name: "Clay County",
    description: "Serving Hayesville and the Lake Chatuge area with premium roofing and lakefront residential improvements.",
    towns: ["Hayesville"],
    metaTitle: "Clay County, NC Roofing | Highlander Building Services",
    metaDescription: "Expert roofing and construction for Clay County, NC. Serving Hayesville and Lake Chatuge with durable, high-end mountain systems.",
    heroImage: "/media/wnc-dimensional-shingle-roof.jpg",
    facts: [
      { label: "Coverage", value: "Hayesville / Lake Chatuge" },
      { label: "Specialty", value: "Lakefront Life" },
      { label: "Response", value: "Priority Support" },
      { label: "Rating", value: `${REVIEW_RATING}/5 Stars` }
    ],
    housingContext: "Clay County centers on high-end lakefront residences, vacation rentals, and stable rural communities around Hayesville.",
    climateRealities: "Lake-effect humidity and seasonal storms across the Chatuge basin demand moisture-resistant materials and superior ventilation.",
    permitting: "Clay County permits are issued through the county building inspections office in Hayesville. Lakefront parcels around Chatuge can involve additional setback and shoreline considerations, which we confirm before finalizing scope.",
    faqs: [
      { q: "Do you work on Lake Chatuge properties?", a: "Yes. Lakefront homes around Hayesville are a regular part of our Clay County work, including metal roofing and decking." },
      { q: "What does lakefront exposure change?", a: "Sustained humidity and wind off the water raise the importance of ventilation, corrosion-appropriate fasteners, and decking materials that tolerate moisture." },
      { q: "Are you licensed to do full construction in Clay County?", a: "Yes. We are a licensed North Carolina general contractor and pull county permits for both roofing and construction work." },
    ]
  }
];

/**
 * County hubs that still have a page: Macon, Jackson and Haywood. The others
 * were merged into them on 30 Nov 2026 (src/data/seo-consolidation.ts).
 */
export const counties: CountyData[] = allCounties.filter((c) => !MERGED_COUNTY_SLUGS.has(c.slug));

/** County hubs that may be linked from other pages (indexable ones only). */
export const linkableCounties: CountyData[] = counties.filter((c) => c.indexable !== false);

export const getCountyBySlug = (slug: string) => allCounties.find(c => c.slug === slug);

