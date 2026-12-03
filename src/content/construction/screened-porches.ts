import type { ConstructionPageContent } from "./types";
import { constructionCrumb, financingFaq, permitFaq } from "./shared";

import heroImg from "@/assets/work/patio-cashiers-screened-porch.webp?w=1280&quality=70&format=webp";
import heroAvif from "@/assets/work/patio-cashiers-screened-porch.webp?w=640;960;1280&format=avif&quality=45&as=srcset";
import heroWebp from "@/assets/work/patio-cashiers-screened-porch.webp?w=640;960;1280&format=webp&quality=70&as=srcset";

/** /construction/screened-porches (plan §4 row 3, new). Photos: the Cashiers porch and patio job. */
export const screenedPorchesContent: ConstructionPageContent = {
  path: "/construction/screened-porches",
  title: "Screened Porch Builder in Franklin, NC | Highlander",
  description:
    "Screened porches and porch enclosures for mountain homes in Franklin, Cashiers and Western NC, roofed and flashed by our own roofers. Written scope first.",
  serviceName: "screened porch",
  serviceKey: "screened-porch",
  areaServed: ["Cashiers"],
  breadcrumbs: [
    { name: "Home", url: "/" },
    constructionCrumb,
    { name: "Outdoor Living", url: "/construction/outdoor-living" },
    { name: "Screened Porches", url: "/construction/screened-porches" },
  ],
  hero: {
    h1: "Screened Porches & Sunrooms in Western NC",
    subhead: "A porch you can use from spring to late fall, roofed and flashed by the same company that builds it.",
    image: {
      src: heroImg,
      avifSrcSet: heroAvif,
      webpSrcSet: heroWebp,
      width: 1600,
      height: 1200,
      alt: "Screened porch with stained wood ceiling and stone fireplace built by Highlander in Cashiers, NC",
    },
  },
  // December 2026 core update guide ("Extra · Screened porches"): the guide's quick answer.
  quickAnswer: {
    question: "When should you build a screened porch in Western NC?",
    answer:
      "A screened porch adds bug-free outdoor living under a roof tied into your house. In Western North Carolina most are built in spring and summer, so winter is the time to plan, design and permit.",
  },
  gallery: {
    heading: "A Cashiers porch and patio we built",
    body: "Screened porch, covered patio and the view to the deck. Tap a photo to see it full size.",
    ids: ["patio-porch", "patio-deck-view", "patio-wide", "patio-cover"],
  },
  included: {
    heading: "What's included",
    cards: [
      { icon: "ruler", title: "Site and framing check", line: "Footings, slope and how the porch attaches to the house." },
      { icon: "droplets", title: "Porch roof and tie-in", line: "Roofed and flashed into the house by our own roofers." },
      { icon: "home", title: "Screens and ceiling", line: "Screen system, ceiling and trim chosen with you." },
      { icon: "file", title: "Written scope", line: "The work, materials and price in writing before work starts." },
      { icon: "shield", title: "Permits", line: "Coordinated with the county for the work we're hired to do." },
    ],
  },
  angle: {
    eyebrow: "Built for mountain weather",
    heading: "Screened porch or sunroom?",
    paragraphs: [
      "A screened porch keeps the bugs out and the breeze in, and usually costs less to build. A sunroom adds glass and heat so you can use it longer each year. Rain, freeze-thaw and the slope of the lot shape both, so we look at the site before we recommend one.",
    ],
    links: [
      { label: "Screened porch vs sunroom", href: "/blog/screened-porch-vs-sunroom" },
      { label: "Deck or porch? Planning in Western NC", href: "/blog/deck-vs-porch-planning-wnc" },
    ],
  },
  cost: {
    heading: "What a screened porch costs",
    ranges: [],
    factors: ["Size and height off the ground", "New porch or enclosing an existing deck", "Roof style and tie-in to the house", "Screens, ceiling and finish choices"],
  },
  faqs: [
    {
      question: "When should you build a screened porch in Western NC?",
      answer:
        "A screened porch adds bug-free outdoor living under a roof tied into your house. In Western North Carolina most are built in spring and summer, so winter is the time to plan, design and permit.",
    },
    {
      // The page's earlier quick answer, kept as an FAQ (guide: add, don't replace).
      question: "Who builds screened porches in Franklin and Cashiers, NC?",
      answer:
        "Highlander Building Services, a licensed NC general contractor and roofing company in Franklin, builds screened porches and porch enclosures across Western NC, including a screened porch with a stone fireplace in Cashiers. Our own roofers handle the porch roof and its tie-in to the house, and the scope is in writing first.",
    },
    {
      question: "How much does a screened porch cost in Western NC?",
      answer:
        "It depends on the size, whether we build new or enclose an existing deck, and the roof tie-in. After the site visit you get a written scope with the price before you commit.",
    },
    {
      question: "Can you screen in my existing deck?",
      answer: "Often, yes. We check the deck framing and footings first, because a roof and screens add load the deck may not have been built for.",
    },
    permitFaq("porches"),
    {
      question: "Do you handle the roof tie-in?",
      answer: "Yes. Highlander is a roofing company as well as a general contractor, so the porch roof is flashed into the house by our own roofing side, under the same scope.",
    },
    financingFaq,
  ],
  related: [
    { label: "Porches, decks & patios", href: "/construction/outdoor-living", description: "All outdoor living work" },
    { label: "Deck builders", href: "/construction/decks", description: "Decks for mountain lots" },
    { label: "Home additions", href: "/construction/additions", description: "More room, tied into the roof" },
  ],
};

/**
 * December 2026 guide: the page was "Crawled, currently not indexed" at 782
 * words, so these sections are added (nothing replaced). No prices until Luke
 * gives them; permit steps stay general because each county reviews the
 * project in front of it.
 */
export const screenedPorchGuide = {
  costDrivers: {
    heading: "What drives the cost of a screened porch",
    intro:
      "We don't publish a price for screened porches, because two porches of the same size can differ a lot once the lot and the house are in the picture. These are the things that move the number, roughly in order of how much they matter on a mountain home:",
    items: [
      { term: "Size and height", text: "Square footage sets the framing, roofing and screening. A porch that sits high off a sloped lot needs taller posts, more bracing and safer stairs." },
      { term: "Roof tie-in", text: "A new porch roof has to meet the house roof or wall without a leak. A simple shed roof under the eave costs less than a gable that ties into the main roof with valleys and flashing." },
      { term: "Foundation on a slope", text: "Footings, post bases and how many of them the slope needs. Building over an existing deck is only possible when that framing can carry a roof." },
      { term: "Screen system", text: "Basic screen and trim, a framed panel system, or screens with removable glass panels for spring and fall." },
      { term: "Ceiling and lighting", text: "A stained tongue-and-groove ceiling, ceiling fans, lights and outlets all add materials and an electrician's time." },
      { term: "Permits", text: "Drawings, county permit fees and the inspections that come with them." },
    ],
    outro: "After the site visit you get all of this as a written scope with the price, before you commit.",
  },
  comparison: {
    heading: "Screened porch vs three-season room vs sunroom",
    columns: ["", "Screened porch", "Three-season room", "Sunroom"],
    rows: [
      ["Walls", "Screens", "Windows or removable panels, no heating or cooling", "Insulated glass, heated and cooled with the house"],
      ["When you use it", "Spring to late fall", "Spring to late fall, plus cool, dry days", "Year-round"],
      ["What it takes to build", "Roof, floor and screens", "A porch plus window walls", "Built like an addition: foundation, insulation, heating and cooling"],
      ["Relative cost", "Lowest of the three", "In the middle", "Highest of the three"],
      ["Good fit", "Evenings outside without bugs", "A longer season without a full addition", "Another room you use in January"],
    ],
    note: "Many owners start with a screened porch framed so it can take glass panels later. Tell us if that is the plan, so the framing allows for it.",
  },
  mountains: {
    heading: "Built for the mountains",
    items: [
      { term: "Pollen and insects", text: "Spring pollen and summer bugs are the reason most people want a porch here. Screen mesh, tight trim joints and a sealed floor edge keep both out; gaps at the floor are where they get in." },
      { term: "Rot-resistant framing", text: "Rain, shade and humidity are hard on wood. Posts and framing near the ground need lumber rated for it, and the ledger where the porch meets the house has to be flashed so water can't sit behind it." },
      { term: "Snow on the porch roof", text: "At elevation a porch roof carries snow. The rafters and beams are sized for the loads where your house sits, and the roof is flashed into the house by our own roofers." },
      { term: "Posts on slopes", text: "On a steep lot, the downhill posts can be tall. They need proper footings, bracing and connections, which is part of why we look at the site before anything is drawn." },
    ],
  },
  permits: {
    heading: "Permits in Macon and Jackson County, in plain steps",
    intro: "Most screened porches need a county building permit. The usual path:",
    steps: [
      "We check the lot: where the porch can go, setbacks, the septic field and well, and any HOA or community rules.",
      "We draw the porch: a site plan and the framing, footing and roof details the county asks for.",
      "The permit is applied for with the county's building inspections office: Macon County for Franklin, Highlands and Otto; Jackson County for Sylva, Cashiers and Glenville.",
      "Inspections happen as the work goes, usually footings, framing and a final.",
      "The final inspection closes the permit. Keep the paperwork with your house records.",
    ],
    outro: "We coordinate the permits and inspections for the work we're hired to do, and tell you during planning what your project needs.",
  },
  timeline: {
    heading: "Plan in winter, build in spring",
    steps: [
      { when: "Dec–Feb", what: "Design, written scope and permits" },
      { when: "Mar–Apr", what: "Build" },
      { when: "May", what: "Use it" },
    ],
    note: "Weather and permit review times can move this. Starting the design in winter is what makes a spring build realistic.",
  },
};
