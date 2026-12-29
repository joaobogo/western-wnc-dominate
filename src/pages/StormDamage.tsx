import CertainTeedPremierBadge from "@/components/trust/CertainTeedPremierBadge";
import { HERO_CTA } from "@/lib/cta-config";
import { PHONE_DISPLAY, PHONE_TEL } from "@/data/business";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Phone, Shield, Award, Clock, Star, Home,
  CheckCircle, AlertTriangle, Wrench, Droplets, Wind,
  ChevronRight, Eye, Search, ClipboardCheck, Hammer,
  BadgeCheck, CloudLightning, TreePine, FileText, Camera,
  Replace, ShieldCheck, Layers, MessageSquare, Zap
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEOHead, { serviceSchema, faqSchema, breadcrumbSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import ServiceSubtopics from "@/components/service/ServiceSubtopics";
import { stormSubtopics } from "@/data/service-subtopics";

import heroImg from "@/assets/gallery/asphalt-005.webp";
import heroImgAvif from "@/assets/gallery/asphalt-005.webp?w=640;960;1280;1600&format=avif&as=srcset";
import heroImgWebp from "@/assets/gallery/asphalt-005.webp?w=640;960;1280;1600&format=webp&as=srcset";
import HeroImage from "@/components/media/HeroImage";
import AnswerBlock from "@/components/seo/AnswerBlock";
import CostContextBlock from "@/components/conversion/CostContextBlock";
import SchedulingReality from "@/components/conversion/SchedulingReality";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import AttributedReviews from "@/components/trust/AttributedReviews";
import ServiceInternalLinks from "@/components/ServiceInternalLinks";
import UrgentActionSteps from "@/components/emergency/UrgentActionSteps";
import RepairPhotoProof from "@/components/emergency/RepairPhotoProof";
import FastLeadForm from "@/components/FastLeadForm";
import TownServiceLinks from "@/components/seo/TownServiceLinks";
import NextStepLine from "@/components/conversion/NextStepLine";
import WhoShowsUpLine from "@/components/trust/WhoShowsUpLine";

import HeroActions from "@/components/hero/HeroActions";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
import { ProjectProof, WhereWeWork } from "@/components/seo/MoneyPageLocalSections";
/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const damageTypes = [
  {
    icon: Wind,
    title: "Wind Damage",
    detail: "Mountain ridgelines and exposed elevations experience sustained gusts that lift, crack, and strip shingles, weakening the seal between courses — sometimes without visible ground-level evidence. A roof damaged by high winds often shows lifted edges, creased tabs, or exposed underlayment on slopes facing prevailing weather.",
  },
  {
    icon: CloudLightning,
    title: "Hail Impact",
    detail: "Hail doesn't always punch holes. More often it bruises shingles — breaking the granule surface and accelerating UV degradation. These impacts may be invisible from the ground but are clear to a trained eye up close.",
  },
  {
    icon: Droplets,
    title: "Heavy Rain & Water Intrusion",
    detail: "Prolonged mountain rain events test every seal, flashing joint, and penetration on your roof. Water follows the path of least resistance — and after a storm, that path may have changed. Interior stains, attic moisture, and soffit dripping all indicate breach points.",
  },
  {
    icon: TreePine,
    title: "Falling Debris & Tree Impact",
    detail: "Overhanging limbs, wind-thrown branches, and fallen trees cause punctures, structural damage, and displaced flashing. Even smaller branches can crack ridge caps or dislodge vent covers, creating entry points for water during the next rain.",
  },
];

const assessmentProcess = [
  {
    icon: Eye,
    title: "Full Roof & Property Inspection",
    detail: "We inspect every slope, penetration, flashing point, ridge, valley, and transition — not just the area where damage is visible. Storm damage is rarely limited to one spot.",
  },
  {
    icon: Camera,
    title: "Comprehensive Photo Documentation",
    detail: "Every finding is photographed with detail and context shots. This documentation serves your insurance claim and gives you a permanent record of what was found and where.",
  },
  {
    icon: ClipboardCheck,
    title: "Written Damage Report",
    detail: "You receive a clear, written summary of all damage identified — categorized by severity, location, and recommended action. We list pre-existing wear separately. No vague language, no inflated urgency.",
  },
  {
    icon: MessageSquare,
    title: "Honest Recommendation",
    detail: "We tell you what needs immediate attention, what can be monitored, and whether repair or replacement is the better path. If your roof weathered the storm well, we'll tell you that too.",
  },
];

const repairVsReplace = {
  repair: [
    "Damage is limited to one slope or a specific area",
    "Missing shingles can be matched and replaced in-kind",
    "Flashing or penetration damage is isolated and repairable",
    "Underlying decking and structure are sound",
    "The roof is under 15 years old with no prior systemic issues",
  ],
  replace: [
    "Multiple slopes show widespread shingle damage",
    "Hail has bruised shingles across large areas, compromising granule integrity",
    "Decking is soft, water-damaged, or structurally compromised",
    "The roof was already aging and the storm accelerated its timeline",
    "Insurance assessment supports full replacement scope",
  ],
};

const insurancePoints = [
  "Complete photo documentation of all identified damage with measurements",
  "Written damage report with findings organized by location and severity",
  "Material and labor scope documentation for your adjuster's review",
  "On-site availability to walk the roof with your insurance adjuster",
  "Supplemental documentation if the initial adjuster assessment misses covered damage",
];

const faqs = [
  // 15 Dec 2026 (GSC: this page drew storm searches from Denver, Mooresville and Shelby NC
  // while "storm damage roof repair macon nc" sat at 18). Local facts only: the Franklin
  // office, the Sylva showroom and the four-step assessment described on this page.
  { q: "Do you repair roofs after a storm in Macon and Jackson County?", a: "Yes. From our Franklin office and Sylva showroom, our roofers inspect and repair roofs after wind, hail and fallen limbs, and fix the roof leaks that follow, in Franklin, Highlands, Cashiers, Sylva and the towns around them." },
  { q: "What does a roof inspection after a storm include?", a: "We inspect every slope, penetration, flashing point, ridge and valley, photograph each finding, and give you a written damage report that lists pre-existing wear separately, with an honest recommendation on repair or replacement." },
  { q: "Will you help with my insurance claim?", a: "We provide thorough documentation — photographs, written damage reports, and material/labor scopes — that supports your claim. We'll meet with your insurance adjuster on-site and provide supplemental documentation if the initial assessment misses covered damage. We do not file claims on your behalf or act as public adjusters." },
  { q: "Should I get a tarp on my roof right away?", a: "Temporary weather protection can help limit additional water entry, but it should only be installed when conditions are safe. Call Highlander during office hours to discuss the situation, and do not climb onto a wet or damaged roof yourself." },
  { q: "Can hail damage be invisible from the ground?", a: "Absolutely. Hail bruising — where the impact breaks the granule bond without visibly dislodging granules — is extremely common and virtually invisible from ground level. It accelerates aging and voids certain warranty protections. A professional roof inspection is the only reliable way to identify it." },
  { q: "Do I need to replace my whole roof if only part was damaged?", a: "Not necessarily. If damage is isolated to one area and we can match your existing materials, targeted repair is often the right approach. However, if damage is widespread or your roof was already near end-of-life, the storm may have simply accelerated a timeline that was already approaching. We'll give you an honest assessment either way." },
  { q: "Is roof replacement covered by home insurance?", a: "Sometimes. Policies are generally written for sudden damage, such as wind, hail or a fallen tree, and not for wear and age, and your policy and your insurer's adjuster decide what is covered. We document the damage with photos and a written scope, separating storm damage from pre-existing wear, so the claim is judged on what is actually on the roof. We can't promise an approval, and nobody honest can." },
  { q: "How long do I have to file a roof claim in North Carolina?", a: "Your policy sets the deadline, so check its section on what to do after a loss; most policies ask you to report damage promptly. Reporting soon after the storm also makes it easier to show the damage came from that event. If you are unsure, call your agent or insurer first, then call us to document the roof." },
  { q: "What does an insurance adjuster look at on a roof?", a: "Adjusters look for damage they can tie to the storm: hail bruises and fractured shingles, creased or missing tabs from wind, dented vents and metal, and damage from limbs. They also note the roof's age and existing wear. We can meet the adjuster on site with our photos and written scope so nothing on the roof is missed." },
  { q: "What if a tree fell on my roof?", a: "Keep people away from the affected area and do not climb onto the roof or attempt to remove the tree yourself. Contact the appropriate emergency service if there is an immediate safety hazard, then call Highlander during office hours to discuss roof assessment and repair options." },
];

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
const StormDamage = () => {
  return (
    <>
      <SEOHead
        title="Storm Damage Roof Repair & Insurance Claims | Highlander"
        description="Storm damage roof inspection and repair for Franklin, Highlands, Cashiers and Sylva homes, with photos and a written report you can share with your insurer."
        path="/roofing/storm-damage"
        jsonLd={[
          serviceSchema({ name: "Storm Damage Roofing", description: "Storm damage assessment and repair guidance across Western North Carolina.", url: "/roofing/storm-damage" }),
          breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }, { name: "Storm Damage", url: "/roofing/storm-damage" }]),
          faqSchema(faqs.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Header />
      <PageBreadcrumbs items={[{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }, { name: "Storm Damage", url: "/roofing/storm-damage" }]} />
      <main id="main-content">
        <ServicePageTemplate
          subtopics={
            <ServiceSubtopics
              heading="The storm damage repair process, from the storm to the settled claim"
              intro="Storm work runs in a sequence. Each stage has its own scope, and you should know which one you are in."
              items={stormSubtopics}
            />
          }
          alternateSurfaces={false}
          hero={
            <>
        {/* ─── HERO ─── */}
        <section className="relative min-h-[65vh] md:min-h-[85vh] flex items-end overflow-hidden hero-legible">
          <div className="absolute inset-0">
            <HeroImage src={heroImg} avifSrcSet={heroImgAvif} webpSrcSet={heroImgWebp} alt="Storm damage roof assessment in Western North Carolina" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.6)] via-[hsl(var(--hero-overlay)/0.3)] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.5)] via-transparent to-transparent" />
          </div>

          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.6)] to-[hsl(var(--heritage-green)/0)] z-10" />
          <motion.div className="absolute left-0 top-0 w-[2px] z-20" style={{ background: "linear-gradient(to bottom, hsl(var(--highland-gold)), hsl(var(--highland-gold) / 0))" }} initial={{ height: "0%" }} animate={{ height: "100%" }} transition={{ duration: 0.4, delay: 0.3 }} />

          <div className="relative z-10 w-full px-5 md:px-8 lg:px-16 hero-clears-header pb-24 md:pb-32">
            <div className="max-w-3xl">

              <div className="overflow-hidden mb-2">
                <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-[1.05] tracking-tight">
                  Storm Damage Roof Repair, Franklin to Highlands and Sylva
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-8">
                <motion.h2 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-[1.05] tracking-tight">
                  After the Storm. Before the Next One.
                </motion.h2>
              </div>

              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="text-body-lg md:text-body-xl text-white/85 max-w-xl mb-10 leading-relaxed font-body font-medium drop-shadow-sm">
                Storm damage repair across Western North Carolina: a documented assessment of wind or hail damage, repair or replacement guidance, and a local team you can contact directly.
              </motion.p>

              <HeroActions location="storm_damage_hero" />
              <HeroTrustLine className="mt-4 md:mt-6" />
              {/* One-line reason to call instead of writing (CRO Prompt 12) */}
              <p className="mt-3 text-body-xs md:text-body-xs font-body text-white/80 max-w-xl leading-snug">
                Storm damage can be stressful. Call during office hours to explain what happened, or send a request so the team can discuss the appropriate next step.
              </p>

              {/* Emergency pulse — unique to Storm Damage */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-10 flex items-center gap-4 p-4 bg-alert/20 border border-alert/20 rounded-sm max-w-md"
              >
                <div className="relative flex-shrink-0">
                  <div className="w-3 h-3 bg-alert rounded-full" />
                  <div className="absolute inset-0 w-3 h-3 bg-alert rounded-full animate-ping opacity-75" />
                </div>
                <div>
                  <div className="text-sm font-heading font-bold text-primary-foreground">Storm Damage Support</div>
                  <div className="text-caption text-primary-foreground font-body uppercase tracking-wider">Call {PHONE_DISPLAY} during office hours for storm damage support</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
            </>
          }
          quickAnswer={
            <>
        <UrgentActionSteps variant="storm" />
        <section className="section-padding bg-secondary tartan-bg">
          <div className="container-tight max-w-2xl">
            <div className="mb-6 text-center">
              <span className="eyebrow mb-3 block">No Active Water Intrusion?</span>
              <h2 className="section-heading mb-3">Request a Documented Damage Assessment.</h2>
              <p className="text-muted-foreground text-body-sm font-body leading-relaxed">
                If nothing is leaking right now, send three quick fields and we&apos;ll schedule an
                inspection with photo documentation for your records or your claim.
              </p>
            </div>
            <FastLeadForm
              ctaLabel="Get My Storm Damage Documented"
              serviceLabel="Storm Damage"
              urgencyOptions={["Water coming in now", "Within 48 hours", "This week", "Documenting for insurance"]}
            />
          </div>
        </section>
        <AnswerBlock
          question="What does storm damage to a mountain roof look like?"
          answer="After a storm in the mountains, the damage that matters most is often what you can't see from the ground: lifted shingles that have lost their seal, cracked flashing, and dented metal or gutters. We document it with photos and a written scope you can give your insurer. We don't file claims or act as adjusters. We handle storm damage repair in Franklin and across Macon County, and throughout Western NC."
          points={["Damage documentation for your insurance claim", "Temporary protection to stop further water intrusion", "Full repair or replacement once scope is set"]}
        />
        <aside aria-label="Recent storms we have responded to" className="container-tight max-w-4xl pb-12">
          <h2 className="font-heading font-bold text-xl text-foreground mb-2">Recent storms we&apos;ve responded to</h2>
          <p className="font-body text-muted-foreground leading-relaxed">
            On July 28, 2026, a Severe Thunderstorm Warning covered Highlands and southeastern Macon County.{" "}
            <Link to="/blog/highlands-nc-storm-damage-july-28-2026" className="font-semibold text-primary underline underline-offset-4">
              What Highlands homeowners should check after the July 28 storm
            </Link>{" "}
            walks through the ground-level signs of wind and hail damage and when to book an inspection.
          </p>
        </aside>
            </>
          }
          whatWeDo={
            <>
        {/* ─── OPENING STATEMENT ─── */}
        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="text-center">
              <div className="w-12 h-px mx-auto mb-8 bg-gradient-to-r from-transparent via-[hsl(var(--highland-gold))] to-transparent" />
              <p className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground leading-[1.2] mb-6 text-balance">
                Western North Carolina weather doesn't warn you. It tests your roof, and sometimes it wins.
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto mb-4">
                From strong winds along the Blue Ridge to summer hail in the foothills, storm damage in our region is both common and uniquely challenging. Highlander responds to storm damage calls across Western North Carolina with the same calm, thorough approach every time. No panic, no pressure: just honest answers, professional documentation, and clear options.
              </p>
              <div className="w-12 h-px mx-auto mt-8 bg-gradient-to-r from-transparent via-[hsl(var(--highland-gold))] to-transparent" />
            </motion.div>
          </div>
        </section>
        {/* ─── HOW STORM DAMAGE SHOWS UP — Amber-accented urgency cards ─── */}
        <section className="section-padding bg-secondary tartan-bg">
          <div className="container-tight">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12 md:mb-14">
              <span className="eyebrow mb-3 block text-[hsl(var(--gold-ink))] dark:text-highland-gold">Types of Storm Damage</span>
              <h2 className="section-heading mb-4">How Storm Damage<br className="hidden md:block" /> Shows Up on Your Roof.</h2>
              <p className="text-muted-foreground text-base font-body max-w-lg mx-auto">
                Not all storm damage is obvious. Some of the most consequential damage is invisible from ground level — which is why professional assessment matters.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {damageTypes.map((type, i) => (
                <motion.div key={type.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="group bg-card border border-border rounded-sm overflow-hidden hover:border-highland-gold/20 card-lift">
                  <div className="h-[2px] w-full bg-gradient-to-r from-highland-gold/0 via-highland-gold/30 to-highland-gold/0" />
                  <div className="p-6 md:p-7">
                    <div className="w-10 h-10 rounded-sm bg-highland-gold/6 flex items-center justify-center mb-5 group-hover:bg-highland-gold/12 transition-colors">
                      <type.icon className="w-5 h-5 text-[hsl(var(--gold-ink))] dark:text-highland-gold" />
                    </div>
                    <h3 className="font-heading font-bold text-foreground text-base mb-2.5 group-hover:text-[hsl(var(--gold-ink))] dark:group-hover:text-highland-gold transition-colors">{type.title}</h3>
                    <p className="text-muted-foreground text-body-xs leading-relaxed font-body">{type.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* ─── REPAIR VS. REPLACEMENT ─── */}
        <section className="section-dark tartan-dark relative overflow-hidden">
          <motion.div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.4), hsl(var(--highland-gold) / 0))" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} />
          <div className="section-padding">
            <div className="container-tight max-w-5xl">
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12">
                <span className="eyebrow mb-3 block text-[hsl(var(--gold-ink))]">Storm Recovery Guidance</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-[1.15] text-dark-section-foreground">
                  Repair the Damage.<br className="hidden md:block" /> Or Replace the Roof.
                </h2>
                <p className="text-dark-section-foreground text-base font-body max-w-lg mx-auto">
                  Whether to repair or replace depends on the extent of damage, your roof's age, and your long-term plans. Here's how we help you decide.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-5">
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-dark-section-border rounded-sm overflow-hidden">
                  <div className="h-[2px] w-full bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.4)] to-[hsl(var(--heritage-green)/0)]" />
                  <div className="p-6 md:p-7">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-sm bg-primary/8 flex items-center justify-center">
                        <Wrench className="w-4 h-4 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading font-bold text-dark-section-foreground text-lg">Targeted Repair</h3>
                    </div>
                    <ul className="space-y-3">
                      {repairVsReplace.repair.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle className="w-4 h-4 mt-0.5 text-primary/80 flex-shrink-0" aria-hidden="true" />
                          <span className="text-dark-section-foreground text-body-xs font-body leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/roofing/roof-repair" className="group inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--gold-ink))] mt-5 hover:opacity-80 transition-opacity font-body">
                      Learn About Roof Repair <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="border border-dark-section-border rounded-sm overflow-hidden">
                  <div className="h-[2px] w-full bg-gradient-to-r from-[hsl(var(--highland-gold)/0)] via-[hsl(var(--highland-gold)/0.4)] to-[hsl(var(--highland-gold)/0)]" />
                  <div className="p-6 md:p-7">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-sm bg-[hsl(var(--highland-gold)/0.08)] flex items-center justify-center">
                        <Replace className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading font-bold text-dark-section-foreground text-lg">Full Replacement</h3>
                    </div>
                    <ul className="space-y-3">
                      {repairVsReplace.replace.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle className="w-4 h-4 mt-0.5 text-[hsl(var(--highland-gold)/0.85)] flex-shrink-0" aria-hidden="true" />
                          <span className="text-dark-section-foreground text-body-xs font-body leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to="/roofing/roof-replacement" className="group inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--gold-ink))] mt-5 hover:opacity-80 transition-opacity font-body">
                      Learn About Roof Replacement <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
            </>
          }
          costContext={
            <>
        <CostContextBlock serviceLabel="storm damage" variant="storm" />
        <SchedulingReality serviceLabel="storm damage" />
            </>
          }
          process={
            <>
        {/* ─── INSURANCE SUPPORT ─── */}
            </>
          }
          proof={
            <>
        <RepairPhotoProof variant="storm" excludeImages={[heroImg]} />
        <WhoShowsUpLine />
        <NextStepLine context="storm-damage" />
      <section className="section-padding bg-muted/20">
        <div className="container-tight">
          <AttributedReviews services={["storm-damage"]} heading="What homeowners say about our storm damage work" />
        </div>
      </section>
      <TownServiceLinks
        service="roof-repair"
        label="roof repair"
        heading="Storm and leak repair in your town"
        intro="After a storm, start with the town page closest to you. Each one covers local roof conditions and the showroom that serves the town."
      />
      <ConversionTrustBlock variant="band" category="storm" />
            </>
          }
          faq={
            <>
        {/* ─── FAQS ─── */}
        {/* Site Fix Spec 17 Dec 2026 (HL-09): what Highlander actually does on a claim (John, B7). */}
        <section className="section-padding bg-background border-t border-border" aria-labelledby="claim-help-h" id="insurance-claim-help">
          <div className="container-tight max-w-4xl">
            <h2 id="claim-help-h" className="section-heading mb-4">Help with your insurance claim</h2>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              Your insurer decides the claim. Our job is to make sure the decision is made on what is really on your roof. After a storm we:
            </p>
            <ul className="mb-6 grid gap-3 font-body text-base text-foreground">
              <li className="border-l-2 border-[hsl(var(--highland-gold))] pl-4"><strong>Photograph the damage</strong> on every slope, with close-ups of hail bruising, lifted or creased shingles, flashing and vents, and wide shots that show where each finding is.</li>
              <li className="border-l-2 border-[hsl(var(--highland-gold))] pl-4"><strong>Write the scope</strong>: what was damaged, what it takes to repair or replace it, and which wear was already there before the storm.</li>
              <li className="border-l-2 border-[hsl(var(--highland-gold))] pl-4"><strong>Meet the adjuster on site</strong> if you want us there, and send supplemental documentation if damage was missed on the first visit.</li>
              <li className="border-l-2 border-[hsl(var(--highland-gold))] pl-4"><strong>Protect the house</strong> in the meantime: where water is getting in and the roof is safe to work on, a tarp or temporary patch keeps the inside dry until the permanent repair.</li>
            </ul>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              We don't file the claim for you or negotiate it on your behalf, and we don't promise approvals. In North Carolina, if your insurer denies a claim you get extra time to cancel a residential roof contract, and the roofer can't start work or take payment until that window closes.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              For the step-by-step process, read our guide to <Link to="/blog/roof-insurance-claim-process" className="text-primary underline underline-offset-4">the roof insurance claim process</Link>.
            </p>
            <a href={PHONE_TEL} data-gtm-location="claim_help_band" className="btn btn-primary btn-lg">
              <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE_DISPLAY} for a storm inspection
            </a>
          </div>
        </section>

        <WhereWeWork
          service="Storm damage repair"
          intro="Storm calls come from all over Western North Carolina. These are the towns we serve most, from our Franklin and Sylva showrooms."
        />
        <ProjectProof
          heading="Recent roofing projects"
          intro="We haven't written up a storm job yet. These are documented Highlander roofs by the same crews who do storm repairs."
          slugs={["standing-seam-metal-dark-bronze-highlands", "certainteed-landmark-weathered-wood-waynesville", "brava-synthetic-shake-glenville"]}
        />

        <section className="section-padding bg-secondary tartan-bg">
          <div className="container-tight max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 md:mb-14">
              <span className="eyebrow mb-3 block">Storm Damage FAQs</span>
              <h2 className="section-heading mb-4">Frequently Asked Questions After{" "}<br className="hidden md:block" /> Storm Damage.</h2>
            </motion.div>

            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                  <AccordionItem value={`faq-${i}`} className="bg-card border border-border rounded-sm px-5 md:px-7 data-[state=open]:border-primary/15 data-[state=open]:shadow-flat transition-[color,background-color,border-color,opacity,transform] duration-300">
                    <AccordionTrigger className="py-5 md:py-6 hover:no-underline gap-4">
                      <span className="font-heading font-semibold text-foreground text-body-sm leading-snug text-left">{faq.q}</span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-6 pr-2">
                      <p className="text-muted-foreground text-sm leading-relaxed font-body">{faq.a}</p>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </section>
            </>
          }
          coverage={
            <>
        <ServiceInternalLinks title="Storm Damage Response" slug="storm-damage" />
            </>
          }
          cta={
            <>
        {/* ─── CLOSING CTA ─── */}
        <section className="section-dark tartan-dark relative overflow-hidden">
          <motion.div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.5), hsl(var(--highland-gold) / 0))" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
          <div className="section-padding">
            <div className="container-tight">
              <div className="max-w-3xl mx-auto text-center">
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <span className="eyebrow mb-5 block text-[hsl(var(--gold-ink))]">Don't Wait for the Next Storm</span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 leading-[1.1] text-dark-section-foreground">
                    Your Roof Already Took the Hit.<br className="hidden md:block" /> Let's Make Sure It's Still Protecting You.
                  </h2>
                  <p className="text-dark-section-foreground text-base md:text-lg max-w-xl mx-auto mb-10 font-body leading-relaxed">
                    A professional storm damage assessment takes less than an hour and gives you the clarity to make confident decisions — whether that means a simple repair, a full replacement, or the reassurance that your roof came through just fine.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                    <a href={PHONE_TEL} className="btn btn-primary btn-lg group">
                      <Phone className="w-4 h-4" aria-hidden="true" /> {HERO_CTA.call}
                    </a>
                    <Link to="/request-inspection" className="btn btn-secondary btn-lg btn-on-dark group">
                      {HERO_CTA.estimate}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-dark-section-border">
                    {[
                      { icon: Shield, text: "Licensed & Insured" },
                      { icon: Clock, text: "Storm Damage Support" },
                      { icon: Award, text: "CertainTeed ShingleMaster PREMIER" },
                      { icon: Star, text: "Local WNC Team" },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-2">
                        {item.text.includes("CertainTeed") ? <CertainTeedPremierBadge /> : <item.icon className="w-3.5 h-3.5 text-[hsl(var(--highland-gold)/0.35)]" />}
                        <span className="text-dark-section-foreground text-xs font-body font-medium">{item.text}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
            </>
          }
          afterCta={
            <>
            </>
          }
        />
      </main>

      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default StormDamage;
