import type { ConstructionPageContent } from "./types";
import { constructionCrumb, financingFaq, permitFaq, plateauFaq } from "./shared";

import heroImg from "@/assets/work/patio-cashiers-deck-view.webp?w=1280&quality=70&format=webp";
import heroAvif from "@/assets/work/patio-cashiers-deck-view.webp?w=640;960;1280&format=avif&quality=45&as=srcset";
import heroWebp from "@/assets/work/patio-cashiers-deck-view.webp?w=640;960;1280&format=webp&quality=70&as=srcset";

import porchImg from "@/assets/work/patio-cashiers-screened-porch.webp";
import porchSet from "@/assets/work/patio-cashiers-screened-porch.webp?w=480;800&format=webp&as=srcset";
import deckImg from "@/assets/gallery/deck-sylva-doors-wide.webp";
import deckSet from "@/assets/gallery/deck-sylva-doors-wide.webp?w=480;800&format=webp&as=srcset";
import patioImg from "@/assets/work/patio-cashiers-cover.webp";
import patioSet from "@/assets/work/patio-cashiers-cover.webp?w=480;800&format=webp&as=srcset";

/** /construction/outdoor-living, rebuilt as a short mini-hub (plan §4 row 5 and page notes 3 & 4). */
export const outdoorLivingContent: ConstructionPageContent = {
  path: "/construction/outdoor-living",
  title: "Porches, Decks & Outdoor Living in WNC | Highlander",
  description:
    "Custom decks, screened porches, covered patios and outdoor kitchens for Highlands, Cashiers and Western NC homes, roofed and flashed by our own roofers.",
  serviceName: "porch, deck or patio",
  serviceKey: "outdoor-living",
  areaServed: ["Cashiers", "Sylva"],
  breadcrumbs: [{ name: "Home", url: "/" }, constructionCrumb, { name: "Outdoor Living", url: "/construction/outdoor-living" }],
  hero: {
    h1: "Outdoor Living Contractor in Western NC",
    subhead: "Outdoor rooms for mountain homes, built for rain, freeze-thaw and slopes, with the roof work done by roofers.",
    image: {
      src: heroImg,
      avifSrcSet: heroAvif,
      webpSrcSet: heroWebp,
      width: 1600,
      height: 1200,
      alt: "View from a screened porch onto a new deck built by Highlander in Cashiers, NC",
    },
  },
  quickAnswer: {
    question: "Who builds outdoor living spaces in Western NC?",
    answer:
      "Highlander designs and builds outdoor living space for mountain homes across Western NC, from Franklin to Highlands and Cashiers: custom decks, screened porches, covered patios, outdoor kitchens and stone fireplaces. Because we're roofers too, every covered space is roofed and flashed by our own crew, so the porch roof doesn't become the next leak. Recent work includes a screened porch with a stone fireplace and a covered patio with a metal roof, both in Cashiers, and a deck rebuild in Sylva.",
  },
  gallery: {
    heading: "Outdoor living we have built",
    body: "The Cashiers screened porch with its stone fireplace, the Cashiers covered patio under a metal roof, and the Sylva deck rebuild. Tap a photo to see it full size.",
    ids: ["patio-porch", "patio-wide", "patio-cover", "patio-deck-view", "deck-doors", "deck-run"],
  },
  serviceCards: {
    heading: "Choose your project",
    cards: [
      { title: "Screened porches", line: "Porches and porch enclosures, roofed and flashed by roofers.", href: "/construction/screened-porches", image: { src: porchImg, srcSet: porchSet, alt: "Screened porch built by Highlander in Cashiers, NC" } },
      { title: "Deck builders", line: "New decks and full rebuilds for sloped mountain lots.", href: "/construction/decks", image: { src: deckImg, srcSet: deckSet, alt: "Rebuilt elevated deck by Highlander in Sylva, NC" } },
      { title: "Covered patios", line: "Patio roofs and covers tied into the house.", href: "/construction/outdoor-living/patios", image: { src: patioImg, srcSet: patioSet, alt: "Covered patio with metal roof built by Highlander in Cashiers, NC" } },
    ],
  },
  // 11 Dec 2026 (NeuronWriter pass, "deck builder highlands nc"): the page had no
  // copy about decks themselves. Facts only from the Sylva rebuild project, the
  // decks page and the existing decking FAQ.
  angle: {
    eyebrow: "Decks on mountain lots",
    heading: "Deck builder for Highlands, Cashiers and the plateau",
    paragraphs: [
      "A deck in Highlands, NC has a harder job than one on flat ground: more rain, freeze-thaw cycles, snow and, on many lots, a slope. We build custom decks as new construction and rebuild tired ones, like the elevated deck in Sylva below, where the joists under the boards had deteriorated and were replaced before any new boards went down.",
      "Decking and railings come down to how much upkeep you want. Composite decking such as Trex or TimberTech needs less maintenance, pressure-treated lumber is the traditional choice, and Ipe is a hardwood for a natural look. We talk through the trade-offs on site and build the footings, posts and framing to match.",
      "Where a deck meets the house, the ledger is flashed by roofers, and any roof or screens over it are built and flashed by our own roofing crew, so nothing is handed off at the roofline.",
    ],
    links: [
      { label: "Deck builders", href: "/construction/decks" },
      { label: "Screened porches", href: "/construction/screened-porches" },
      { label: "Covered patios", href: "/construction/outdoor-living/patios" },
    ],
  },
  featuredProjects: { heading: "A Sylva deck rebuild, start to finish", slugs: ["deck-railing-rebuild-sylva"] },
  // SEO round 3 (30 Nov 2026): /construction/outdoor-living/outdoor-kitchens had no
  // real project behind it, so per John's handoff it was merged here and 301s here.
  secondAngle: {
    id: "outdoor-kitchens",
    eyebrow: "Outdoor kitchens & fireplaces",
    heading: "Outdoor kitchens, grill stations and fireplaces",
    paragraphs: [
      "We build grill stations, full outdoor kitchens, fire pits and outdoor fireplaces, usually under a covered patio or porch so the space gets used more than a few weekends a year. Our Cashiers screened porch has a stone fireplace at its center.",
      "Cover it: an uncovered kitchen on the plateau sees more rain than most of the country, and a roof over the cooking area protects cabinetry and appliances and adds months to the season. Grills and fireplaces have clearances to wood framing, and a covered grill needs a vent hood or open sides.",
      "Gas lines, GFCI circuits and water need permits and licensed trades, and we coordinate them inside one schedule. Stone, brick, stainless and sealed concrete winter well; anything that holds water cracks in freeze-thaw, so drainage is built into the base.",
    ],
  },
  whereWeWork: {
    service: "Porches and decks",
    intro: "We build porches, decks and covered patios across Western North Carolina from Franklin and Sylva, including the Cashiers porch and patio and the Sylva deck shown on this page.",
  },
  faqs: [
    {
      question: "Should I build a deck or a screened porch?",
      answer:
        "A deck is open and usually costs less; a screened porch adds a roof and screens so you can sit out in rain and bug season. We look at the site and how you want to use it before we recommend one.",
    },
    {
      // Site Fix Spec 17 Dec 2026 (HL-08)
      question: "Do I need a permit for a deck in Macon County?",
      answer: "Most new decks and deck rebuilds need a Macon County building permit, and so do porch and patio roofs. We confirm what your project needs during planning and coordinate the permits and inspections for the work we're hired to do; the same applies in Jackson County.",
    },
    {
      question: "Which decking holds up best in the mountains?",
      answer:
        "Composite decking (like Trex or TimberTech) handles moisture, UV and temperature swings with less maintenance than natural wood. Pressure-treated lumber is the traditional choice, as on our Sylva deck rebuild, and we also install hardwoods like Ipe for a natural look. We walk you through the trade-offs on site.",
    },
    plateauFaq("decks, porches and outdoor rooms"),
    {
      question: "Do you handle the roof over a porch or patio?",
      answer: "Yes. Highlander is a roofing company as well as a general contractor, so porch and patio roofs are flashed into the house by our own roofing side.",
    },
    financingFaq,
  ],
  related: [
    { label: "All construction services", href: "/construction", description: "Additions, porches, decks and remodels" },
    { label: "Hardscape", href: "/construction/outdoor-living/hardscape", description: "Walls, steps and paths" },
    { label: "Home additions", href: "/construction/additions", description: "More room, tied into the roof" },
  ],
};
