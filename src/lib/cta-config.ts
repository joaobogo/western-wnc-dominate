import { PHONE_DISPLAY, PHONE_PLAIN, REVIEW_LINE_AS_OF, VERIFIED_AWARDS, awardLabel } from "@/data/business";
/**
 * Global CTA Architecture — Highlander Building Services
 * 
 * Premium CTA language system. No cheap/gimmicky language.
 * Never use "free inspection" language. "Free estimate" is allowed only where the offer is factual and approved.
 * 
 * HIERARCHY:
 * 1. Primary CTAs — Gold gradient buttons (conversion-critical)
 * 2. Secondary CTAs — Ghost/outline buttons (phone, secondary actions)
 * 3. Contextual CTAs — Inline text links within content
 */

/* ─── PRIMARY CTA LABELS ─── */
// Use these for gold gradient conversion buttons

export const CTA = {
  /** Homepage hero, sticky CTA, main nav */
  primary: "Get My Project Scoped",

  /** Roofing division pages — confidence & planning language */
  roofingConsult: "Get My Roof Assessed",
  roofingHero: "See What My Roof Needs",
  roofingMid: "Get My Roof Questions Answered",
  roofingClosing: "Get My Roof Protected",

  /** Construction division pages: one wording everywhere (construction plan,
   *  21 Nov 2026): "Call" + the main phone number, and "Get My Written Scope". */
  constructionConsult: "Get My Written Scope",
  constructionHero: "Get My Written Scope",
  constructionMid: "Get My Written Scope",
  constructionClosing: "Your Home Deserves a Real Builder",

  /** Construction primary CTA — used across construction pages */
  constructionPlan: "Get My Written Scope",

  /** Design & Consultation Agreement — paid design program */
  designAgreement: "Get My Plans Drawn",

  /** About page — trust & exploration language */
  aboutHero: "Get My Questions Answered",
  aboutClosing: "See What We've Built — Then Decide",
  aboutExplore: "Explore Our Work",

  /** Gallery / Projects page — "your project" language */
  galleryMid: "Imagine This for Your Home",
  galleryClosing: "Your Project Could Be Next",
  galleryInline: "Get My Project Scoped",

  /** Blog page — education → service bridge language */
  blogClosing: "Have a Question About Your Roof or Project?",
  blogInline: "Need Expert Advice on This?",
  blogService: "Get My Questions Answered",

  /** Contact page — direct & premium */
  contactSubmit: "Get My Questions Answered",

  /** Generic consultation — Reviews, Certifications */
  consultation: "Get My Questions Answered",

  /** Commercial / B2B contexts */
  commercial: "Get My Building Assessed",

  /** Footer CTA strip */
  footer: "Get My Project Scoped",

  /** Storm / emergency context */
  storm: "Get My Roof Assessed",

  /** Roof designer lead capture */
  designer: "Get My Project Scoped",

  /** Mobile sticky bar */
  mobileSticky: "Get My Written Estimate",
} as const;

/* ─── SECONDARY CTA LABELS ─── */
export const CTA_SECONDARY = {
  call: `${PHONE_DISPLAY}`,
  callLabel: `Call Direct: ${PHONE_PLAIN}`,
} as const;

/**
 * Site Fix Spec 17 Dec 2026 (HL-05, decisions A1/A4): the one hero pair on
 * every /roofing/*, /construction/* and /service-areas/* page. Call first,
 * written estimate second, the same words everywhere. The estimate label is
 * the sticky bar's, so both say the same thing.
 */
export const HERO_CTA = {
  call: `Call ${PHONE_DISPLAY}`,
  estimate: CTA.mobileSticky,
  estimateHref: "/request-inspection",
} as const;

/**
 * Paid landing pages (Build Brief v2, B6/C4): exactly two actions everywhere,
 * the phone and the written estimate. The number stays in the call label so
 * Google's forwarding-number swap still replaces it for ad visitors.
 */
export const LP_CTA = {
  call: CTA_SECONDARY.callLabel,
  callShort: "Call Direct",
  estimate: CTA.mobileSticky,
  /** Phone bottom bar: the 30% button is ~110 px wide, where the full label
      wrapped onto three lines (Nov 2026 audit). Same word as the site bar. */
  estimateShort: "Estimate",
  readReviews: "Read all reviews",
  seeProjects: "See recent projects",
} as const;

/* ─── SUPPORTING COPY — Page-specific ─── */
export const CTA_SUBTEXT = {
  /** Roofing pages */
  roofing: "Whether you need a repair assessment, a replacement consultation, or just an honest opinion — we're here to help you plan with confidence.",
  roofingClosing: "Your roof is the single most important investment protecting your home. Let's make sure it's right.",

  /** Construction pages */
  construction: "Whether you're planning an addition, a renovation, or a custom build — let's have a straightforward conversation about what's possible.",
  constructionClosing: "We're selective about the projects we take on — because the work we do reflects who we are.",

  /** About page */
  about: "Start a conversation with our team. No pressure, no upselling — just honest advice from people who build in these mountains every day.",
  aboutClosing: "Browse our projects, read what homeowners say, or start a conversation. We'll earn your trust the same way we've earned everyone else's.",

  /** Gallery page */
  gallery: "Every project here started the same way yours could — with a conversation about what's possible.",
  galleryClosing: "Schedule a consultation and let's discuss what's possible for your home. Every great project starts with a conversation.",

  /** Blog page */
  blog: "Our team is happy to answer questions — no commitment required. Just honest, expert advice.",
  blogClosing: "Written by the crew that builds in these mountains. If you have questions, we have answers — and there's no obligation.",

  /** Contact page */
  contact: "A Highlander project advisor reviews inquiries during staffed business hours and follows up with the appropriate next step.",

  /** Under primary CTAs */
  noObligation: "No-obligation conversation about your property.",
  response24h: "Requests are reviewed during staffed business hours and routed to the appropriate next step.",
  localTeam: "Your request is handled by Highlander from our Western North Carolina operation.",

  /** Planning / not sure where to start */
  planningCallout: "Describe what you're thinking, and we'll help you evaluate feasibility, approach, and budget range — before you commit to anything.",
} as const;

/* ─── EYEBROW LABELS — Page-specific ─── */
export const CTA_EYEBROW = {
  roofing: "Your Roof, Our Expertise",
  roofingClosing: "Discuss Your Roof With Our Team",
  construction: "Start Planning",
  constructionClosing: "Start the Conversation",
  about: "Built for These Mountains. Built for You.",
  aboutClosing: "Ready to Meet the Team?",
  gallery: "Your Project Could Be Our Next Showcase",
  galleryClosing: "Start Your Own Story",
  blog: "Need Expert Advice?",
  blogClosing: "From Knowledge to Action",
  contact: "Project Concierge",
  general: "Built for These Mountains. Built for You.",
} as const;

/* ─── PROOF LANGUAGE — Page-specific trust signals ─── */
export const PROOF_CONTEXT = {
  /** Roofing: materials + weather + project proof */
  roofing: [
    "CertainTeed Credentialed Contractor",
    "Franklin & Sylva showrooms",
    "Storm-damage assessment and documentation",
    "Project-specific warranty terms confirmed in writing",
  ],
  /** Construction: process + planning + finish quality */
  construction: [
    "Licensed General Contractor",
    "Highlander project manager on every job",
    "Design-build capable",
    "Written scope on every project",
  ],
  /** About: story + values + team credibility */
  about: [
    "Family-owned in Franklin since 2017",
    "Showrooms in Franklin & Sylva",
    REVIEW_LINE_AS_OF,
    // Awards appear only after owner verification (CLAIMS_AUDIT.md).
    ...VERIFIED_AWARDS.map(awardLabel),
  ],

  /** Gallery: transformation + visual proof */
  gallery: [
    "Project pages with documented scope and location",
    "Real project photography where available",
    "Western North Carolina project examples",
    "Detailed case studies available",
  ],
  /** Blog: expertise + local authority */
  blog: [
    "Mountain-specific guidance",
    "Western North Carolina service context",
    "Seasonal planning information",
    "Practical homeowner education",
  ],
  /** Contact: reassurance + professionalism */
  contact: [
    "Requests reviewed during staffed business hours",
    "Licensed NC General Contractor",
    "Franklin & Sylva showrooms",
    "Written project scope",
  ],
} as const;

/* ─── FORBIDDEN LANGUAGE ─── */
// NEVER use these in any CTA context:
// "Free inspection" / "Free quote" (approved "Free estimate" wording may be used when factual)
// "Get started" / "Get a free..." / "Claim your..."
// "Book now" / "Buy now" / "Act now"
// "Limited time" / "Don't miss out" / "Hurry"
// "Call now" (use "Call Direct" instead)
// "Click here"
