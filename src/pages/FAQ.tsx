import { PHONE_DISPLAY, PHONE_PLAIN, PHONE_TEL } from "@/data/business";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown, Phone, ArrowRight, HelpCircle } from "lucide-react";
import SEOHead, { breadcrumbSchema, organizationSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import RelatedLinks from "@/components/RelatedLinks";
import TrustStrip from "@/components/TrustStrip";
import InspectionForm from "@/components/InspectionForm";

type QA = { q: string; a: string };
type Category = { id: string; label: string; items: QA[] };

const categories: Category[] = [
  {
    id: "inspections",
    label: "Roof Inspections",
    items: [
      { q: "How often should I have my roof inspected in Western North Carolina?", a: "We recommend a professional roof inspection at least once a year, plus after any major storm. WNC weather — wind, hail, ice, and heavy rain — can cause damage that isn't visible from the ground." },
      { q: "Do you offer free estimates?", a: "Yes. Highlander provides free estimates for standard residential roofing projects in Franklin, Highlands, Cashiers, Sylva, and surrounding Western NC areas. Specialty assessments (forensic or insurance-specific) may include a fee — we'll let you know upfront." },
      { q: "How long does a roof inspection take?", a: "Most residential inspections take 45 to 90 minutes, including a walk-through with you afterward to review findings and photos." },
    ],
  },
  {
    id: "repairs",
    label: "Roof Repairs",
    items: [
      { q: "Can a leak be repaired, or do I need a full roof replacement?", a: "It depends on the age of the roof, the extent of the damage, and the underlying decking condition. Many leaks can be repaired affordably. Get My Questions Answered for a project-specific assessment before assuming a replacement is needed." },
      { q: "Do you repair other contractors' roofs?", a: "Yes. We frequently repair roofs we didn't install, including correcting workmanship issues from storm chasers or out-of-state crews." },
      { q: "How quickly can you respond to a roof repair?", a: "Timing depends on the roof condition, weather, access, and current scheduling. For active water intrusion, call during staffed business hours and explain what is happening; outside office hours, send a request for follow-up." },
    ],
  },
  {
    id: "replacement",
    label: "Roof Replacement",
    items: [
      { q: "How long does a roof replacement take?", a: "Most residential roof replacements in WNC take 1 to 3 days of on-site work, depending on size, pitch, and material. Complex metal or specialty systems may take longer." },
      { q: "What roofing materials do you install?", a: "Asphalt shingles (CertainTeed), standing-seam and exposed-fastener metal, synthetic slate and shake, and specialty systems suited to the WNC climate and elevation." },
      { q: "Will you remove my old roof or roof over it?", a: "We strongly recommend a full tear-off and replacement. Roofing over existing layers hides decking issues and can void manufacturer warranties." },
    ],
  },
  {
    id: "storm",
    label: "Storm Damage",
    items: [
      { q: "What should I do immediately after a storm?", a: "Document any visible damage with photos, avoid climbing on the roof yourself, and call Highlander to request a free estimate for storm-damage repair. We'll review the situation and explain the appropriate next step." },
      { q: "Will my insurance cover storm damage to my roof?", a: "It depends on your policy, the cause of damage, and the age of the roof. Many WNC homeowners are covered for wind, hail, and falling-tree damage. We'll help you understand what's likely covered, but your carrier makes the final determination." },
    ],
  },
  {
    id: "insurance",
    label: "Insurance Claims",
    items: [
      { q: "Do you work with my insurance company?", a: "We can document observed roof damage, provide photos and a contractor scope, and coordinate with an adjuster when appropriate. Your carrier makes coverage and claim decisions; Highlander does not act as a public adjuster." },
      { q: "Should I call my insurance company before calling you?", a: "You can start by requesting a free Highlander estimate. We'll review the roofing concern and explain the appropriate next step before you decide how to proceed with a claim." },
    ],
  },
  {
    id: "emergency",
    label: "Emergency Roof Leaks",
    items: [
      { q: "What counts as an urgent roofing problem?", a: `Active interior leaks, missing roofing after a storm, tree impact, or another condition allowing water into the home needs prompt attention. Call ${PHONE_DISPLAY} during staffed business hours; for an immediate life-safety hazard, contact emergency services.` },
      { q: "Do you offer emergency tarping?", a: "Yes. When safe weather conditions allow, we can tarp a damaged roof to stop further water intrusion until permanent repairs can be completed." },
    ],
  },
  {
    id: "metal",
    label: "Metal Roofing",
    items: [
      { q: "Is metal roofing a good choice for the WNC mountains?", a: "Metal is an excellent choice for many Western NC homes — it sheds snow and ice well, performs in high winds, and can last 40+ years with proper installation. We'll help you decide if it's the right fit for your home and budget." },
      { q: "How much more does a metal roof cost compared to shingles?", a: "Metal typically costs more upfront than asphalt shingles, but lasts longer. The exact difference depends on the system you choose. Get my written estimate for a side-by-side comparison." },
    ],
  },
  {
    id: "shingle",
    label: "Shingle Roofing",
    items: [
      { q: "What brand of shingles do you install?", a: "We specialize in CertainTeed shingles as a CertainTeed ShingleMaster contractor. Other premium brands can be sourced on request." },
      { q: "How long do asphalt shingles last in Western NC?", a: "Quality dimensional asphalt shingles typically last 25 to 30 years with proper installation and ventilation. Premium shingles can last longer." },
    ],
  },
  {
    id: "commercial",
    label: "Commercial Roofing",
    items: [
      { q: "Do you handle commercial roofing projects?", a: "Yes. Highlander installs and repairs TPO, EPDM, metal, and modified-bitumen systems for commercial properties throughout Western North Carolina." },
      { q: "Can you work around our business hours?", a: "Absolutely. We schedule commercial work to minimize disruption — including evenings, weekends, or phased crews when needed." },
    ],
  },
  {
    id: "residential",
    label: "Residential Roofing",
    items: [
      { q: "What areas do you serve for residential roofing?", a: "Franklin, Highlands, Cashiers, Sylva, and the surrounding Western North Carolina counties — Macon, Jackson, Swain, Haywood, and nearby." },
      { q: "Will my home be protected during the project?", a: "Yes. We protect landscaping, gutters, siding, and the work area with tarps and equipment placement. We clean up daily and perform a magnetic nail sweep at completion." },
    ],
  },
  {
    id: "gutters",
    label: "Gutters",
    items: [
      { q: "Do you install and replace gutters?", a: "Yes. We install seamless aluminum gutters and gutter guards as part of roofing projects or as standalone work. Contact us for a project-specific quote." },
      { q: "Why are gutters important in the WNC mountains?", a: "Heavy mountain rainfall and steep terrain make proper drainage critical. Well-designed gutters protect your foundation, siding, and landscaping from water damage." },
    ],
  },
  {
    id: "construction",
    label: "Construction Projects",
    items: [
      { q: "What construction projects do you take on?", a: "Home additions, renovations, outdoor living spaces, decks, porches, sunrooms, and exterior improvements. We focus on projects that benefit from the same accountability and craft standards as our roofing work." },
      { q: "Are you licensed to perform general construction?", a: "Yes. Highlander Building Services operates under an NC General Contractor license, fully insured." },
    ],
  },
  {
    id: "additions",
    label: "Home Additions",
    items: [
      { q: "How long does a home addition typically take?", a: "Most additions take 8 to 16 weeks from groundbreaking, depending on size, complexity, permitting, and material lead times. We'll provide a project-specific schedule before work begins." },
      { q: "Do you handle design as well as construction?", a: "Yes. Highlander offers in-house design services through our paid, three-phase Design & Consultation Agreement — scope, plans and 3D views, then a permit set — so your project is fully defined before construction pricing is finalized." },
    ],
  },
  {
    id: "outdoor",
    label: "Outdoor Living",
    items: [
      { q: "What outdoor living projects do you build?", a: "Decks, screened porches, covered patios, pergolas, and outdoor entertaining spaces designed to handle WNC weather and complement the character of your home." },
      { q: "Can you build outdoor structures on sloped mountain lots?", a: "Yes. Sloped lots are a Highlander specialty — we engineer foundations, drainage, and framing for the realities of mountain terrain." },
    ],
  },
  {
    id: "service-areas",
    label: "Service Areas",
    items: [
      { q: "What towns and counties do you serve?", a: "Franklin, Highlands, Cashiers, Sylva, and the surrounding Western North Carolina region — including Macon, Jackson, Swain, and Haywood counties." },
      { q: "Do you travel outside Western North Carolina?", a: "We focus on Western NC so we can stand behind every project. For projects outside our standard area, contact us and we'll let you know if we can help." },
    ],
  },
  {
    id: "financing",
    label: "Financing",
    items: [
      { q: "Do you offer financing for roofing or construction?", a: "Financing may be available for qualifying projects. Availability, terms, and approval are determined by the lender; ask Highlander about the options currently available for your project." },
    ],
  },
  {
    id: "warranties",
    label: "Warranties",
    items: [
      { q: "What warranties do you offer?", a: "Highlander backs our workmanship with a written warranty, in addition to the manufacturer warranties that come with your roofing or building materials. Specific terms vary by project — your estimator will walk you through everything before signing." },
    ],
  },
  {
    id: "timelines",
    label: "Project Timelines",
    items: [
      { q: "How quickly can you start my project?", a: "Lead times vary by season and project type. Storm work and active leaks are prioritized. For planned roofing or construction work, your estimator will give you a realistic start window when we provide your estimate." },
    ],
  },
  {
    id: "cleanup",
    label: "Cleanup",
    items: [
      { q: "What does cleanup look like at the end of a project?", a: "Daily site cleanup during the project, a final detailed cleanup, and a magnetic nail sweep on roofing jobs. We leave the property the way we'd want our own home left." },
    ],
  },
  {
    id: "permits",
    label: "Permits",
    items: [
      { q: "Do I need a permit for my roof or construction project?", a: "Permit requirements depend on the jurisdiction and scope. When permitting is required and included in Highlander's scope, the project team coordinates the applicable permit and inspection steps." },
    ],
  },
  {
    id: "skylights",
    label: "Skylights & Sun Tunnels",
    items: [
      { q: "Do you install and replace skylights?", a: "Yes. We install, replace, and re-flash skylights and sun tunnels as part of a roof replacement or as standalone work. On any re-roof with existing skylights we recommend replacing them at the same time so the flashing is fully integrated with the new roof." },
      { q: "Can you fix a leaking skylight?", a: "Almost always. Most 'leaking skylights' are actually flashing failures at the curb. We diagnose the real source, re-flash to spec, and only recommend a full skylight replacement when the unit itself has failed." },
    ],
  },
  {
    id: "design",
    label: "Design & Planning Services",
    items: [
      { q: "Do you offer design services for additions and outdoor living projects?", a: "Yes. Highlander offers in-house design through a paid, three-phase Design & Consultation Agreement: scope discovery, plans and 3D views, and a permit-ready set. This is how we make sure your project is fully defined before we finalize construction pricing." },
      { q: "How much do design services cost?", a: "Design fees are quoted per project after we understand scope. We don't publish generic pricing because a small deck plan and a full addition design aren't the same project. Contact us and we'll walk you through the phases and what to expect." },
      { q: "Can I use plans I already have?", a: "Yes. If you already have designer or engineer plans, we can price and build from them. If plans need refinement or a permit set, we can also step in through our design phases to finish them." },
    ],
  },
  {
    id: "getting-started",
    label: "How to Start a Project",
    items: [
      { q: "How do I get started with Highlander?", a: `The easiest path is to request a free estimate or consultation online, or call ${PHONE_DISPLAY}. A local team member will reach out to discuss your project and the appropriate next step.` },
      { q: "What should I have ready for the first conversation?", a: "Just the basics: the property address, what you're seeing or want to build, and your rough timing. If you already have plans, photos, or an insurance claim number, share those too — but none of it is required to get started." },
      { q: "What if I'm still early and just exploring ideas?", a: "That's a great time to reach out. Early conversations help us right-size the project, flag anything that could affect budget or timeline, and — if design work is needed — start you on the right phase." },
    ],
  },
  {
    id: "plans",
    label: "Plans vs. No Plans",
    items: [
      { q: "I don't have plans yet — can we still talk?", a: "Absolutely. Most construction and outdoor-living projects start without plans. We'll listen to what you want, walk the property, and recommend whether you're ready for construction pricing or need to move through our design phases first." },
      { q: "I already have complete plans — can you just price and build?", a: "Yes. If your plans are complete, permit-ready, and reflect the finishes and specifications you want, we can move straight to a construction estimate. If anything is missing, we'll flag it up front rather than surprise you during construction." },
      { q: "I have partial plans or old sketches — what now?", a: "Very common. We'll review what you have, tell you honestly what's usable, and recommend the design phase that gets you from where you are to a build-ready set." },
    ],
  },
  {
    id: "contact",
    label: "Contacting Highlander",
    items: [
      { q: "How do I get in touch?", a: `Call ${PHONE_DISPLAY}, request a free estimate or consultation online, or use the contact form on the Contact page. Someone from our local Western NC team will follow up personally.` },
      { q: "What are your hours?", a: "Our office is staffed during standard business hours, and we respond to storm and active-leak calls outside of hours when possible. The fastest response is usually a phone call — voicemails after hours are checked first thing." },
      { q: "Do you have a showroom I can visit?", a: "Yes — two. Our Franklin and Sylva showrooms are both open Monday through Friday, 8:00 AM to 5:00 PM, with roofing, skylight, gutter, and siding samples on display. Walk in or call ahead so your estimator is on site when you arrive. Addresses and directions are on our Locations pages." },
    ],
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: categories.flatMap((c) =>
    c.items.map((qa) => ({
      "@type": "Question",
      name: qa.q,
      acceptedAnswer: { "@type": "Answer", text: qa.a },
    }))
  ),
};

const FAQ = () => {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <>
      <SEOHead
        title="FAQ — Roofing & Construction Questions | Highlander"
        description="Answers to common questions on roofing, repairs, storm damage, insurance, additions, warranties, and permits in Western NC."
        path="/faq"
        jsonLd={[
          organizationSchema(),
          breadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "FAQ", url: "/faq" },
          ]),
          faqJsonLd,
        ]}
      />
      <Header />
      <PageBreadcrumbs items={[{ name: "Home", url: "/" }, { name: "FAQ", url: "/faq" }]} />
      <main id="main-content">
        {/* HERO */}
        <section className="bg-heritage-charcoal pt-32 md:pt-40 pb-14 md:pb-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: "url('/tartan.webp')", backgroundSize: "300px auto" }} />
          <div className="container-tight relative z-10">
            <span className="text-caption md:text-body-xs font-body font-bold uppercase tracking-[0.3em] text-[hsl(var(--gold-ink))] block mb-4">
              Homeowner Questions, Answered
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6 max-w-3xl">
              Frequently Asked <span className="text-[hsl(var(--gold-ink))]">Questions</span>
            </h1>
            <p className="text-white/95 text-lg md:text-xl max-w-2xl leading-relaxed font-body">
              Practical answers about roofing, repairs, storm damage, insurance, construction, and home projects in Western North Carolina. For project-specific guidance, contact Highlander directly.
            </p>
          </div>
        </section>

        <TrustStrip />

        {/* CATEGORY NAV */}
        <section className="bg-secondary border-y border-border sticky top-[var(--header-height,80px)] z-30">
          <div className="container-tight py-3 overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {categories.map((c) => (
                <a key={c.id} href={`#${c.id}`} className="text-xs md:text-sm font-body font-bold uppercase tracking-wider px-3 py-2 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-sm transition-colors whitespace-nowrap">
                  {c.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ CONTENT */}
        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl space-y-14 md:space-y-16">
            {categories.map((cat) => (
              <div key={cat.id} id={cat.id} className="scroll-mt-32">
                <div className="flex items-center gap-3 mb-6">
                  <HelpCircle className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">{cat.label}</h2>
                </div>
                <div className="border-t border-border">
                  {cat.items.map((qa, i) => {
                    const key = `${cat.id}-${i}`;
                    const isOpen = open === key;
                    return (
                      <div key={key} className="border-b border-border">
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : key)}
                          aria-expanded={isOpen}
                          className="w-full text-left py-5 md:py-6 flex items-start justify-between gap-6 group"
                        >
                          <span className="font-heading font-bold text-foreground text-base md:text-lg leading-snug group-hover:text-primary transition-colors">
                            {qa.q}
                          </span>
                          <ChevronDown className={`w-5 h-5 text-muted-foreground flex-shrink-0 mt-1 transition-transform ${isOpen ? "rotate-180 text-primary" : ""}`} aria-hidden="true" />
                        </button>
                        {/* Keep every answer in the server/prerendered HTML for
                            search and accessibility; only the visual height is collapsed. */}
                        <motion.div
                          initial={false}
                          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                          transition={{ duration: 0.25 }}
                          aria-hidden={!isOpen}
                          className="overflow-hidden"
                        >
                          <p className="text-muted-foreground font-body leading-relaxed pb-6 pr-10">
                            {qa.a}
                          </p>
                        </motion.div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="section-padding bg-primary">
          <div className="container-tight text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-primary-foreground mb-8 max-w-xl mx-auto">
              Every home is different. For specific guidance on your roof, repair, or construction project, contact Highlander directly — a real WNC team member will answer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-inspection" className="btn btn-primary btn-md">
                Get My Written Estimate <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a href={PHONE_TEL} aria-label={`Call Highlander Building Services at ${PHONE_PLAIN}`} className="btn btn-secondary btn-md btn-on-dark">
                <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>
        <InspectionForm />

      <RelatedLinks
          eyebrow="Keep Exploring"
          heading="Related pages you may find useful"
          columns={2}
          links={[
            { label: "Roofing Services Hub", href: "/roofing", description: "Full roofing division overview" },
            { label: "Roofing Cost Guide (2026)", href: "/roofing-cost-western-nc", description: "What a new roof costs in Western NC" },
            { label: "Roof Repair in Western NC", href: "/roofing/roof-repair", description: "Repair scope and timelines" },
            { label: "Roof Replacement Options", href: "/roofing/roof-replacement", description: "Materials, planning, and process" },
            { label: "Construction Division", href: "/construction", description: "Additions, renovations, and outdoor living" },
            { label: "Design & Planning Services", href: "/construction/design", description: "Design agreements and planning" },
            { label: "Roofing for Property Managers & HOAs", href: "/roofing/property-managers", description: "Photo reports and scheduled upkeep" },
            { label: "Get My Questions Answered", href: "/contact", description: "Reach a project advisor" },
            { label: "Request an Inspection", href: "/request-inspection", description: "Get a written scope and estimate" }
          ]}
        />
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default FAQ;