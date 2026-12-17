import { FRANKLIN, FRANKLIN_STREET, LICENSE_NUMBER, PHONE_DISPLAY, SYLVA } from "@/data/business";
import { MERGED_TOWN_SLUGS } from "@/data/seo-consolidation";

export interface TownData {
  slug: string;
  name: string;
  county: string;
  state: string;
  elevation: string;
  population?: string;
  description: string;
  features: string[];
  metaTitle: string;
  metaDescription: string;
  /**
   * Optional hand-written page <h1> (P3.6 on-page targeting for the core
   * towns). When absent, TownPage renders its default "<Town>, NC Roofing
   * Contractor & Builder" heading.
   */
  h1?: string;
  /** Optional line under the H1 (Site Fix Spec 17 Dec 2026: H1 + subhead on the core towns). */
  heroSubhead?: string;
  /**
   * Indexation control (Task 7, 7 Sep 2026 work order). Defaults to true.
   * `false` → the page renders robots "noindex,follow", stays reachable and
   * linked, and is left out of sitemap.xml (it is still prerendered).
   */
  indexable?: boolean;

  // VARIABLE LOCALITY ELEMENTS
  housingProfile: string;
  climateExposure: string;
  localVibe: string;
  constructionContext: string;
  serviceDemandMix: string[];
  styleTendency: string;
  notableNeighborhoods: string[];
  marketAuthorityAngle: string;
  heroImage: string;
  /** Optional alt text when the hero is a real Highlander job photo. */
  heroAlt?: string;
}

/**
 * Tight, conversion-focused 2–4 sentence local-relevance block per town.
 * Names the town, names the work Highlander does there, stays accurate
 * (no fabricated stats, no claimed projects without proof).
 * Keyed by town slug. Use `getLocalRelevance(slug)` from the helper below.
 */
export const townLocalRelevance: Record<string, string> = {
  "highlands-nc":
    "Highlands homes sit above 4,000 feet, where steep rooflines, heavy rainfall, ice loading, and high UV punish ordinary asphalt shingles. Highlander Building Services supports Plateau homeowners with premium synthetic and standing-seam metal roofing, installation by a CertainTeed credentialed contractor, high-velocity flashing details, and siding and exterior work built for Western North Carolina's harshest mountain conditions.",
  "cashiers-nc":
    "Cashiers properties sit in a temperate rainforest zone — wooded lots, premium finishes, 80+ inches of rain, and persistent fog on the Highlands-Cashiers Plateau. As a roofing contractor and builder, Highlander helps Cashiers homeowners with roof replacement, moisture management, gutter optimization, and exterior construction designed to protect mountain properties and high-end home investments across the Plateau.",
  "franklin-nc":
    "Based in Franklin, Highlander Building Services serves Macon County with a full range of roofing services: CertainTeed Landmark Pro shingle roofs, standing seam metal, Brava synthetic shake, repairs, gutters and fascia, and construction built for mountain weather and curb appeal. The showroom gives local homeowners a direct place to call or visit when discussing a project.",
  "sylva-nc":
    "Sylva blends historic downtown homes, university rentals, and hillside residences across Jackson County — and valley moisture, fog, and humidity make roof and exterior choices matter. Highlander supports Sylva homeowners and property owners with roof repair and replacement, gutter work, historic-sensitive exterior renovations, and reliable commercial maintenance.",
  "bryson-city-nc":
    "Bryson City sits at the gateway to the Smokies, where vacation rentals, cabins, and family homes face sudden mountain deluges and heavy seasonal use. Highlander helps Swain County homeowners and short-term-rental operators with metal roofing, fast roof repair, deck and porch work, and exterior construction scheduled around the rental calendar.",
  "waynesville-nc":
    "Waynesville's historic districts and hillside neighborhoods need roofing and exterior work that respects character while modernizing the building envelope. Highlander serves Haywood County homeowners with attic-ventilation correction, standing-seam metal, structural home additions, and renovation work designed for mountain freeze-thaw cycles.",
  "cullowhee-nc":
    "Cullowhee's mix of WCU-area rentals, faculty homes, and Tuckasegee valley properties calls for roofing and exterior work that's reliable, budget-conscious, and scheduled around the academic calendar. Highlander supports Jackson County landlords and homeowners with rental roof repairs, deck safety updates, exterior siding work, and algae-resistant shingle systems.",
  "dillsboro-nc":
    "Dillsboro is a historic riverfront village where every roof, porch, and exterior detail is visible to neighbors and visitors. Highlander serves Dillsboro homeowners with preservation-sensitive roofing, designer shingle systems, artisan porch detailing, and exterior repairs that integrate with the village's century-old mountain character.",
  "asheville-nc":
    "Asheville's housing stock runs from historic Montford and Biltmore Forest to modern Town Mountain builds — each with its own roofing and exterior demands. Highlander serves Buncombe County homeowners with standing-seam metal, Brava synthetic systems, luxury additions, and mountain-modern renovations, with on-site coordination from a Western NC–based team. (See our Service Areas page for current Asheville scheduling availability.)",
  "hendersonville-nc":
    "Hendersonville's historic Main Street district and established Henderson County neighborhoods reward roofing and exterior work built to last decades, not seasons. Highlander supports Hendersonville homeowners with Class 4 impact-resistant shingle systems, exterior siding updates, deck safety repairs, and age-in-place exterior modifications.",
  "brevard-nc":
    "Brevard sits in the Land of Waterfalls, where record rainfall makes gutter sizing, underlayment, and flashing details a moisture-management problem first and an aesthetics decision second. Highlander serves Transylvania County homeowners with advanced gutter systems, synthetic shake roofing, deck and porch additions, and exterior siding work built to stay dry.",
  "murphy-nc":
    "Murphy and the far western counties get a real local roofing and construction partner instead of a Friday-only crew. Highlander serves Cherokee County homeowners with dimensional shingle systems, deck repairs, siding replacement, storm-damage mitigation, and exterior work scoped to the long-term value of family homes and vacation properties.",
  "hayesville-nc":
    "Hayesville and the Lake Chatuge area run on lakefront living — homes built for views, decks, and water-adjacent durability. Highlander serves Clay County homeowners with standing-seam metal roofing, luxury decking, exterior modernization, and residential replacement work designed to protect lakefront investments season after season.",
  "scaly-mountain-nc":
    "Scaly Mountain sits between Franklin and Highlands along NC-106, at roughly 3,700 feet — high enough for real wind, ice, and freeze-thaw exposure without the full Plateau resort pricing. Highlander Building Services serves Scaly Mountain cabin owners and full-time residents with metal roofing, roof repair, storm-response tarping, and exterior work built for high-elevation Macon County conditions.",
  "otto-nc":
    "Otto is a valley community south of Franklin along US-441, where family homes, hillside builds, and small farms need roofing and construction work that holds up to Little Tennessee valley moisture and wind funneling. Highlander helps Otto homeowners with roof repair, roof replacement, dimensional shingle systems, gutters, and construction and design services from our nearby Franklin base.",
  "maggie-valley-nc":
    "Maggie Valley is a Haywood County resort town where cabins, vacation rentals and second homes sit at around 2,800 feet and higher, under snow and wind each winter. Highlander repairs and replaces roofs, installs gutters and handles construction for Maggie Valley owners, many of whom need the work done while they are away.",
  "whittier-nc":
    "Whittier is a small Tuckasegee River community between Sylva, Bryson City and Cherokee, with rural homes, farmhouses and riverside properties. Highlander repairs and replaces roofs, including old metal roofs, installs gutters and builds additions for Whittier homeowners from the nearby Sylva showroom.",
  "tuckasegee-nc":
    "Tuckasegee sits along NC-107 between Cullowhee and Lake Glenville, where heavy tree cover drops limbs and leaves on roofs and fills gutters. Highlander repairs storm and limb damage, replaces roofs, installs seamless gutters and builds decks for Tuckasegee homeowners.",
  "clyde-nc":
    "Clyde is a Haywood County town on the Pigeon River between Waynesville and Canton. Highlander installs seamless gutters and guards, repairs leaks and replaces roofs for Clyde homes, starting with the drainage that keeps water away from the house.",
  "canton-nc":
    "Canton, on the Pigeon River, knows heavy rain. Highlander installs seamless gutters and guards, repairs storm damage and replaces roofs for Canton homes, and documents storm damage clearly for the insurance conversation.",
  "lake-glenville-nc":
    "Lake Glenville (Glenville, NC) is the highest major lake east of the Mississippi at roughly 3,500 feet — steep lots, premium lake homes, and heavy Plateau rainfall driving every roofing and exterior decision. Highlander serves Lake Glenville homeowners in Jackson County with standing-seam metal roofing, gutter capacity upgrades, deck and outdoor living work, and construction and design services scaled for lakefront properties.",
  "lake-toxaway-nc":
    "Lake Toxaway is the largest private lake in North Carolina and one of Transylvania County's most established estate communities — homes engineered for view, water, and long ownership horizons. Highlander supports Lake Toxaway homeowners with premium metal and synthetic roofing, oversized gutter systems, in-house design services, home additions, and outdoor living work built for lakefront exposure.",
  "sapphire-nc":
    "Sapphire and the Sapphire Valley resort communities sit on the eastern edge of the Highlands-Cashiers Plateau, where elevation, rainfall, and wooded lots demand serious roofing and moisture-management discipline. Highlander serves Sapphire homeowners with metal roofing, roof replacement, skylight and gutter work, and construction and design services built for Jackson County mountain properties.",
  "cherokee-nc":
    "Cherokee, NC — the Qualla Boundary and the surrounding Swain County corridor — combines full-time family homes, riverfront properties, and heavy-use tourism residences along the Oconaluftee. Highlander helps Cherokee-area homeowners with roof repair, roof replacement, metal roofing, gutters, and exterior construction built for river-valley moisture and mountain weather.",
};

export const getLocalRelevance = (slug: string): string | undefined =>
  townLocalRelevance[slug];

// ──────────────────────────────────────────────────────────────────────────────
// 📸 IMAGE STAGING NOTE — read before launch
// ──────────────────────────────────────────────────────────────────────────────
// The `heroImage` URLs below are temporary, regionally-themed stock photos
// (mountain landscapes, forested cabins, residential homes). They are NOT
// taken in the towns they represent.
//
// Alt text across the site is intentionally written as "mountain home in
// Western North Carolina" — never as "{Town}, NC project" — so we do not
// imply ownership or location of any photo we have not verified.
//
// ACTION REQUIRED BEFORE LAUNCH: the Highlander team should provide
// real Highlander project photos per town (Franklin, Highlands, Cashiers,
// Sylva first; then secondary towns). Once supplied, swap each `heroImage`
// here and update alt text in `TownPage.tsx` / `ServiceTownPage.tsx` to
// reference the actual project location.
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Every town we have ever had a page for, merged ones included. Lead handling
 * (town/county lookup, form presets) reads this so a caller from Whittier is
 * still matched. Anything that renders or links pages uses `towns` below.
 */
export const allTowns: TownData[] = [
  {
    slug: "highlands-nc",
    name: "Highlands",
    county: "Macon County",
    state: "NC",
    elevation: "4,118 ft",
    population: "~1,100 (Full-time)",
    description: "At over 4,118 feet elevation, Highlands estates face some of the Southeast's most aggressive weather patterns. We specialize in high-velocity wind protection and premium synthetic roofing designed to protect your home from the plateau's unique exposure.",
    features: ["Elevation-rated systems", "Design", "Storm damage recovery", "Premium Brava installers"],
    // Site Fix Spec 17 Dec 2026 (HL-04): no "Cedar" in title, H1 or meta (G3).
    // The spec's meta ran 180 characters; trimmed to 157 with the same points.
    metaTitle: "Highlands, NC Roofers | Standing Seam & Brava | Highlander",
    h1: "Highlands, NC Roofers for the Plateau",
    heroSubhead: "Standing seam metal and Brava synthetic shake built for 4,118 ft",
    metaDescription: `Standing seam metal, Brava synthetic shake (cedar or slate look) and Landmark Pro roofs in Highlands, NC. Photo updates for owners away. Call ${PHONE_DISPLAY}.`,
    housingProfile: "High-end estate homes, historic summer cottages, and gated club communities on the Highlands Plateau.",
    climateExposure: "Extreme high-altitude weather: 80+ inches of rain, heavy ice loading, and high UV levels that test standard roofing systems.",
    localVibe: "A world-class resort destination where design integrity, attention to detail, and high-performance materials are the baseline expectation for every project.",
    constructionContext: "We specialize in 'mountain rooms' — high-end screened porches with fireplaces — that capture valley views while shielding from heavy plateau rain.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Brava Synthetic Shake", "Luxury Master Suite Additions", "Storm Damage Recovery"],
    styleTendency: "Traditional mountain rustic with heavy timber accents, natural stone, and premium shake/slate aesthetics.",
    notableNeighborhoods: ["Wildcat Cliffs", "Highlands Country Club", "Cullasaja Club", "Mountaintop"],
    marketAuthorityAngle: "Highlands estates require commercial-grade flashing details and high-velocity wind ratings. We build to the standard the Plateau demands.",
    heroImage: "/media/wnc-town-overlook.jpg"
  },
  {
    slug: "cashiers-nc",
    name: "Cashiers",
    county: "Jackson County",
    state: "NC",
    elevation: "3,484 ft",
    description: "Cashiers sits in a temperate rainforest zone, demanding superior moisture management. Every roof assembly we build is engineered to handle 80+ inches of wind-driven rain, with attic ventilation matched to the fog and humidity, while maintaining the high-end rustic aesthetic of the plateau.",
    features: ["Design", "Engineered deck expansions", "Moisture-resistant materials", "Gutter optimization"],
    // 58 chars so the service differentiator survives the 60-char title guard.
    metaTitle: "Cashiers, NC Roofers — Roofs for Rain, Fog & Wooded Lots | Highlander",
    h1: "Cashiers, NC Roofing — Built for Rain, Fog and the Trees Around Your Home",
    metaDescription: `Cashiers, Lake Glenville and Sapphire roofing: moisture-proof underlayment, debris-ready gutters and Brava shake or slate. Licensed NC builder, ${LICENSE_NUMBER}.`,
    housingProfile: "Rustic luxury residences and expansive seasonal mountain estates across the Cashiers Plateau.",
    climateExposure: "Temperate rainforest conditions: Persistent moisture, 80+ inches of rain, and low-visibility fog that require advanced drainage.",
    localVibe: "Low-density mountain living on the plateau shared by Highlands and Cashiers, centered around natural waterfalls and lake communities like Lake Glenville.",
    constructionContext: "We specialize in deck expansions and view-optimization, replacing older outdoor spaces with engineered multi-level entertainment zones.",
    serviceDemandMix: ["Synthetic Slate Roofing", "Advanced Moisture Management", "Engineered Deck Expansions", "Gutter Optimization"],
    styleTendency: "Elevated rustic featuring bark siding, cedar shingles, and massive window walls for indoor-outdoor integration.",
    notableNeighborhoods: ["High Hampton", "Cedar Creek", "Lonesome Valley", "Chinquapin", "Lake Glenville"],
    marketAuthorityAngle: "In the Southeast's wettest high-elevation town, we treat every project as a complex water-management system rather than just a build.",
    heroImage: "/media/wnc-valley-fog-sunrise.jpg"
  },
  {
    slug: "franklin-nc",
    name: "Franklin",
    county: "Macon County",
    state: "NC",
    elevation: "2,119 ft",
    description: `Our hometown market. Based at ${FRANKLIN_STREET} in Franklin, Highlander serves family homes, valley farms, and ridge-top residences across Macon County.`,
    features: ["Franklin walk-in showroom", "Residential roofing", "Construction", "Family-owned since 2017"],
    // Site Fix Spec 17 Dec 2026, HL-03 (John): 55 chars; the subhead carries Macon County.
    metaTitle: `Franklin, NC Roofers | Repair & Replacement | Highlander`,
    h1: `Roofers in Franklin, NC`,
    heroSubhead: "Roof repair, replacement and metal roofing across Macon County",
    metaDescription: `Roof repair, replacement and standing seam metal in Franklin and Macon County. CertainTeed Landmark Pro, 6" gutters, written estimates. Call ${PHONE_DISPLAY}.`,
    housingProfile: "Traditional single-family homes, ridgetop residences, and historic valley farmhouses across Macon County.",
    climateExposure: "Challenging seasonal swings and high winds channeled through the Little Tennessee River Valley.",
    localVibe: "A stable, year-round community where local accountability, quality of work and family-business reliability are the primary priorities.",
    constructionContext: "We specialize in expanding primary residences — adding living space with garage apartments, master suites, or full interior kitchen and bath transformations.",
    serviceDemandMix: ["Dimensional Asphalt Shingle Roofing", "Residential Repairs", "Master Suite Additions", "Interior Renovations"],
    styleTendency: "Classic Appalachian styles, including craftsman bungalows and modern farmhouses built for local conditions.",
    notableNeighborhoods: ["Cartoogechaye", "Iotla", "Holly Springs", "Burningtown", "Otto"],
    marketAuthorityAngle: `Franklin is Highlander's home base, with a walk-in showroom at ${FRANKLIN_STREET} and roofing and construction service across Macon County.`,
    heroImage: "/media/wnc-aerial-neighborhood.jpg"
  },
  {
    slug: "sylva-nc",
    name: "Sylva",
    county: "Jackson County",
    state: "NC",
    elevation: "2,037 ft",
    description: "From historic downtown renovations to commercial maintenance programs, our Sylva operations serve as a critical hub for Jackson County's diverse roofing and construction needs.",
    features: ["Historic home expertise", "Commercial maintenance", "Jackson County hub", "Rental property service"],
    // 56 chars so the service differentiator survives the 60-char title guard.
    metaTitle: `Roofers in Sylva, NC — Showroom on ${SYLVA.streetAddress.replace(/^\d+\s+/, "")} | Highlander`,
    h1: "Roofers in Sylva, NC — Our Jackson County Showroom Is Right Here",
    metaDescription: `Sylva roofers with a showroom at ${SYLVA.streetAddress}. Roof repair, replacement and metal roofing for downtown homes, rentals and hillside houses.`,
    housingProfile: "Historic downtown homes, university rentals, and hillside residential properties across the Sylva valley.",
    climateExposure: "Heavy valley moisture, trapped fog, and persistent humidity that accelerate biological growth on aging roof systems.",
    localVibe: "A mix of vibrant historic downtown character and modern growth driven by commerce and university regionalism.",
    constructionContext: "We specialize in modernizing older downtown homes into open-concept floor plans while meticulously preserving historic exterior aesthetics.",
    serviceDemandMix: ["Commercial Roof Maintenance", "Algae-Resistant Systems", "Historic Home Renovations", "Commercial Roof Replacement"],
    styleTendency: "Historic preservation mixed with functional modern mountain design tailored for Jackson County's valleys.",
    notableNeighborhoods: ["Historic Downtown", "Tuckasegee River Corridor", "Cope Creek", "Fisher Creek", "Webster"],
    marketAuthorityAngle: "From Jackson County commercial centers to Main Street historic estates, we manage complex projects that balance modernization with preservation.",
    heroImage: "/media/wnc-ridge-elevation-home.jpg"
  },
  {
    slug: "bryson-city-nc",
    name: "Bryson City",
    county: "Swain County",
    state: "NC",
    elevation: "1,752 ft",
    description: "The gateway to the Smokies. We specialize in fast-turnaround roofing and deck expansions for vacation rental owners who need reliability between guest stays.",
    features: ["Vacation rental focus", "Fast turnaround work", "Smoky Mountain experts", "Deck safety upgrades"],
    metaTitle: "Bryson City, NC Roofing | Highlander Building Services",
    metaDescription: "Durable roofing and construction for Bryson City homes and vacation rentals. Specialized services for the gateway to the Smokies. Licensed & Insured.",
    housingProfile: "Log cabins, high-traffic vacation rentals, and traditional mountain bungalows.",
    climateExposure: "Sudden Smoky Mountain deluges and high humidity that require superior flashing at all wood-to-metal transitions.",
    localVibe: "Outdoor-centric tourism hub where property owners need low-maintenance materials that can withstand heavy seasonal usage.",
    constructionContext: "We specialize in porch repairs and deck expansions for short-term rental properties that must meet rigorous safety and durability standards.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Deck & Porch expansions", "Tree-Damage Repair", "Vacation Rental Maintenance"],
    styleTendency: "Classic Smoky Mountain log and timber styles emphasizing durability and natural finishes.",
    notableNeighborhoods: ["Alarka", "Deep Creek", "Lands Creek", "Fontana Lake area"],
    marketAuthorityAngle: "We understand that in Bryson City, your home is often your business. We complete major projects in the tight windows between guest stays.",
    heroImage: "/media/highlander-roof-green-log-home.jpg"
  },
  {
    slug: "waynesville-nc",
    name: "Waynesville",
    county: "Haywood County",
    state: "NC",
    elevation: "2,753 ft",
    description: "Serving Waynesville's historic districts and established Haywood County neighborhoods with expert roofing modernization and whole-home additions.",
    features: ["Historic district care", "Whole-home renovations", "Haywood County authority", "Structural modernization"],
    metaTitle: "Waynesville NC Roofing Contractor — Historic Homes & Re-roofs | Highlander",
    h1: "Waynesville, NC Roofing — From Historic Main Street to Lake Junaluska",
    metaDescription: "Re-roofs and repairs for Waynesville homes, from Main Street historic houses to Lake Junaluska. CertainTeed ShingleMaster PREMIER crews from our Sylva showroom.",
    housingProfile: "Historic district estates, mid-century residential neighborhoods, and newer hillside builds in Haywood County.",
    climateExposure: "Regular freeze-thaw cycles and winter snow accumulation that test attic ventilation and older roof deck integrity.",
    localVibe: "One of WNC's most established residential markets, featuring deep historic roots and a growing modern residential base.",
    constructionContext: "We specialize in home additions and structural modernization for Waynesville properties that need modern efficiency without losing character.",
    serviceDemandMix: ["Historic Roof Restoration", "Hillside Home Additions", "Attic Ventilation Correction", "Standing Seam Metal"],
    styleTendency: "Elegant historic home design (Queen Anne, Colonial) transitioning into contemporary mountain modern styles.",
    notableNeighborhoods: ["Main Street Historic District", "Frog Level", "Pigeon Street", "Hyatt Creek", "Lake Junaluska"],
    marketAuthorityAngle: "Haywood County projects require a balance of technical modernization and visual sensitivity. We protect Waynesville's historic integrity.",
    heroImage: "/media/highlander-roof-charcoal-mountains.jpg"
  },
  {
    slug: "cullowhee-nc",
    name: "Cullowhee",
    county: "Jackson County",
    state: "NC",
    elevation: "2,100 ft",
    description: "Home to WCU, our Cullowhee services prioritize fast, budget-conscious solutions for student housing, local staff residences, and multi-unit rental assets.",
    features: ["Student housing timing", "Rental property repairs", "Budget-conscious plans", "Reliable maintenance"],
    metaTitle: "Cullowhee, NC Roofing | Highlander Building Services",
    metaDescription: "Reliable roofing and construction for Cullowhee student housing and residential properties. Fast response for WCU area landlords. Licensed & Insured.",
    housingProfile: "Multi-unit rentals, student housing, and faculty residences near WCU.",
    climateExposure: "Heavy valley fog and humidity typical of the Tuckasegee basin that accelerate biological growth.",
    localVibe: "A university-centric community where property maintenance windows are often tied to the academic calendar transitions.",
    constructionContext: "We focus on maximizing rental occupancy by updating older housing stock near the university with modern decks and master-suite expansions.",
    serviceDemandMix: ["Rental Roof Repairs", "Deck Safety Inspections", "Exterior Siding Updates", "Algae-Resistant Shingles"],
    styleTendency: "Functional residential and multi-unit home design prioritizing longevity, value, and tenant safety.",
    notableNeighborhoods: ["WCU Campus Area", "Old Cullowhee Road", "Caney Fork", "Speedwell"],
    marketAuthorityAngle: "We understand Cullowhee's academic rhythm. We coordinate with Jackson County property managers to ensure projects finish before the semester starts.",
    heroImage: "/media/wnc-metal-standing-seam.jpg"
  },
  {
    slug: "dillsboro-nc",
    name: "Dillsboro",
    county: "Jackson County",
    state: "NC",
    elevation: "2,041 ft",
    description: "A historic village where precision matters. We provide preservation-sensitive roofing and construction for Dillsboro's unique cottages and tourism properties.",
    features: ["Historic village care", "Precision flashing", "Tourism-ready cleanup", "Mountain cottage charm"],
    metaTitle: "Dillsboro, NC Roofing | Highlander Building Services",
    metaDescription: "Preservation-sensitive roofing and construction for Dillsboro. Expert care for historic mountain cottages and village properties. Licensed & Insured.",
    housingProfile: "Historic village cottages, artisan shops, and riverfront residences in Dillsboro.",
    climateExposure: "River-proximate moisture and valley fog that demand algae-resistant materials and precise flashing.",
    localVibe: "A walkable, historic artisan community where the aesthetic impact of every project is carefully considered by neighbors and visitors.",
    constructionContext: "We specialize in preservation-focused renovations and small-scale additions that integrate with 100-year-old mountain home design.",
    serviceDemandMix: ["Designer Shingle Systems", "Artisan Porch Detailing", "Historic Exterior Repairs"],
    styleTendency: "Quaint Appalachian village style with a focus on charm, historic accuracy, and river-resistant structural details.",
    notableNeighborhoods: ["Historic Village Center", "Tuckasegee Riverfront", "Monteith Park area"],
    marketAuthorityAngle: "Dillsboro is a destination. We keep our job sites tourism-ready and our craftsmanship village-compliant to protect Dillsboro's unique mountain character.",
    heroImage: "/media/wnc-cedar-slate-roof.jpg"
  },
  {
    // H3 (15 Sep 2026 SEO spec): the owner confirmed crews do not sell into this
    // market. 0 clicks on 2,452 / 626 impressions, an hour-plus from either
    // showroom. The page stays reachable (noindex,follow) so existing links and
    // redirects still resolve, but it leaves the sitemap and stops diluting the
    // local signal for the towns we do sell in.
    indexable: false,
    slug: "asheville-nc",
    name: "Asheville",
    county: "Buncombe County",
    state: "NC",
    elevation: "2,134 ft",
    description: "From historic Biltmore Forest estates to modern design masterpieces on Town Mountain, we provide Asheville with the highest standard of roofing and construction.",
    features: ["Historic preservation", "Modern mountain design", "Biltmore area experts", "Luxury master suites"],
    metaTitle: "Roofing Contractor in Asheville, NC | Highlander",
    metaDescription: "Premium roofing and construction for Asheville's historic districts and modern mountain homes. Licensed GC, master-class craftsmanship. Licensed & Insured.",
    housingProfile: "A mix of historic urban estates, luxury ridgetop moderns, and established suburban neighborhoods.",
    climateExposure: "High UV intensity on ridgetops and localized wind tunneling between mountain gaps that test standard shingle adhesion.",
    localVibe: "A world-class arts and design hub where homeowners value both high-performance engineering and visual design excellence.",
    constructionContext: "We specialize in 'mountain modern' additions and luxury kitchen/bath transformations that integrate with Asheville's unique design landscape.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Brava Synthetic Slate", "Luxury Additions", "Modern Renovations"],
    styleTendency: "Eclectic mix of Tudor, Craftsman, and ultra-modern mountain home design featuring glass and steel.",
    notableNeighborhoods: ["Biltmore Forest", "Town Mountain", "Montford", "Grove Park", "Kenilworth"],
    marketAuthorityAngle: "Asheville projects demand a higher level of design sensitivity and structural precision. We build for the city's most discerning homeowners.",
    heroImage: "/media/wnc-storm-clouds-ridge.jpg"
  },
  {
    // H3 (15 Sep 2026 SEO spec): the owner confirmed crews do not sell into this
    // market. 0 clicks on 2,452 / 626 impressions, an hour-plus from either
    // showroom. The page stays reachable (noindex,follow) so existing links and
    // redirects still resolve, but it leaves the sitemap and stops diluting the
    // local signal for the towns we do sell in.
    indexable: false,
    slug: "hendersonville-nc",
    name: "Hendersonville",
    county: "Henderson County",
    state: "NC",
    elevation: "2,152 ft",
    description: "Serving Hendersonville's historic Main Street district and established plateau neighborhoods with high-reliability roofing and residential additions.",
    features: ["Retirement community focus", "Historic district care", "Reliable maintenance", "Deck safety upgrades"],
    metaTitle: "Roofing Contractor in Hendersonville, NC | Highlander",
    metaDescription: "Professional roofing and construction for Hendersonville's historic and residential properties. Specialized in longevity and reliability. Licensed & Insured.",
    housingProfile: "Historic downtown residences, expansive retirement communities, and newer multi-generational family developments.",
    climateExposure: "Regular thermal cycling and summer hail potential that require Class 4 impact-rated shingle recommendations.",
    localVibe: "A stable, established community that values long-term property maintenance and traditional craftsman reliability.",
    constructionContext: "We focus on age-in-place modifications and exterior updates that ensure long-term home accessibility and durability.",
    serviceDemandMix: ["Impact-Resistant Shingles", "Exterior Siding Updates", "Deck Safety Repairs", "Residential Replacements"],
    styleTendency: "Classic Southern Appalachian styles including brick ranch, colonial revival, and modern craftsman.",
    notableNeighborhoods: ["Druid Hills", "Laurel Park", "Champion Hills", "Flat Rock area"],
    marketAuthorityAngle: "Hendersonville homeowners value longevity. We specify systems and build additions that are designed to last for decades, not just years.",
    heroImage: "/media/wnc-dimensional-shingle-roof.jpg"
  },
  {
    slug: "brevard-nc",
    name: "Brevard",
    county: "Transylvania County",
    state: "NC",
    elevation: "2,231 ft",
    description: "The gateway to Pisgah Forest. We specialize in moisture-resistant roofing and outdoor living expansions for Brevard's active, outdoor-centric homeowners.",
    features: ["Moisture management", "Outdoor living focus", "Pisgah area experts", "Gutter optimization"],
    metaTitle: "Brevard, NC Roofing | Highlander Building Services",
    metaDescription: "Expert roofing and construction for Brevard and the Land of Waterfalls. Specialized in moisture management and outdoor living. Licensed & Insured.",
    housingProfile: "Traditional mountain bungalows, outdoor-centric residential neighborhoods, and ridgetop retreats near Pisgah.",
    climateExposure: "Persistent humidity and record-setting rainfall that require double-underlayment and oversized gutter systems.",
    localVibe: "A vibrant, outdoor-focused community where homes are expected to integrate seamlessly with the natural environment.",
    constructionContext: "We specialize in deck expansions and 'mudroom' additions that help homeowners transition from the trails to the home.",
    serviceDemandMix: ["Advanced Gutter Systems", "Synthetic Shake Roofing", "Deck & Porch Additions", "Siding Modernization"],
    styleTendency: "Rustic modern and traditional mountain cottage styles emphasizing wood, stone, and natural finishes.",
    notableNeighborhoods: ["Deerwoode", "Straus Park", "Connestee Falls", "Sherwood Forest"],
    marketAuthorityAngle: "In the Land of Waterfalls, we treat every project as an exercise in precision moisture management. We build to stay dry in the rainiest county in NC.",
    heroImage: "/media/wnc-town-overlook.jpg"
  },
  {
    slug: "murphy-nc",
    name: "Murphy",
    county: "Cherokee County",
    state: "NC",
    elevation: "1,604 ft",
    description: "Serving the far west with reliable roofing and construction. We focus on durability and local accountability for Murphy's growing residential market.",
    features: ["Local crew presence", "Fast turnaround", "Residential specialists", "Vacation home care"],
    metaTitle: "Murphy, NC Roofing — Homes, Rentals & Hiwassee Lake Houses | Highlander",
    h1: "Murphy, NC Roofing — From Town Center to Hiwassee Lake",
    metaDescription: "Roof repair, replacement and metal roofing in Murphy and Cherokee County, from town center to Hiwassee Dam and Bear Paw. Written estimates; permits handled.",
    housingProfile: "Traditional family homes, retirement retreats, and high-traffic vacation rentals.",
    climateExposure: "Heavy seasonal humidity and wind-driven rain that require high-quality underlayment and precise flashing details.",
    localVibe: "A friendly, community-oriented hub where local reliability and straight-forward pricing are the top priorities.",
    constructionContext: "We focus on whole-home exterior updates and deck expansions that add value to both primary and seasonal residences.",
    serviceDemandMix: ["Dimensional Shingle Systems", "Deck Repairs", "Siding Replacement", "Storm Damage Mitigation"],
    styleTendency: "Functional mountain residential and classic ranch styles built for durability and ease of maintenance.",
    notableNeighborhoods: ["Bear Paw", "Hiwassee Dam area", "Hanging Dog", "Murphy Town Center"],
    marketAuthorityAngle: "Murphy is where we offer Western North Carolina's most dependable local service. We're your neighbors, building for your long-term value.",
    heroImage: "/media/wnc-valley-fog-sunrise.jpg"
  },
  {
    slug: "hayesville-nc",
    name: "Hayesville",
    county: "Clay County",
    state: "NC",
    elevation: "1,893 ft",
    description: "Serving Clay County and the Lake Chatuge area with premium roofing and lakefront residential construction. We build for longevity and lake-life durability.",
    features: ["Lake Chatuge experts", "Clay County focus", "Lakefront construction", "Durable roof systems"],
    metaTitle: "Hayesville, NC Roofing & Lakefront Decks — Lake Chatuge | Highlander",
    h1: "Hayesville, NC Roofing and Lakefront Building on Lake Chatuge",
    metaDescription: "Roofing, decks and outdoor kitchens for Hayesville and Lake Chatuge homes, built for lake humidity and wind across the water. Clay County permits handled.",
    housingProfile: "Lakefront vacation homes, rural residential properties, and retirement retreats.",
    climateExposure: "Lake-effect humidity and seasonal wind patterns across the Chatuge basin.",
    localVibe: "A relaxed, water-centric mountain community where homes are built for both recreation and long-term value.",
    constructionContext: "We specialize in lakefront deck expansions and 'outdoor kitchens' that maximize the Hayesville lifestyle.",
    serviceDemandMix: ["Standing Seam Metal", "Luxury Decking", "Exterior Modernization", "Residential Replacement"],
    styleTendency: "Lakefront Rustic and Traditional Mountain styles emphasizing views and outdoor living.",
    notableNeighborhoods: ["Lake Chatuge", "Tusquittee", "Shooting Creek", "Hayesville Center"],
    marketAuthorityAngle: "Hayesville homes are for living. We build systems that protect your investment so you can focus on the lake.",
    heroImage: "/media/wnc-aerial-neighborhood.jpg"
  },
  {
    slug: "scaly-mountain-nc",
    name: "Scaly Mountain",
    county: "Macon County",
    state: "NC",
    elevation: "3,700 ft",
    description: "Scaly Mountain sits between Franklin and Highlands at roughly 3,700 feet — real elevation, real wind, real freeze-thaw. We serve full-time residents and cabin owners with roofing and exterior work built for the ridge.",
    features: ["High-elevation systems", "Cabin roof repair", "Metal roofing focus", "Storm response"],
    metaTitle: "Scaly Mountain, NC Roofing | Highlander Building Services",
    metaDescription: "Highlander serves Scaly Mountain, NC with roofing, repair, replacement, metal roofing, gutters, skylights, and construction for high-elevation homes.",
    housingProfile: "Ridgetop cabins, four-season mountain homes, and small full-time residences along NC-106 between Franklin and Highlands.",
    climateExposure: "High-elevation exposure with heavy wind, ice loading, and rapid freeze-thaw cycles that punish underlayment, flashing, and fastener choices.",
    localVibe: "A tight-knit ridge community of full-time residents and long-term second-home owners who value crews that know the road up and back.",
    constructionContext: "We focus on tightening the building envelope — better flashing at wall-to-roof transitions, upgraded underlayment, and porch and deck rebuilds sized for wind and snow load.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Ridge Cabin Roof Repair", "Ice-and-Water Shield Upgrades", "Deck & Porch Rebuilds"],
    styleTendency: "Traditional mountain cabin and timber-frame styles with metal or synthetic shake roofs suited to ridge exposure.",
    notableNeighborhoods: ["Scaly Mountain Village", "Blue Valley", "Osage Mountain", "NC-106 corridor"],
    marketAuthorityAngle: "Scaly Mountain sits closer to our Franklin base than most Plateau addresses, so response times are short and our crews already know the elevation-specific installation details.",
    heroImage: "/media/wnc-ridge-elevation-home.jpg"
  },
  {
    slug: "otto-nc",
    name: "Otto",
    county: "Macon County",
    state: "NC",
    elevation: "2,050 ft",
    description: "Otto is a Little Tennessee valley community just south of Franklin — family homes, hillside builds, and small farms that need roofing and construction work grounded in Macon County reality.",
    features: ["Near the Franklin showroom", "Family home focus", "Roof repair & replacement", "Design and additions"],
    metaTitle: "Roofing & Construction in Otto, NC | Highlander",
    metaDescription: "Roofing and construction in Otto, NC from Highlander’s nearby Franklin showroom, including repair, replacement, metal roofing and gutters.",
    housingProfile: "Valley family homes, hillside residences, and rural properties along the US-441 corridor south of Franklin.",
    climateExposure: "Valley moisture and wind funneling through the Little Tennessee corridor that stress ridge caps, valleys, and gutter capacity.",
    localVibe: "A quiet valley community where homeowners want honest scoping and a real local phone number, not a franchise routing service.",
    constructionContext: "We support Otto with roof replacements, primary-residence repairs, garage and mudroom additions, and design work that carries into build.",
    serviceDemandMix: ["Dimensional Asphalt Roofing", "Roof Repair", "Gutter Installation", "Home Additions"],
    styleTendency: "Traditional Appalachian farmhouse and craftsman styles with asphalt or metal roofing suited to valley conditions.",
    notableNeighborhoods: ["Coweeta", "Tessentee", "Otto Community", "US-441 corridor"],
    marketAuthorityAngle: `Otto is close to our Franklin showroom at ${FRANKLIN_STREET}, giving Macon County homeowners a nearby place to meet the Highlander team.`,
    heroImage: "/media/highlander-roof-green-log-home.jpg"
  },
  {
    slug: "lake-glenville-nc",
    name: "Lake Glenville",
    county: "Jackson County",
    state: "NC",
    elevation: "3,494 ft",
    description: "Lake Glenville — often referred to as Glenville, NC — is the highest major lake east of the Mississippi. Steep lots, premium lake homes, and Plateau rainfall drive every roofing and exterior decision here.",
    features: ["Lakefront specialists", "Standing seam metal", "Gutter capacity upgrades", "Design & construction"],
    metaTitle: "Glenville Roofing Company | Lake Glenville, NC | Highlander",
    h1: "Glenville Roofing Company — Lake Glenville, NC",
    metaDescription: `Glenville roofing company for Lake Glenville, NC: Brava synthetic shake, standing seam metal and repairs. Free written estimate. Call ${PHONE_DISPLAY}.`,
    housingProfile: "Lakefront estates, steep-lot cabins, and long-term second-home properties around Lake Glenville and the Highway 107 corridor.",
    climateExposure: "Plateau elevation with 70+ inches of rainfall, persistent fog, and ice loading that demand oversized drainage and high-temperature underlayment.",
    localVibe: "A quiet, high-end lake community where owners plan projects around the summer season and expect crews who protect landscaping, docks, and driveways.",
    constructionContext: "We handle lakefront roof replacements, deck and screened-porch rebuilds, in-house design work, and additions that respect steep-lot access.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Gutter Capacity Upgrades", "Deck & Porch Rebuilds", "Home Additions & Design"],
    styleTendency: "Elevated rustic and timber-frame lake homes with metal or synthetic shake roofs and heavy stone accents.",
    notableNeighborhoods: ["Trillium", "Norton", "Pines at Lake Glenville", "Highway 107 corridor"],
    marketAuthorityAngle: "At 3,500 feet on the highest major lake east of the Mississippi, roofing and gutter design are moisture-management problems first. We build every Lake Glenville project accordingly.",
    heroImage: "/media/highlander-brava-glenville-aerial.jpg",
    heroAlt: "Aerial view of the Brava synthetic cedar shake re-roof Highlander installed in Glenville's Stillpoint community"
  },
  {
    slug: "lake-toxaway-nc",
    name: "Lake Toxaway",
    county: "Transylvania County",
    state: "NC",
    elevation: "3,010 ft",
    description: "Lake Toxaway is the largest private lake in North Carolina and one of Transylvania County's most established estate communities. Homes here are built for view, water, and long-term ownership.",
    features: ["Estate lake homes", "Premium metal & synthetic", "In-house design", "Outdoor living"],
    metaTitle: "Lake Toxaway Roofing — Standing Seam & Shake for Lake Homes | Highlander",
    h1: "Lake Toxaway, NC Roofing for Lake Homes — Metal, Brava Shake & Additions",
    metaDescription: "Roof replacement, metal roof maintenance and additions for Lake Toxaway estates. Standing seam and Brava synthetic shake, built to work with your designer.",
    housingProfile: "Established lakefront estates, timber-frame lodges, and long-tenured second homes around North Carolina's largest private lake.",
    climateExposure: "High rainfall totals, lake-generated humidity, and localized wind events that make oversized drainage and premium flashing standard, not optional.",
    localVibe: "A discreet estate community where craftsmanship, jobsite discipline, and landscape protection matter as much as the roof itself.",
    constructionContext: "We support Lake Toxaway with roof replacements, screened-porch and outdoor-kitchen additions, and design-then-build work coordinated with the homeowner's design team.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Brava Synthetic Systems", "Outdoor Living & Screened Porches", "Home Additions & Design"],
    styleTendency: "Estate lake-lodge style with heavy timber, stone chimneys, and standing-seam or synthetic shake roofs.",
    notableNeighborhoods: ["Lake Toxaway Estates", "Cardinal Drive area", "West Club Boulevard", "Toxaway Falls"],
    marketAuthorityAngle: "Lake Toxaway estates deserve a builder who treats every project as a long-term asset, not a job. Our specifications and jobsite standards are scaled accordingly.",
    heroImage: "/media/wnc-metal-standing-seam.jpg"
  },
  {
    slug: "sapphire-nc",
    name: "Sapphire",
    county: "Jackson County",
    state: "NC",
    elevation: "3,376 ft",
    description: "Sapphire and the Sapphire Valley resort area sit on the eastern edge of the Highlands-Cashiers Plateau. Elevation, rainfall, and wooded lots make roofing and moisture management the primary discipline here.",
    features: ["Plateau weather planning", "Metal & synthetic roofing", "Skylights & gutters", "Design and construction"],
    metaTitle: "Sapphire, NC Roofing | Highlander Building Services",
    metaDescription: "Roofing and construction in Sapphire, NC for Plateau homes, including roof repair, metal roofing, skylights, gutters and outdoor living.",
    housingProfile: "Resort-community homes, private-club residences, and second homes across Sapphire Valley and the surrounding Plateau ridges.",
    climateExposure: "Plateau elevation with heavy rain, ice loading, and wooded-lot moisture that demands algae-resistant materials, proper ventilation, and oversized gutters.",
    localVibe: "A quiet resort community where owners expect protected landscaping, clean sequencing, and specifications sized for high-elevation exposure.",
    constructionContext: "We support Sapphire homeowners with standing-seam and synthetic roof systems, skylight replacements, gutter capacity upgrades, and outdoor living additions.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Brava Synthetic Systems", "Skylight Replacement", "Outdoor Living Additions"],
    styleTendency: "Traditional Plateau rustic mixed with modern-mountain interpretations — timber, stone, and standing-seam metal.",
    notableNeighborhoods: ["Sapphire Valley", "Burlingame", "Wade Hampton area", "Highway 64 corridor"],
    marketAuthorityAngle: "Sapphire sits at Plateau elevation with Plateau rainfall. We build roof and exterior systems specified for the same conditions we handle in Highlands and Cashiers.",
    heroImage: "/media/wnc-cedar-slate-roof.jpg"
  },
  {
    slug: "cherokee-nc",
    name: "Cherokee",
    county: "Swain County",
    state: "NC",
    elevation: "2,001 ft",
    description: "Cherokee, NC — the Qualla Boundary and surrounding Swain County corridor — combines full-time family homes, riverfront residences, and high-use tourism properties along the Oconaluftee River.",
    features: ["River-valley moisture", "Metal roofing focus", "Rental-property fit", "Fast turnaround"],
    metaTitle: "Cherokee, NC Roofing | Highlander Building Services",
    metaDescription: "Highlander serves Cherokee, NC with roofing, repair, replacement, metal roofing, gutters, and construction for Swain County river-valley homes.",
    housingProfile: "Family homes, riverfront residences, and short-term-rental properties throughout the Qualla Boundary and Swain County corridor.",
    climateExposure: "Oconaluftee river-valley humidity, sudden Smoky Mountain rainfall, and biological growth pressure on aging roof systems.",
    localVibe: "A tourism-driven corridor where owners of full-time homes and rental properties both need reliable local service and honest scoping.",
    constructionContext: "We handle roof repairs, roof replacements, gutter and downspout work, deck and porch repair, and exterior improvements sized to the river-valley conditions.",
    serviceDemandMix: ["Standing Seam Metal Roofing", "Roof Repair", "Gutter Installation", "Deck & Porch Repair"],
    styleTendency: "Traditional mountain and river-valley home design with metal or algae-resistant asphalt roofing.",
    notableNeighborhoods: ["Big Cove", "Painttown", "Wolfetown", "Yellowhill", "Oconaluftee River corridor"],
    marketAuthorityAngle: "Cherokee homeowners and property owners deserve a real Western NC contractor — locally accountable, honest about scope, and equipped for river-valley conditions.",
    heroImage: "/media/wnc-storm-clouds-ridge.jpg"
  },
  // ── Added Nov 19 2026 (John's 404 fix guide, HL-035, HL-049, HL-050, HL-051).
  // Elevations and geography from public sources (Wikipedia / USGS GNIS).
  // No Highlander job is claimed in these towns; the pages show the nearest
  // real project, labelled with its true town.
  {
    slug: "maggie-valley-nc",
    name: "Maggie Valley",
    county: "Haywood County",
    state: "NC",
    elevation: "2,792 ft",
    description: "Roof repair, roof replacement, gutters and construction for Maggie Valley cabins, vacation rentals and mountain homes in Haywood County.",
    features: ["Cabin and rental roofs", "Snow and wind detailing", "Steep-driveway access planning", "Second-home check-ins"],
    metaTitle: "Roofing & Construction in Maggie Valley, NC | Highlander",
    metaDescription: "Roofing, gutters and home construction in Maggie Valley, NC. Highlander repairs and replaces roofs on cabins and mountain homes. Written estimates.",
    housingProfile: "Cabins, vacation rentals and second homes along Soco Road and up the slopes above the valley floor, many reached by steep, narrow drives.",
    climateExposure: "Snow and wind that build with elevation, especially on the slopes up toward Cataloochee Ski Area, plus freeze-thaw cycles through the winter.",
    localVibe: "A Haywood County mountain resort town on US-19 where many homes are rentals or second homes, so roof problems are often found by a guest or a property manager rather than the owner.",
    constructionContext: "Work here is planned around access and occupancy: steep driveways shape how materials arrive, and rental calendars shape when crews can be on site.",
    serviceDemandMix: ["Cabin Roof Replacement", "Leak Repair on Rentals", "Metal Roofing", "Gutters and Guards"],
    styleTendency: "Log and timber-frame cabins, A-frames and chalet-style homes alongside conventional mountain houses.",
    notableNeighborhoods: ["Soco Road (US-19)", "Jonathan Creek", "Cataloochee Ski Area slopes", "Campbell Creek"],
    marketAuthorityAngle: "In Maggie Valley the owner is often away. We document what we find with photos and put the scope and price in writing before anything is done.",
    heroImage: "/media/highlander-roof-green-log-home.jpg",
  },
  {
    slug: "whittier-nc",
    name: "Whittier",
    county: "Jackson County",
    state: "NC",
    elevation: "1,926 ft",
    description: "Roof repair, roof replacement, gutters and home building in Whittier, the Tuckasegee River community between Sylva, Bryson City and Cherokee.",
    features: ["Riverside moisture detailing", "Farmhouse and metal roofs", "Rural property access", "Sylva showroom nearby"],
    metaTitle: "Roofing & Construction in Whittier, NC | Highlander",
    metaDescription: "Roof repair, roof replacement, gutters and home building in Whittier, NC, between Sylva and Bryson City. Local Highlander crews and written estimates.",
    housingProfile: "Rural homes, older farmhouses and riverside properties spread along the Tuckasegee River valley in Jackson and Swain counties.",
    climateExposure: "River-valley humidity and fog that keep shaded roofs damp, with moss and algae growth on north-facing slopes near the water.",
    localVibe: "A small, unincorporated river community between Sylva, Bryson City and Cherokee, where homes sit on larger lots and older roofs are common.",
    constructionContext: "Many Whittier projects involve older farmhouses and outbuildings, where an old metal or shingle roof, the deck under it and the porches around it are looked at together.",
    serviceDemandMix: ["Old Metal Roof Replacement", "Leak Repair", "Moss-Resistant Shingles", "Home Additions"],
    styleTendency: "Traditional farmhouses, ranch homes and riverside cabins with long, simple rooflines and porches.",
    notableNeighborhoods: ["Tuckasegee River valley", "US-74 corridor", "Toward Cherokee", "Toward Bryson City"],
    marketAuthorityAngle: "Whittier sits between our Sylva showroom and Bryson City, so it is part of the area our Sylva-based crews already cover.",
    heroImage: "/media/highlander-roof-charcoal-mountains.jpg",
  },
  {
    slug: "tuckasegee-nc",
    name: "Tuckasegee",
    county: "Jackson County",
    state: "NC",
    elevation: "2,165 ft",
    description: "Roofing, gutters and construction for Tuckasegee homes along NC-107, between Cullowhee and Lake Glenville in Jackson County.",
    features: ["Heavy tree-cover roofs", "Limb-damage repairs", "Remote-home access", "Decks and outdoor living"],
    metaTitle: "Roofing & Construction in Tuckasegee, NC | Highlander",
    metaDescription: "Roofing, gutters and construction in Tuckasegee, NC, near Lake Glenville and Cullowhee. Local Highlander crews for mountain homes. Written estimates.",
    housingProfile: "Rural and mountain homes along NC-107 and NC-281, many on wooded lots and some at the end of long, steep drives.",
    climateExposure: "Heavy tree cover that drops limbs and leaves on roofs, keeps them shaded and damp, and fills gutters every fall.",
    localVibe: "An unincorporated valley community in the middle of Jackson County, on the road between Cullowhee and Lake Glenville.",
    constructionContext: "Tuckasegee projects often combine roof and gutter work with deck and porch repairs, since the same moisture and tree cover wear on all of them.",
    serviceDemandMix: ["Storm and Limb Damage Repair", "Seamless Gutters and Guards", "Roof Replacement", "Decks and Porches"],
    styleTendency: "Mountain homes and cabins on wooded lots, with decks and porches facing the valley.",
    notableNeighborhoods: ["NC-107 corridor", "NC-281", "Tuckasegee River valley", "Toward Lake Glenville"],
    marketAuthorityAngle: "Tuckasegee sits between Cullowhee and Lake Glenville, both towns our Sylva-based crews already work in.",
    heroImage: "/media/highlander-roof-green-log-home.jpg",
  },
  {
    slug: "clyde-nc",
    name: "Clyde",
    county: "Haywood County",
    state: "NC",
    elevation: "2,539 ft",
    description: "Seamless gutters, roof repair and roof replacement for Clyde homes on the Pigeon River, between Waynesville and Canton in Haywood County.",
    features: ["Seamless gutters first", "Drainage away from foundations", "Roof repair and replacement", "Gutter guards"],
    metaTitle: "Roofing & Gutters in Clyde, NC | Highlander",
    metaDescription: "Seamless gutters, roof repair and roof replacement in Clyde, NC, between Waynesville and Canton. Local Highlander crews and written estimates first.",
    housingProfile: "Single-family homes in town and along the Pigeon River valley, with older houses on the slopes above it.",
    climateExposure: "Heavy rain that runs off steep roofs and slopes toward the river, which makes gutters, downspouts and drainage away from the house the first line of defense.",
    localVibe: "A small Haywood County town on the Pigeon River between Waynesville and Canton, first organized as a township in 1877.",
    constructionContext: "In Clyde we usually start with water: gutters sized for the roof, downspouts routed away from foundations, then the roof repairs that overflowing gutters often hide.",
    serviceDemandMix: ["Seamless Gutters", "Gutter Guards", "Roof Leak Repair", "Roof Replacement"],
    styleTendency: "Traditional single-family homes, ranches and older two-story houses with porches.",
    notableNeighborhoods: ["Pigeon River valley", "US-19/23 corridor", "Hyder Mountain", "Toward Canton"],
    marketAuthorityAngle: "Clyde sits between Waynesville and Canton. Water management comes first here, which is why this page leads with gutters.",
    heroImage: "/media/highlander-roof-charcoal-mountains.jpg",
  },
  {
    slug: "canton-nc",
    name: "Canton",
    county: "Haywood County",
    state: "NC",
    elevation: "2,631 ft",
    description: "Seamless gutters, roof repair and roof replacement for Canton homes on the Pigeon River, built to move heavy rain away from the house.",
    features: ["Heavy-rain drainage", "Seamless gutters and guards", "Storm repair documentation", "Roof and gutter projects together"],
    metaTitle: "Roofing & Gutters in Canton, NC | Highlander",
    metaDescription: "Seamless gutters, roof repair and roof replacement in Canton, NC. Highlander helps Haywood County homes handle heavy rain, with written estimates.",
    housingProfile: "Mill-era houses near downtown, neighborhoods along the Pigeon River and newer homes on the hillsides around the town.",
    climateExposure: "Heavy rain events: the Pigeon River flooded Canton during Tropical Storms Frances and Ivan in 2004, Fred in 2021 and Helene in 2024, so drainage around the house matters here.",
    localVibe: "The second-largest town in Haywood County, on the Pigeon River about 17 miles west of Asheville, and a long-time mill town.",
    constructionContext: "Canton projects often pair gutters and downspouts with roof work, and after storms we document damage with photos and a written scope for the insurance conversation.",
    serviceDemandMix: ["Seamless Gutters", "Storm Damage Repair", "Roof Replacement", "Gutter Guards"],
    styleTendency: "Mill-era bungalows and two-story homes near downtown, with ranch and newer homes on the surrounding slopes.",
    notableNeighborhoods: ["Downtown Canton", "Pigeon River corridor", "Beaverdam", "Bethel"],
    marketAuthorityAngle: "Canton has seen serious flooding. We keep the focus practical: move water off the roof and away from the house, and document storm damage clearly.",
    heroImage: "/media/highlander-roof-charcoal-mountains.jpg",
  },
];

/**
 * Towns with their own page. The five small towns merged on 30 Nov 2026
 * (src/data/seo-consolidation.ts) are left out, so no list, card or link can
 * point at a redirected URL; they are named in their parent page's
 * "Areas we cover" line instead.
 */
export const towns: TownData[] = allTowns.filter((t) => !MERGED_TOWN_SLUGS.has(t.slug));

/** Lookup across every town, merged ones included (pages redirect merged slugs themselves). */
export const getTownBySlug = (slug: string) => allTowns.find(t => t.slug === slug);
