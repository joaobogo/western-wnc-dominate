import { PHONE_DISPLAY, PHONE_TEL } from "@/data/business";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, CheckCircle, Shield, Wind, Snowflake, Home, ChevronRight } from "lucide-react";
import metalImg from "@/assets/gallery/metal-005.webp";
import metalMobileHero from "@/assets/heroes/metal-mobile.webp";
import SEOHead, { buildPageSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import ProofKit from "@/components/conversion/ProofKit";
import Footer from "@/components/Footer";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import InspectionForm from "@/components/InspectionForm";
import AttributedReviews from "@/components/trust/AttributedReviews";
import BuilderPromoBlock from "@/components/builder/BuilderPromoBlock";
import CTABlock from "@/components/CTABlock";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getServiceTownEntriesForService, isServiceTownIndexable, serviceTownHref } from "@/data/service-town-content";
import { getTownBySlug } from "@/data/towns";
import AnswerBlock from "@/components/seo/AnswerBlock";
import FastLeadForm from "@/components/FastLeadForm";
import FinancingTeaser from "@/components/conversion/FinancingTeaser";
import ServiceAreasLine from "@/components/seo/ServiceAreasLine";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import ServiceInternalLinks from "@/components/ServiceInternalLinks";
import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import ServiceSubtopics from "@/components/service/ServiceSubtopics";
import { metalSubtopics } from "@/data/service-subtopics";
import ProjectSpotlight from "@/components/conversion/ProjectSpotlight";
import NextStepLine from "@/components/conversion/NextStepLine";
import WhoShowsUpLine from "@/components/trust/WhoShowsUpLine";

import HeroActions from "@/components/hero/HeroActions";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
const faqs = [
  { q: "How do I get a metal roof quote?", a: `Call ${PHONE_DISPLAY} or send the short form on this page. We visit, measure every roof plane, check the decking from the attic where we can, photograph the conditions and talk through panel type, gauge, finish and snow retention. You then get a free written estimate that lists the metal system, underlayment, flashing and trim, snow retention, and a per-sheet decking rate agreed before tear-off.` },
  { q: "How long does a metal roof last in Western NC?", a: "A properly installed metal roof can last 40 years or more when it is a correctly specified standing seam system. When that lifespan gets cut short in the field, the cause is almost always workmanship at flashings and terminations — not panel failures." },
  { q: "Is metal louder than asphalt inside the home?", a: "Properly installed metal over solid decking and underlayment is not noticeably louder than asphalt. The 'tin roof' sound comes from open framing, not residential metal systems." },
  { q: "Can metal go directly over my existing roof?", a: "Sometimes, but in these mountains we almost always recommend a full tear-off so we can inspect the deck, replacing rotted sheets where we find them, and install proper underlayment before panels go down." },
  { q: "How is metal priced versus asphalt?", a: "Upfront, metal is typically 1.5–2.5× the cost of dimensional asphalt. Over 30+ years, its longevity usually makes it the cheaper roof per year once you include replacement cycles, which is where the long-term value comes from." },
  { q: "Standing seam or exposed fasteners: which metal profile is right for a mountain home?", a: "For most high-end mountain homes, the right metal roofing profile is standing seam (concealed fastener). Exposed-fastener panels still have a place on outbuildings, simple gable roofs, and budget-driven projects." },
];

const MetalRoofing = () => {
  // Only towns whose metal-roofing page is indexable get a card — a noindex
  // page would just link back to this division page.
  const pairings = getServiceTownEntriesForService("metal-roofing").filter((p) =>
    isServiceTownIndexable(p.townSlug, p.serviceSlug),
  );
  return (
    <>
      <SEOHead
        title="WNC Metal Roofing Contractors | Free Estimate | Highlander"
        description={`Metal roofing contractors in Western NC: standing seam from $1,300 per square installed. Free written estimate after we measure. Call ${PHONE_DISPLAY}.`}
        path="/roofing/metal"
        jsonLd={buildPageSchema({
          type: "service",
          service: {
            name: "Metal Roofing",
            description: "Standing seam and exposed-fastener metal roofing across Western North Carolina.",
            url: "/roofing/metal",
            areaServed: "Western North Carolina",
          },
          breadcrumbs: [
            { name: "Home", url: "/" },
            { name: "Roofing", url: "/roofing" },
            { name: "Metal Roofing", url: "/roofing/metal" },
          ],
          faqs: faqs.map((f) => ({ question: f.q, answer: f.a })),
        })}
      />
      <Header />
      <ServicePageTemplate
        subtopics={
          <ServiceSubtopics
            heading="Installation and repair in Western NC"
            intro="Metal roofing splits into two jobs that need different work and different pricing. When the exterior is part of the project, the same team scopes metal roofing and siding together, including soffit and fascia."
            items={metalSubtopics}
          />
        }
        alternateSurfaces={false}
        beforeHero={
          <PageBreadcrumbs
            items={[
              { name: "Home", url: "/" },
              { name: "Roofing", url: "/roofing" },
              { name: "Metal Roofing", url: "/roofing/metal" },
            ]}
          />
        }
        hero={
          <section className="relative min-h-[65vh] md:min-h-[85vh] flex items-end overflow-hidden hero-legible">
            <div className="absolute inset-0">
              <picture>
                <source media="(max-width: 767px)" srcSet={metalMobileHero} />
                <img width={1600} height={1067} decoding="async" src={metalImg} alt="Standing seam metal roof on a Western North Carolina mountain home" className="w-full h-full object-cover object-[50%_30%] md:object-center" loading="eager" />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.75)] via-[hsl(var(--hero-overlay)/0.45)] to-[hsl(var(--hero-overlay)/0.2)]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.65)] via-transparent to-[hsl(var(--hero-overlay)/0.25)]" />
            </div>

            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.6)] to-[hsl(var(--heritage-green)/0)] z-10" />
            <motion.div className="absolute left-0 top-0 w-[2px] z-20" style={{ background: "linear-gradient(to bottom, hsl(var(--highland-gold)), hsl(var(--highland-gold) / 0))" }} initial={{ height: "0%" }} animate={{ height: "100%" }} transition={{ duration: 0.4, delay: 0.3 }} />

            <div className="relative z-10 w-full px-5 md:px-8 lg:px-16 pt-24 md:pt-40 pb-14 md:pb-20">
              <div className="max-w-3xl">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.3 }} className="flex items-center gap-3 mb-6">
                  <Link to="/roofing" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                    <div className="w-7 h-7 rounded-sm bg-white/10 flex items-center justify-center"><Home className="w-4 h-4 text-white" aria-hidden="true" /></div>
                    <span className="text-caption font-body font-semibold uppercase tracking-[0.2em] text-white/85">Roofing</span>
                  </Link>
                  <ChevronRight className="w-4 h-4 text-white/90" aria-hidden="true" />
                  <span className="text-caption font-body font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold-ink))]">Metal Roofing</span>
                </motion.div>

                <div className="overflow-hidden mb-2">
                  <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.05] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                    Metal Roofing Contractors in Western NC
                  </motion.h1>
                </div>
                <div className="overflow-hidden mb-8">
                  <motion.h2 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.05] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                    Built for Mountain Weather.
                  </motion.h2>
                </div>

                <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="text-base md:text-lg text-white/90 max-w-xl mb-10 leading-relaxed font-body font-medium drop-shadow-sm">
                  Western North Carolina metal roofing designed to withstand elevation, wind, snow load, and heavy rainfall. Standing seam and exposed-fastener systems are specified and installed as a complete system by a licensed contractor and a knowledgeable team.
                </motion.p>

                <HeroActions location="metal_hero" />
                <HeroTrustLine className="mt-4 md:mt-6" />
              </div>
            </div>
          </section>
        }
        quickAnswer={
          <>
          <AnswerBlock
            question="Who installs metal roofs in Western North Carolina?"
            answer="Highlander Building Services is a licensed metal roofing contractor based in Franklin, installing standing seam and exposed-fastener metal roofs across Western North Carolina. Standing seam runs $1,300–$2,100 per square installed and exposed-fastener panels $650–$1,100. We measure the roof and give you a free written estimate before any work starts."
            points={["Standing seam and exposed-fastener systems", "Weather resistance designed for wind, snow load, and heavy mountain rainfall", "Installed as a full system, not panels alone", "Free on-site assessment before any recommendation"]}
          />
          <section className="section-padding bg-secondary" id="metal-roof-quote" aria-labelledby="metal-roof-quote-heading">
            <div className="container-tight max-w-2xl">
              <h2 id="metal-roof-quote-heading" className="section-heading mb-3">Get a metal roof quote</h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-6">
                Send three quick fields or call{" "}
                <a href={PHONE_TEL} className="font-semibold text-primary underline underline-offset-4">{PHONE_DISPLAY}</a>.
                We measure the roof and put the system, gauge, finish and snow retention in a free written estimate.
                Compare the panels first in{" "}
                <Link to="/blog/standing-seam-vs-exposed-fastener" className="font-semibold text-primary underline underline-offset-4">standing seam vs exposed fastener</Link>
                , or see{" "}
                <Link to="/roofing/metal/cost" className="font-semibold text-primary underline underline-offset-4">metal roofing cost per square</Link>
                {" "}and the full{" "}
                <Link to="/roofing-cost-western-nc" className="font-semibold text-primary underline underline-offset-4">North Carolina roof cost guide</Link>.
              </p>
              <FastLeadForm ctaLabel="Get My Metal Roof Quote" serviceLabel="Metal Roofing" />
            </div>
          </section>
          </>
        }
        whatWeDo={
          <section className="section-padding bg-background">
            <div className="container-tight grid md:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: "Durable, long-life system", body: "High-quality metal roofing is designed as a forever roof — substrate, underlayment, panels, and trims specified together for long-term performance, so the warranty actually holds." },
                { icon: Wind, title: "Wind-rated", body: "Standing seam panels with hidden clips resist uplift across the Highlands Plateau and exposed mountain ridgelines." },
                { icon: Snowflake, title: "Snow & ice planned", body: "Snow retention designed into the system at walkways, entries, and outdoor living spaces — not bolted on after the fact." },
              ].map((b) => (
                <div key={b.title} className="border border-border rounded-lg p-6">
                  <b.icon className="w-8 h-8 text-[hsl(var(--gold-ink))] mb-3" />
                  <div className="font-heading font-bold text-xl mb-2">{b.title}</div>
                  <p className="text-muted-foreground">{b.body}</p>
                </div>
              ))}
            </div>
          </section>
        }
        whatsIncluded={
          <section className="section-padding bg-muted/20">
            <div className="container-tight max-w-4xl">
              <div className="text-center mb-10 md:mb-14">
                <span className="eyebrow mb-3 block">What We Install</span>
                <h2 className="section-heading mb-4">A Complete Metal Roof<br className="hidden md:block" /> System, Not Just Panels.</h2>
              </div>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                {[
                  "A standing seam roof (concealed fastener) — the premium choice for design-forward mountain homes",
                  "Exposed-fastener metal panels — appropriate for outbuildings and budget-driven projects",
                  "Full ice-and-water shield underlayment, well past code minimum at eaves and valleys",
                  "Snow retention designed for the specific roof, not stocked as a one-size accessory",
                  "Coordinated trim and termination detailing to the manufacturer's specifications, so warranties hold across the full assembly",
                  "ARB submission packages for club community projects",
                ].map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--gold-ink))] shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-foreground/80 font-body leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        }
        costContext={
          <>
            <div className="container-tight pt-0 pb-4">
              <p className="font-body text-body text-muted-foreground">
                Want real numbers?{" "}
                <Link to="/roofing/metal/cost" className="text-primary font-bold hover:underline">
                  See metal roofing cost in Western NC (2026)
                </Link>{" "}
                — installed price per square for standing seam, exposed fastener, and metal shingles.
              </p>
            </div>
            <div className="container-tight pt-0 pb-8 md:pb-12">
              <FinancingTeaser serviceLabel="metal roofing" />
            </div>
          </>
        }
        process={
          <>
            <ProjectSpotlight
              slugs={["standing-seam-metal-dark-bronze-highlands"]}
              heading="A Recent Standing Seam Roof in Highlands."
            />
            <ProofKit topic="metal" photos />
            <InspectionForm />
          </>
        }
        proof={
          <>
            <NextStepLine context="metal-roofing" />
            <div className="container-tight pt-16 md:pt-20">
              <AttributedReviews services={["metal-roofing"]} heading="What homeowners say about our metal roofing work" />
            </div>
            <WhoShowsUpLine />
            <BuilderPromoBlock
              variant="band"
              preset="metal_upgrade"
              title="Configure your standing seam project"
              body="An optional guided pathway for homeowners upgrading to metal. Specify profile, color direction, snow guards, and mountain-exposure detailing — we use it to prepare a precise on-site assessment."
              ctaLabel="Build Your Metal Roof Plan"
            />
            <ConversionTrustBlock variant="band" category="roofing" />
          </>
        }
        faq={
          <section className="section-padding bg-background">
            <div className="container-tight max-w-4xl">
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 md:mb-14">
                <span className="eyebrow mb-3 block">Metal Roofing FAQs</span>
                <h2 className="section-heading mb-4">Frequently Asked Questions About{" "}<br className="hidden md:block" /> Metal Roofing.</h2>
              </motion.div>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((f, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                    <AccordionItem value={`m-${i}`} className="bg-card border border-border rounded-sm px-5 md:px-7 data-[state=open]:border-primary/15 data-[state=open]:shadow-flat transition-[color,background-color,border-color,opacity,transform] duration-300">
                      <AccordionTrigger className="py-5 md:py-6 hover:no-underline gap-4">
                        <span className="font-heading font-semibold text-foreground text-body-sm leading-snug text-left">{f.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-6 pr-2">
                        <p className="text-muted-foreground text-sm leading-relaxed font-body">{f.a}</p>
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </div>
          </section>
        }
        coverage={
          <>
            {pairings.length > 0 && (
              <section className="section-padding bg-background">
                <div className="container-tight">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">Metal roofing by town</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {pairings.map((p) => {
                      const t = getTownBySlug(p.townSlug);
                      if (!t) return null;
                      return (
                        <Link key={p.townSlug} to={serviceTownHref(p.townSlug, "metal-roofing")} className="border border-border rounded-lg p-5 hover:border-accent transition-colors group">
                          <div className="text-sm text-[hsl(var(--gold-ink))] mb-1">{t.county}</div>
                          <div className="font-heading font-bold group-hover:text-[hsl(var(--gold-ink))] transition-colors">Metal Roofing in {t.name}, NC</div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </section>
            )}
            <ServiceInternalLinks title="Metal Roofing" slug="metal-roofing" />
            <ServiceAreasLine />
            {/* HL-11 (Site Fix Spec, 17 Dec 2026) */}
            <p className="container-rhythm max-w-7xl pb-8 font-body text-body text-foreground">
              Standing seam is a common choice up on the plateau and in Haywood County: see{" "}
              <Link to="/service-areas/highlands-nc" className="text-primary underline underline-offset-4">Highlands roofing</Link> and{" "}
              <Link to="/service-areas/waynesville-nc" className="text-primary underline underline-offset-4">Waynesville metal roofing</Link>.
            </p>
          </>
        }
        cta={<>
        <CTABlock /></>}
      />
      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default MetalRoofing;
