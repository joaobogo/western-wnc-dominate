import type { Subtopic } from "@/components/service/ServiceSubtopics";

/**
 * Sub-topics each division page must answer, one entry per old flat URL that
 * now redirects into it (T16, 15 Sep 2026 SEO spec, Appendix A).
 *
 * Copy rule: describe the work and the decision. No prices, no counts, no
 * response-time promises — those live in src/data/business.ts and on the cost
 * page, and anything we cannot stand behind in writing does not belong here.
 */
export const gutterSubtopics: Subtopic[] = [
  {
    title: "Seamless gutter installation",
    body:
      "We roll K-style aluminium on site, so a run has no seam between the corner and the downspout. Fewer joints is the whole point: on a mountain roof the joints are where a gutter eventually separates and drips behind the fascia.",
    points: [
      "6-inch K-style aluminum, rolled to the length of the run",
      "Hidden hangers screwed into the rafter tail, not spiked into fascia",
      "Pitch set to the downspout so the trough drains instead of holding water",
    ],
  },
  {
    title: "Why we install 6-inch, not 5-inch",
    body:
      "A 6-inch trough carries substantially more water than a 5-inch and pairs with a larger downspout. Steep pitches, long runs, and valleys that dump two roof planes into one gutter all push the sizing up, and the Highlands plateau is one of the wettest places in the eastern United States. That is why we install 6-inch K-style gutters and size the downspouts and outlets from the roof area draining into each run.",
    points: [
      "Roof area, pitch and valley count decide the profile",
      "Downspout count and outlet size matter as much as trough width",
      "Oversized outlets where a valley discharges into the run",
    ],
  },
  {
    title: "Gutter guards and leaf guards",
    body:
      "On a wooded lot the question is not leaves, it is pine needles. Micro-mesh screens keep needles out of the trough but need a surface that sheds them; reverse-curve systems shed heavier debris but behave differently in hard, wind-driven rain. We fit the type to the tree cover and the roof pitch above it, and we say when a guard is not worth it.",
    points: [
      "Micro-mesh and reverse-curve gutter protection systems",
      "Retrofit to existing gutters where the trough and hangers are sound",
      "Valley and inside-corner detailing, where most guard failures start",
    ],
  },
  {
    title: "Gutters under a standing seam metal roof",
    body:
      "Snow and ice slide off standing seam metal, and a gutter in that path takes the load. When the roof is metal we plan the eave with it: hangers set closer where ice and snow load the edge, the gutter placed so a slide clears it, and snow guards on the roof where a slide would land on a walkway or deck.",
    points: [
      "Eave and gutter detailed together with the metal roof",
      "Closer hanger spacing where ice and snow load the eaves",
      "Snow guards where needed to control snow slide over walkways",
    ],
  },
  {
    title: "Gutter repair and re-hanging",
    body:
      "Not every gutter needs replacing. Spikes pulling out of soft fascia, a run that has lost its pitch, a separated seam at a corner, or a downspout that was never tied into anything are all repairs. We tell you which one you are looking at during the inspection instead of quoting a replacement by default.",
    points: [
      "Re-hanging on hidden hangers and re-pitching to the outlet",
      "Seam, corner and end-cap resealing; fascia and rafter-tail repair",
      "Downspout replacement, re-routing and extension",
    ],
  },
  {
    title: "Drainage away from the house",
    body:
      "A gutter only helps if the water it collects leaves the foundation. On a sloped lot that usually means burying the discharge and daylighting it downhill, because a splash block on a grade simply returns the water to the wall it came off.",
    points: [
      "Buried downspout lines daylighted below the structure",
      "Discharge kept clear of patios, walkways and retaining walls",
      "Coordinated with hardscape and grading when both are in scope",
    ],
  },
];

export const roofRepairSubtopics: Subtopic[] = [
  {
    title: "Roof leak repair and leak detection",
    body:
      "A ceiling stain is rarely below the hole. Water travels along decking, rafters and the top of a wall before it shows, so the first job is finding the entry point rather than patching the symptom. We inspect the roof, the attic side where it is accessible, and the details around every penetration.",
    points: [
      "Entry point traced before anything is sealed",
      "Attic-side inspection where access allows",
      "Written findings with photographs, not a verbal diagnosis",
    ],
  },
  {
    title: "Flashing repair: chimneys, sidewalls and skylights",
    body:
      "Most leaks we are called to are flashing, not field. Step flashing that was reused on a re-roof, a chimney counter-flashing that was caulked instead of cut into the mortar, and a skylight flashed without its kit account for a large share of what we open up.",
    points: [
      "Chimney step and counter-flashing cut into the masonry",
      "Sidewall, headwall and kick-out flashing at every wall termination",
      "Skylight reflashing with the manufacturer's engineered kit",
    ],
  },
  {
    title: "Attic ventilation and gable vents",
    body:
      "Ventilation is a repair item because a roof that cannot breathe cooks its own shingles and condenses moisture on the underside of the deck in winter. Intake at the eave and exhaust at the ridge have to balance; adding exhaust without intake makes the problem worse.",
    points: [
      "Intake and exhaust measured against the attic area",
      "Ridge, gable and static vent repair and replacement",
      "Bath and kitchen fans ducted outside, not into the attic",
    ],
  },
  {
    title: "Shingle and low-slope repair",
    body:
      "Blown-off tabs, creased shingles after a wind event, cracked pipe boots and failed seams on a porch or a low-slope section are all targeted repairs. Matching an aged shingle exactly is not always possible, and we tell you when a repair will be visible before we do it.",
    points: [
      "Asphalt shingle replacement, boot and vent-collar renewal",
      "TPO and membrane work on low-slope, porch and commercial roofing systems",
      "Decking replaced where the sheathing has gone soft",
    ],
  },
  {
    title: "Moss, algae and debris on shaded roofs",
    body:
      "North-facing slopes under heavy canopy stay damp for days after rain, and moss holds water against the surface. Removal is done without pressure washing, which strips granules and voids warranties, and the real fix is usually more light, better drainage, and keeping valleys and gutters clear.",
    points: [
      "Low-pressure treatment rather than pressure washing",
      "Valleys, behind chimneys and dead corners cleared",
      "Trimming and ventilation advice so it does not return next season",
    ],
  },
  {
    title: "Underlayment and moisture detail",
    body:
      "Once the surface is opened up, what sits under the shingle decides whether the fix lasts. Ice-and-water membrane at the eaves and in every valley, and a synthetic underlayment rated for this climate, are the parts nobody sees and everybody needs at elevation.",
    points: [
      "Ice-and-water membrane at eaves, valleys and penetrations",
      "Synthetic underlayment lapped and fastened to specification",
      "Vapour and condensation issues diagnosed rather than covered over",
    ],
  },
];

export const metalSubtopics: Subtopic[] = [
  {
    title: "Metal roof installation",
    body:
      "Standing seam panels are cut to the full length of the run and fastened with concealed clips, so nothing penetrates the water plane in the field of the roof. Exposed-fastener metal roofing panels are through-fastened and cost less, which makes them the sensible choice on outbuildings and simple rooflines. Long panels also mean planning supplier delivery and site logistics on steep mountain drives.",
    points: [
      "Standing seam with concealed clips and custom metal trim fabricated on site",
      "Exposed-fastener panels for barns, workshops and agricultural structures",
      "Snow retention planned above entries, decks and walkways",
    ],
  },
  {
    title: "Metal roof repair",
    body:
      "A metal roof is repairable in a way asphalt shingles are not: a damaged panel can be replaced, a seam can be re-formed, and the exposed screws on a screw-down roof are a periodic maintenance item rather than a failure. Most calls we get on metal are fasteners, penetrations or trim, not the panel itself.",
    points: [
      "Fastener and gasket replacement on exposed-fastener roofs",
      "Panel replacement, seam repair and trim renewal",
      "Flashing at chimneys, skylights and wall terminations re-detailed",
    ],
  },
];

export const stormSubtopics: Subtopic[] = [
  {
    title: "Emergency response and tarping",
    body:
      "After a storm the first job is stopping water getting in, not agreeing a scope. A properly fastened tarp buys the time to inspect, document and price the repair without the ceiling coming down in the meantime.",
    points: [
      "Temporary tarping fastened to hold in wind, not weighted down",
      "Interior protection where water has already entered",
      "The temporary work documented as part of the claim",
    ],
  },
  {
    title: "Storm damage inspection and documentation",
    body:
      "Wind and hail damage has to be recorded the way your insurance provider expects to receive it: dated photographs, slope-by-slope notes, and the mechanism of damage described in claim language. It is the kind of record adjusters appreciate, and it is what turns an inspection into a decision.",
    points: [
      "Slope-by-slope photographic record with dates",
      "Creased shingles, lifted ridge caps, bruising and displaced flashing identified",
      "A written scope you keep, whether or not you file",
    ],
  },
  {
    title: "Insurance claim support",
    body:
      "We do not file the claim for you and we are not your adjuster. What we do is meet the adjuster on site, walk the same roof, and supply the documentation and line-item scope so the two sides are looking at one set of facts.",
    points: [
      "Adjuster meetings on site, with our findings in hand",
      "Line-item scope that maps to the carrier's estimate",
      "Supplements documented where the original scope missed work",
    ],
  },
  {
    title: "Permanent repair or replacement",
    body:
      "Once the roof is dry, the damage is documented and the claim is settled, we can move to repair. The question is whether you have localized damage or a system that has reached the end of its life. Both answers are legitimate, and the inspection tells you which one you have.",
    points: [
      "Targeted repair where the deck and the surrounding field are sound",
      "Full replacement where damage is spread across slopes",
      "Upgrades priced separately so you can see what the carrier covers",
    ],
  },
];

// Site Fix Spec 17 Dec 2026 (HL-18): rewritten to what Highlander installs
// (John, B10). Wood shake, stone slate, copper and tile are not offered.
export const specialtySubtopics: Subtopic[] = [
  {
    title: "Brava synthetic shake and slate",
    body:
      "Brava reproduces the look of cedar shake or slate without the weight of stone or the rot and moss of wood, which matters on shaded mountain lots and on roofs never framed for slate.",
    points: [
      "Brava synthetic shake (cedar look) and synthetic slate",
      "Colour blend chosen before the order, not on the roof",
      "No reframing for the load of natural slate",
    ],
  },
  {
    title: "Standing seam metal on complex rooflines",
    body:
      "Long panel runs, hips, valleys and dormers are where standing seam shows its quality. Panels are measured to the roof and every transition gets its own flashing.",
    points: [
      "Concealed-fastener standing seam panels",
      "Snow retention where the roof needs it",
      "Valley, dormer and wall transitions flashed to suit the roof",
    ],
  },
  {
    title: "Skylights on specialty roofs",
    body:
      "A skylight in shake, slate-look or metal needs flashing made for that roof. We install VELUX skylights with the flashing kit that matches the roofing.",
    points: [
      "VELUX skylights, new or replaced",
      "Flashing matched to Brava, metal or shingle",
      "Old leaking skylights replaced, not patched",
    ],
  },
  {
    title: "Replacing a worn wood shake or stone slate roof",
    body:
      "We don't install wood shake or stone slate. When one of those roofs is worn out, we assess it honestly and replace it with Brava, which keeps the look, or with standing seam metal.",
    points: [
      "Honest assessment of what is left in the old roof",
      "Brava for the same look, standing seam for the longest life",
      "Low-slope sections redone in TPO or EPDM membrane",
    ],
  },
];
