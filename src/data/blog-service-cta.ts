/**
 * Site Fix Spec 17 Dec 2026 (HL-14): the service CTA on the 20 blog posts with
 * the most Search Console impressions. Each post hands off to one service
 * page (two for the tax post). Rendered by `ServiceCTA` after the Key
 * Takeaways block and as the post's closing CTA.
 */
export type ServiceCtaService =
  | "/roofing/roof-replacement"
  | "/roofing/roof-repair"
  | "/roofing/residential"
  | "/roofing/gutters"
  | "/roofing/storm-damage"
  | "/roofing/metal"
  | "/construction/decks";

/** One plain sentence per service, product named (spec §5). */
export const SERVICE_CTA_COPY: Record<ServiceCtaService, { sentence: string; linkLabel: string }> = {
  "/roofing/roof-replacement": {
    sentence: "Planning a new roof? We install CertainTeed Landmark Pro, standing seam metal and Brava synthetic shake, and put the scope and price in writing before work starts.",
    linkLabel: "Roof replacement",
  },
  "/roofing/roof-repair": {
    sentence: "Leak, loose flashing or a worn pipe boot? We find where the water gets in, photograph it and fix the cause, not just the stain.",
    linkLabel: "Roof repair",
  },
  "/roofing/residential": {
    sentence: "Most shingle roofs we install are CertainTeed Landmark Pro, put on by a ShingleMaster PREMIER crew.",
    linkLabel: "Residential roofing",
  },
  "/roofing/gutters": {
    sentence: "We install 6-inch seamless K-style aluminum gutters, with guards for homes under the trees.",
    linkLabel: "6-inch seamless gutters",
  },
  "/roofing/storm-damage": {
    sentence: "After wind or hail we photograph the roof, write up the damage and can meet your adjuster on site.",
    linkLabel: "Storm damage and insurance claims",
  },
  "/roofing/metal": {
    sentence: "We install standing seam metal roofs on mountain homes, with snow retention where the roof needs it.",
    linkLabel: "Standing seam metal roofing",
  },
  "/construction/decks": {
    sentence: "We build and rebuild decks on mountain homes, flashed and drained so the framing stays dry.",
    linkLabel: "Deck building",
  },
};

export const BLOG_SERVICE_CTA: Record<string, { service: ServiceCtaService; extra?: { href: string; label: string } }> = {
  "roof-sheathing-thickness": { service: "/roofing/roof-replacement" },
  "roof-flashing-types": { service: "/roofing/roof-repair" },
  "class-4-shingles-cost": { service: "/roofing/residential" },
  "roof-replacement-tax-deductible": { service: "/roofing/roof-replacement", extra: { href: "/financing", label: "Financing options" } },
  "pine-needles-on-roof": { service: "/roofing/gutters" },
  "gutter-hanger-types": { service: "/roofing/gutters" },
  "roof-ventilation-requirements": { service: "/roofing/roof-replacement" },
  "roof-valley-leak": { service: "/roofing/roof-repair" },
  "roof-insurance-claim-process": { service: "/roofing/storm-damage" },
  "roof-lifespan-mountain-home-wnc": { service: "/roofing/roof-replacement" },
  "shingle-blistering": { service: "/roofing/storm-damage" },
  "standing-seam-vs-exposed-fastener": { service: "/roofing/metal" },
  "deck-waterproofing-membrane": { service: "/construction/decks" },
  "fascia-and-soffit-repair": { service: "/roofing/roof-repair" },
  "drip-edge-vs-gutter-apron": { service: "/roofing/gutters" },
  "metal-roof-noise": { service: "/roofing/metal" },
  "hip-roof-vs-gable-roof": { service: "/roofing/roof-replacement" },
  "metal-roof-colors": { service: "/roofing/metal" },
  "roof-snow-load-requirements": { service: "/roofing/metal" },
  "architectural-shingle-lifespan": { service: "/roofing/residential" },
};
