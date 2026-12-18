import type { ConstructionPageContent } from "./types";
import { awayFaq, constructionCrumb, financingFaq, permitFaq, plateauFaq } from "./shared";

import kitchenImg from "@/assets/construction-examples/kitchen-example-1.webp?w=480&format=webp";
import kitchenSet from "@/assets/construction-examples/kitchen-example-1.webp?w=480;800&format=webp&as=srcset";
import bathImg from "@/assets/construction-examples/bath-example-1.webp?w=480&format=webp";
import bathSet from "@/assets/construction-examples/bath-example-1.webp?w=480;800&format=webp&as=srcset";
import basementImg from "@/assets/construction-examples/basement-example-1.webp?w=480&format=webp";
import basementSet from "@/assets/construction-examples/basement-example-1.webp?w=480;800&format=webp&as=srcset";

const HERO = "/media/highlander-renovated-kitchen-living.webp";

/**
 * /construction/renovations (plan §4 row 8 and note 8 & 9): leads with the
 * winter angle for seasonal Highlands and Cashiers owners. No real interior
 * photos yet: labelled design examples. TODO(photos): real renovation jobs.
 */
export const renovationsContent: ConstructionPageContent = {
  path: "/construction/renovations",
  title: "Home Renovations in Franklin & Highlands, NC | Highlander",
  description:
    "Whole-home and interior renovations in Franklin, Highlands, Cashiers and Western NC. Indoor work runs all winter, while you're away for the season.",
  serviceName: "renovation",
  serviceKey: "renovation",
  areaServed: [],
  breadcrumbs: [{ name: "Home", url: "/" }, constructionCrumb, { name: "Renovations", url: "/construction/renovations" }],
  hero: {
    h1: "Whole-Home & Interior Renovations in Western NC",
    subhead: "Indoor projects run all winter, so plan your renovation for while you're away for the season.",
    image: {
      src: "/media/highlander-renovated-kitchen-living-960.webp",
      webpSrcSet: `/media/highlander-renovated-kitchen-living-640.webp 640w, /media/highlander-renovated-kitchen-living-960.webp 960w, ${HERO} 1600w`,
      width: 1600,
      height: 900,
      alt: "Design example of a renovated kitchen and living room (illustration, not a Highlander project)",
      example: true,
    },
  },
  quickAnswer: {
    question: "Who does home renovations in Highlands, Cashiers and Franklin, NC?",
    answer:
      "Highlander Building Services, a licensed NC general contractor in Franklin, renovates kitchens, baths, basements and whole homes across Western NC, including structural repairs found along the way. Indoor work carries on through the winter, so many seasonal owners plan it for the months they are away.",
  },
  serviceCards: {
    heading: "Renovation services",
    cards: [
      { title: "Kitchen remodeling", line: "Layouts, cabinets, counters and lighting.", href: "/construction/kitchen-remodeling", image: { src: kitchenImg, srcSet: kitchenSet, alt: "Design example of a remodeled kitchen (illustration, not a Highlander project)", example: true } },
      { title: "Bathroom remodeling", line: "Showers, tile, vanities and safer access.", href: "/construction/bathroom-remodeling", image: { src: bathImg, srcSet: bathSet, alt: "Design example of a remodeled bathroom (illustration, not a Highlander project)", example: true } },
      { title: "Basement finishing", line: "Family rooms, guest space and bonus rooms.", href: "/construction/basements", image: { src: basementImg, srcSet: basementSet, alt: "Design example of a finished basement (illustration, not a Highlander project)", example: true } },
    ],
  },
  included: {
    heading: "What's included",
    cards: [
      { icon: "ruler", title: "Walk-through and plan", line: "What stays, what changes and what the structure allows." },
      { icon: "hammer", title: "Structural repairs", line: "Framing and load-bearing work found along the way." },
      { icon: "layers", title: "Systems", line: "Plumbing and electrical updated to suit the new rooms." },
      { icon: "file", title: "Written scope", line: "The work, selections and price in writing first." },
    ],
  },
  angle: {
    eyebrow: "For seasonal owners",
    heading: "Renovate while you're away",
    paragraphs: [
      "Indoor work is not stopped by snow or rain, so winter is a good time to renovate a second home on the Highlands-Cashiers plateau. Tell us how to reach the house and how you want updates, and we can send photos as the work moves along.",
      "Whole-home renovations usually start with a plan. Our design and planning service draws the layout first, so the design and the build stay with one licensed team instead of three contractors.",
    ],
    links: [{ label: "Plan the layout first: design & planning", href: "/construction/design" }],
  },
  // 11 Dec 2026 (NeuronWriter pass): the page named the plateau only in an FAQ and
  // never described how a renovation runs. Facts only from this page, the shared
  // FAQs, the kitchen/bath/basement pages and the town pages.
  secondAngle: {
    id: "how-a-renovation-runs",
    eyebrow: "How it runs",
    heading: "Home renovation in Highlands, Cashiers and Franklin, NC",
    paragraphs: [
      "We renovate homes in Highlands, NC and across the plateau in Cashiers, Lake Glenville and Lake Toxaway, as well as in the Franklin valley and in Sylva. Inside the Town of Highlands the town handles the permit, and club communities usually add their own design review, which we prepare for you.",
      "Every renovation starts on site. The walk-through covers what stays, what changes and what the structure allows, and it is where we spot what a drawing can't show: older plumbing, wiring that has to move, framing that needs repair. The written scope follows, with the work, your selections and the price in writing before you commit.",
      "The work itself goes in order: structural repairs first, then plumbing and electrical, then the finishes that make the rooms yours, from kitchen cabinets and counters to bathroom tile and vanities. If you are away for the season, we send photo updates as it moves along.",
    ],
    links: [
      { label: "Kitchen remodeling", href: "/construction/kitchen-remodeling" },
      { label: "Bathroom remodeling", href: "/construction/bathroom-remodeling" },
      { label: "Basement finishing", href: "/construction/basements" },
    ],
  },
  // Site Fix Spec 17 Dec 2026 (HL-08): scheduling, real proof and where we work.
  thirdAngle: {
    id: "plan-winter-build-spring",
    eyebrow: "Scheduling",
    heading: "Plan in winter, build in spring",
    paragraphs: [
      "Mountain construction has a season. Indoor renovations run all winter, but anything that opens the outside of the house, such as an addition, new windows, a porch or a roof tie-in, goes best once the hard freezes and snow are behind us. The owners who build in spring are the ones who planned over the winter.",
      "Winter is when the walk-through, the layout, your selections and the written scope come together, and when county permit review runs. Design is drawn first, so by the time the weather turns the plan is approved and the materials are ordered. Inside work can start right away; outside work is ready to go when the ground and the roof allow.",
      "If the renovation grows into more room, an addition is planned the same way, with the roof tie-in done by our own roofers. Financing may be available, subject to credit approval, and it helps to know the numbers before the scope is final.",
    ],
    links: [
      { label: "Home additions", href: "/construction/additions" },
      { label: "Financing options", href: "/financing" },
      { label: "Design & planning", href: "/construction/design" },
    ],
  },
  projectProof: {
    heading: "Recent construction projects",
    intro: "We don't have a renovation written up with photos yet. This Franklin addition is the most recent construction job we've documented from start to finish.",
    slugs: ["living-room-addition-franklin", "deck-railing-rebuild-sylva"],
  },
  whereWeWork: {
    service: "Renovations",
    intro: "Our crews renovate homes across Western North Carolina from Franklin and Sylva. These are the towns we work in most.",
  },
  cost: {
    heading: "What a renovation costs",
    ranges: [],
    factors: ["How many rooms change", "What we find once walls and floors are opened", "Plumbing and electrical that moves", "Finish selections"],
  },
  faqs: [
    {
      question: "How much does a home renovation cost in Western NC?",
      answer: "It depends on the rooms, the systems and what we find once things are opened up. After the walk-through you get a written scope with the price before you commit.",
    },
    awayFaq("renovation"),
    plateauFaq("renovations"),
    permitFaq("renovations that move walls, plumbing or wiring"),
    {
      question: "Can you renovate in winter?",
      answer: "Yes. Indoor work carries on through the winter. Deliveries on steep or icy driveways are planned ahead.",
    },
    {
      question: "Are home additions worth it?",
      answer: "For many owners an addition is the way to get the room they need without leaving a house and lot they love. Whether it is worth it for you depends on the lot, the structure and the budget, which is what the walk-through and written scope answer. See how we build home additions.",
    },
    {
      question: "Can you finance a renovation?",
      answer: financingFaq.answer,
    },
  ],
  related: [
    { label: "All construction services", href: "/construction", description: "Additions, porches, decks and remodels" },
    { label: "Home additions", href: "/construction/additions", description: "More room, tied into the roof" },
    { label: "Design & planning", href: "/construction/design", description: "Plan before you build" },
  ],
};
