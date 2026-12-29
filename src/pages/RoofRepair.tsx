import CertainTeedPremierBadge from "@/components/trust/CertainTeedPremierBadge";
import { HERO_CTA } from "@/lib/cta-config";
import { COUNTY_COUNT, PHONE_DISPLAY, PHONE_TEL, REVIEW_COUNT_LABEL, REVIEW_STARS } from "@/data/business";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Phone, Shield, Award, Clock, Star, Home,
  CheckCircle, AlertTriangle, Wrench, Droplets, Wind,
  ChevronRight, Eye, Search, ClipboardCheck, Hammer,
  BadgeCheck, ShieldCheck, ThermometerSun, Layers,
  Replace, TrendingDown, Camera, MessageSquare
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEOHead, { serviceSchema, faqSchema, breadcrumbSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import PageContext from "@/components/PageContext";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import ServiceSubtopics from "@/components/service/ServiceSubtopics";
import { roofRepairSubtopics } from "@/data/service-subtopics";

import metalRoof from "@/assets/gallery/metal-005.webp";
import asphalt003 from "@/assets/gallery/asphalt-003.webp";
import asphalt003Avif from "@/assets/gallery/asphalt-003.webp?w=640;960;1280;1600&format=avif&as=srcset";
import asphalt003Webp from "@/assets/gallery/asphalt-003.webp?w=640;960;1280;1600&format=webp&as=srcset";
import HeroImage from "@/components/media/HeroImage";
import AnswerBlock from "@/components/seo/AnswerBlock";
import CostContextBlock from "@/components/conversion/CostContextBlock";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import AttributedReviews from "@/components/trust/AttributedReviews";
import ServiceInternalLinks from "@/components/ServiceInternalLinks";
import RepairPhotoProof from "@/components/emergency/RepairPhotoProof";
import FastLeadForm from "@/components/FastLeadForm";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
import TownServiceLinks from "@/components/seo/TownServiceLinks";
import NextStepLine from "@/components/conversion/NextStepLine";
import WhoShowsUpLine from "@/components/trust/WhoShowsUpLine";

import HeroActions from "@/components/hero/HeroActions";
import { ProjectProof, WhereWeWork } from "@/components/seo/MoneyPageLocalSections";
/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const repairPhilosophy = [
  { icon: Search, title: "Diagnose the Root Cause", detail: "We don't patch where water appears — we trace it to where it enters. Water often travels along rafters and decking before showing up inside, making accurate diagnosis critical." },
  { icon: Camera, title: "Document Everything", detail: "Before we touch anything, we photograph and document the existing condition. You see exactly what we found, what caused it, and what we recommend — with evidence." },
  { icon: Wrench, title: "Repair Permanently, Not Temporarily", detail: "A high-quality roof repair uses the same materials and methods as a full roof replacement. No roofing cement cover-ups, no temporary tarps presented as solutions." },
  { icon: MessageSquare, title: "Be Honest About What You're Facing", detail: "If a repair will solve the problem, we'll tell you. If you're better served by replacement, we'll explain exactly why — and let you decide without pressure." },
];

const processSteps = [
  { number: "01", title: "You Call: We Answer", icon: Phone, description: "Describe what you're seeing. We'll ask targeted questions to understand the urgency and arrange the appropriate next step based on current scheduling and conditions." },
  { number: "02", title: "On-Site Diagnosis", icon: Eye, description: "A roofing technician inspects the affected area and surrounding components to identify the true source of the problem. We photograph everything and explain our findings on-site." },
  { number: "03", title: "Clear Recommendation", icon: ClipboardCheck, description: "You receive a straightforward recommendation — repair, monitor, or replace — with a written scope, cost, and timeline. No ambiguity, no upselling." },
  { number: "04", title: "Precision Repair", icon: Hammer, description: "If repair is the right path, our crew executes with the same materials and standards we use on full replacements. Documented work, verified results." },
  { number: "05", title: "Verification & Documentation", icon: BadgeCheck, description: "We verify the fix has resolved the issue, photograph the completed work, and give you documentation of what was done and what warranty applies, so you have peace of mind and a record on file." },
];

const repairVsReplace = {
  repair: [
    "Damage is isolated to one area or a few specific components",
    "The roof is under 15 years old with no systemic issues",
    "A single flashing, pipe boot, or vent has failed",
    "Wind removed a small section of shingles in an otherwise sound roof",
    "The underlying decking and structure are intact",
  ],
  replace: [
    "Damage appears in multiple unrelated areas simultaneously",
    "Your roof is 20+ years old and showing widespread deterioration",
    "You've had the same area repaired more than once",
    "Decking is soft, sagging, or shows signs of rot",
    "Repair costs are approaching the amortized cost of replacement",
  ],
};

const faqs = [
  { q: "What should I do if my roof is leaking?", a: "If water is entering the home, protect the interior if you can do so safely and call Highlander during office hours. Outside office hours, send a request for follow-up. Do not climb onto a wet or damaged roof. Temporary weather protection may be discussed when conditions and scheduling allow." },
  { q: "How much does a roof repair cost?", a: "Repair pricing is scope-based — it depends on the type of damage, materials involved, and accessibility. Rather than publish a generic range, we provide exact, itemized pricing after an on-site assessment so the number reflects the actual work." },
  { q: "Will you try to sell me a new roof when I only need a repair?", a: "No. We diagnose honestly and recommend based on what your roof actually needs. If a targeted repair will solve the problem, that's what we'll recommend — and we'll document our reasoning so you can verify our logic." },
  { q: "How do I know if the leak is coming from my roof and not somewhere else?", a: "Not all interior water stains come from the roof — condensation, plumbing issues, and window failures can mimic roof problems. Our diagnostic process identifies the actual source before recommending a solution. If it's not your roof, we'll tell you." },
  { q: "Do you repair roofs in Highlands and Cashiers?", a: "Yes. Highlands sits at about 4,118 feet and Cashiers at about 3,484 feet, so roofs there see more snow, ice and wind than the valley towns. Repairs on the plateau focus on ice-and-water protection at eaves and valleys, flashing at chimneys and walls, and fastening on exposed ridgelines. Both towns are served from our Franklin showroom." },
  { q: "Which Western North Carolina towns do you cover for roof repair?", a: "Our main roof repair area is Franklin, Highlands, Cashiers and Sylva, plus nearby towns such as Otto, Scaly Mountain, Sapphire, Lake Toxaway, Cullowhee, Dillsboro and Bryson City. Call the office during business hours, Monday to Friday, 8 AM to 5 PM Eastern, and we will confirm your address." },
  { q: "Can roof repairs be done in winter?", a: "Yes. We repair roofs through the winter on dry days when the roof is safe to walk; snow, ice or rain on the roof moves the visit to the next safe day. New shingles don't seal on their own in the cold, so we follow the manufacturer's cold-weather instructions and seal them by hand. If water is getting in now, call during business hours and we can talk about temporary protection until the repair day." },
  { q: "Is roof repair covered by insurance?", a: "It depends on the cause and your policy. Homeowner policies are generally written for sudden damage, such as wind, hail or a fallen limb, not for wear and age. We photograph the damage and put the repair scope in writing so you can file with your insurer, and we can meet the adjuster on site. We don't file the claim for you or act as a public adjuster. See how we handle storm damage on our storm damage page." },
  { q: "Should I repair or replace my roof?", a: "Repair when the problem is local: one flashing, a pipe boot, a valley or a storm-damaged section on a roof with life left in it. Replace when the shingles are failing across whole slopes, the decking is soft, or the same areas keep leaking. We show you photos and give you both options in writing when both are real, and our roof replacement page explains what a full replacement involves." },
  { q: "What if the repair reveals bigger problems underneath?", a: "If we discover additional issues during repair — like decking damage or widespread underlayment failure — we stop, document what we've found, and discuss your options before proceeding. You always approve the scope of work." },
];

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
const RoofRepair = () => {
  return (
    <>
      <SEOHead
        title="Roof Repair in Franklin, Highlands & WNC | Highlander"
        description="Roof leak and flashing repair in Franklin, Highlands, Cashiers and Sylva. We find the real cause, fix it properly and document the work with photos."
        path="/roofing/roof-repair"
        jsonLd={[
          serviceSchema({ name: "Roof Repair", description: "Expert roof leak diagnosis and permanent repair for Western North Carolina homes.", url: "/roofing/roof-repair" }),
          breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }, { name: "Roof Repair", url: "/roofing/roof-repair" }]),
          faqSchema(faqs.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Header />
      <PageBreadcrumbs items={[{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }, { name: "Roof Repair", url: "/roofing/roof-repair" }]} />
      <main id="main-content">
        <ServicePageTemplate
          subtopics={
            <ServiceSubtopics
              heading="The roofing services a repair actually covers"
              intro="Leaks, flashing, ventilation and moss are different problems with different fixes. Here is how we approach each one."
              items={roofRepairSubtopics}
            />
          }
          alternateSurfaces={false}
          hero={
            <>
        <section className="relative min-h-[65vh] md:min-h-[85vh] flex items-end overflow-hidden hero-legible">
          <div className="absolute inset-0">
            <HeroImage src={asphalt003} avifSrcSet={asphalt003Avif} webpSrcSet={asphalt003Webp} alt="Roof repair on a residential home in Western North Carolina" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.6)] via-[hsl(var(--hero-overlay)/0.3)] to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.5)] via-transparent to-transparent" />
          </div>

          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.6)] to-[hsl(var(--heritage-green)/0)] z-10" />
          <motion.div className="absolute left-0 top-0 w-[2px] z-20" style={{ background: "linear-gradient(to bottom, hsl(var(--highland-gold)), hsl(var(--highland-gold) / 0))" }} initial={{ height: "0%" }} animate={{ height: "100%" }} transition={{ duration: 0.4, delay: 0.3 }} />

          <div className="relative z-10 w-full px-5 md:px-8 lg:px-16 hero-clears-header pb-24 md:pb-32">
            <div className="max-w-3xl">

              <div className="overflow-hidden mb-3 md:mb-4">
                <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-heading md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-[1.0] md:leading-[1.05] tracking-tight">
                  Roof Repair in{" "}
                  <span className="text-[hsl(var(--gold-ink))]">Western NC</span>
                </motion.h1>
                <PageContext division="Roofing Division" area="Western North Carolina" tone="dark" className="mt-3" />
              </div>

              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="text-body-lg md:text-body-xl text-white/85 max-w-xl mb-5 md:mb-10 leading-snug md:leading-relaxed font-body font-medium drop-shadow-sm">
                We find the real cause, show you photos of the failure, and price the repair in writing first.
              </motion.p>

              <HeroActions location="roof_repair_hero" />
              <HeroTrustLine className="mt-4 md:mt-6" />

              {/* One-line reason to call instead of writing (CRO Prompt 12) */}
              <p className="hidden md:block mt-3 text-body-xs md:text-body-xs font-body text-white/80 max-w-xl leading-snug">
                An active leak can&apos;t wait on email, call and we&apos;ll triage on the phone and get an inspection on the schedule.
              </p>

              {/* Response commitment — unique to Repair */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-10 hidden md:flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full border-2 border-[hsl(var(--heritage-green)/0.4)] flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[hsl(var(--heritage-green))]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-sm font-heading font-bold text-primary-foreground">Fast Repair Assessments</div>
                  <div className="text-xs text-primary-foreground font-body">We prioritize active water intrusion and answer our own phone.</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
            </>
          }
          quickAnswer={
            <>
        <AnswerBlock
          question="What does roof repair cover, and when is repair the right call?"
          answer="Across Western North Carolina, from Franklin and Highlands to Cashiers and Sylva, roof repair addresses a specific, contained failure — a leak, wind-lifted shingles, damaged flashing, or a compromised penetration — without replacing the entire roof. Repair is usually the right call when the roof is otherwise sound and has meaningful service life left. Highlander inspects first and tells you plainly whether repair or replacement makes more sense."
          points={["Leak diagnosis before any work is quoted", "Flashing, penetrations, and storm damage repairs", "Honest repair-versus-replace recommendation"]}
        />
            </>
          }
          whatWeDo={
            <>
        <section className="section-padding bg-background">
          <div className="container-tight max-w-2xl">
            <div className="mb-6 text-center">
              <span className="eyebrow mb-3 block">Not an Emergency?</span>
              <h2 className="section-heading mb-3">Send It Over and We'll Call You Back.</h2>
              <p className="text-muted-foreground text-body-sm font-body leading-relaxed">
                If the leak isn't active right now, three quick fields are all we need to get a free estimate on the schedule.
              </p>
            </div>
            <FastLeadForm
              ctaLabel="See What My Roof Needs"
              serviceLabel="Roof Repair"
              urgencyOptions={["Active leak today", "Within a week", "Within a month", "Just planning ahead"]}
            />
          </div>
        </section>
        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="text-center">
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--heritage-green)/0.5)]" />
                <div className="w-16 h-px bg-border" />
                <Search className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                <div className="w-16 h-px bg-border" />
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--heritage-green)/0.5)]" />
              </div>
              <p className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground leading-[1.2] mb-6 text-balance">
                A roof leak isn't just an inconvenience, it's your home telling you something needs attention before it becomes something worse.
              </p>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto mb-4">
                At Highlander, we don't treat small roof repairs as small jobs. We treat them as diagnostic opportunities — a chance to find the real cause, fix it properly, and give you an honest picture of your roof's overall condition. Every job is documented and held to the same craftsmanship as a full roof installation.
              </p>
              <div className="flex items-center justify-center gap-3 mt-8">
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--heritage-green)/0.5)]" />
                <div className="w-16 h-px bg-border" />
                <div className="w-2 h-2 rounded-full bg-[hsl(var(--heritage-green)/0.5)]" />
              </div>
            </motion.div>
          </div>
        </section>
        {/* Site Fix Spec 17 Dec 2026 (HL-08): lead with what people search for. */}
        <section className="section-padding bg-background border-t border-border" aria-labelledby="repair-most-h">
          <div className="container-tight max-w-5xl">
            <h2 id="repair-most-h" className="section-heading mb-4">The roof repairs we do most</h2>
            <p className="max-w-3xl font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
              Most leaks in Western North Carolina start at the same few places. We find which one it is before we price anything, and we show you the photos.
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-border bg-card p-6">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Leak repair</h3>
                <p className="font-body text-body text-muted-foreground leading-relaxed">A stain on the ceiling is rarely under the hole. Water runs along the decking and rafters first, so we trace it back from the attic and the roof surface before we cut into anything. If the source turns out to be a window, plumbing or condensation, we tell you that instead of selling a roof repair.</p>
              </div>
              <div className="border border-border bg-card p-6">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Flashing at chimneys and walls</h3>
                <p className="font-body text-body text-muted-foreground leading-relaxed">Stone chimneys and sidewalls are where many mountain roofs leak. Caulk over old flashing only buys time; we replace step and counter flashing so each piece sheds water over the one below. Our guide to <Link to="/blog/roof-flashing-types" className="text-primary underline underline-offset-4">roof flashing types</Link> shows what each piece does.</p>
              </div>
              <div className="border border-border bg-card p-6">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Valleys</h3>
                <p className="font-body text-body text-muted-foreground leading-relaxed">Two slopes empty into a valley, so it carries more water than any other part of the roof, and leaves and ice sit there longest. We open the valley, check the underlayment and ice-and-water protection beneath it, and rebuild it rather than patch the surface. More on <Link to="/blog/roof-valley-leak" className="text-primary underline underline-offset-4">why roof valleys leak</Link>.</p>
              </div>
              <div className="border border-border bg-card p-6">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-2">Pipe boots and vents</h3>
                <p className="font-body text-body text-muted-foreground leading-relaxed">The rubber collar around a plumbing vent cracks in the sun long before the shingles around it wear out. It is one of the most common small leaks we fix, and one of the simplest, when it is caught before the decking under it rots.</p>
              </div>
            </div>
            <p className="mt-8 font-body text-base text-muted-foreground leading-relaxed">
              Damage from wind, hail or a fallen limb is handled a little differently, with photos and a written report for your insurer: see <Link to="/roofing/storm-damage" className="text-primary underline underline-offset-4">storm damage roof repair</Link>. Looking after rentals or an HOA? See <Link to="/roofing/property-managers" className="text-primary underline underline-offset-4">roofing for property managers</Link>.
            </p>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground tartan-dark">
          <div className="container-tight px-5 md:px-8 py-10 md:py-12">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-heading font-bold text-xl md:text-2xl mb-1.5">Noticed something on your roof?</h3>
                <p className="text-primary-foreground text-sm font-body">We diagnose accurately and recommend honestly — repair or replace, you'll know why.</p>
              </div>
              <div className="flex w-full min-w-0 flex-wrap justify-center gap-3 lg:w-auto lg:justify-end lg:flex-shrink-0">
                <a href={PHONE_TEL} className="btn btn-primary btn-md">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {PHONE_DISPLAY}
                </a>
                <Link to="/request-inspection" className="btn btn-secondary btn-md btn-on-dark">
                  See What My Roof Needs
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section-dark tartan-dark relative overflow-hidden">
          <motion.div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.4), hsl(var(--highland-gold) / 0))" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} />
          <div className="section-padding">
            <div className="container-tight max-w-5xl">
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12">
                <span className="eyebrow mb-3 block text-[hsl(var(--gold-ink))]">Honest Guidance</span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-[1.15] text-dark-section-foreground">
                  When a Repair Is Enough.{" "}<br className="hidden md:block" /> When You Need a New Roof.
                </h2>
                <p className="text-dark-section-foreground text-base font-body max-w-lg mx-auto">
                  We tell you the truth about every roof we inspect. Here's the framework we use to guide our recommendation.
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 gap-5">
                {/* Repair column */}
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="border border-dark-section-border rounded-sm overflow-hidden">
                  <div className="h-[2px] w-full bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.4)] to-[hsl(var(--heritage-green)/0)]" />
                  <div className="p-6 md:p-7">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-sm bg-primary/8 flex items-center justify-center">
                        <Wrench className="w-4 h-4 text-primary" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading font-bold text-dark-section-foreground text-lg">Repair Is Likely Sufficient</h3>
                    </div>
                    <ul className="space-y-3">
                      {repairVsReplace.repair.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckCircle className="w-4 h-4 mt-0.5 text-primary/80 flex-shrink-0" aria-hidden="true" />
                          <span className="text-dark-section-foreground text-body-xs font-body leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Replace column */}
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="border border-dark-section-border rounded-sm overflow-hidden">
                  <div className="h-[2px] w-full bg-gradient-to-r from-[hsl(var(--highland-gold)/0)] via-[hsl(var(--highland-gold)/0.4)] to-[hsl(var(--highland-gold)/0)]" />
                  <div className="p-6 md:p-7">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-sm bg-[hsl(var(--highland-gold)/0.08)] flex items-center justify-center">
                        <Replace className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading font-bold text-dark-section-foreground text-lg">Consider Replacement</h3>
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
          whatsIncluded={null}
          costContext={
            <>
        <CostContextBlock serviceLabel="roof repair" variant="repair" />
            </>
          }
          process={
            <>
        <RepairPhotoProof variant="repair" excludeImages={[asphalt003]} />
        <section className="section-padding bg-secondary tartan-bg">
          <div className="container-tight">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
              <span className="eyebrow mb-3 block">Repair Process</span>
              <h2 className="section-heading mb-4">How a Repair<br className="hidden md:block" /> Works With Highlander.</h2>
              <p className="text-muted-foreground text-base font-body max-w-lg mx-auto">
                A structured, transparent process from your first call to verified resolution. No guesswork, no surprises.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {processSteps.map((step, i) => (
                <motion.div key={step.number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className={`group relative bg-card border border-border rounded-sm p-6 md:p-7 hover:border-primary/15 card-lift ${i === 4 ? 'md:col-start-1 lg:col-start-2' : ''}`}>
                  <span className="absolute top-4 right-5 text-4xl font-heading font-bold text-muted-foreground/75 select-none group-hover:text-primary/70 transition-colors">{step.number}</span>
                  <div className="w-10 h-10 rounded-sm bg-primary/6 flex items-center justify-center mb-5 group-hover:bg-primary/12 transition-colors">
                    <step.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground text-base mb-2.5 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-muted-foreground text-body-xs leading-relaxed font-body">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
            </>
          }
          proof={
            <>
        <WhoShowsUpLine />
        <NextStepLine context="roof-repair" />
        <section className="section-padding bg-muted/20">
          <div className="container-tight">
            <AttributedReviews services={["roof-repair", "storm-damage"]} heading="What homeowners say about our craftsmanship" />
          </div>
        </section>
        <ConversionTrustBlock variant="band" category="roofing" />
            </>
          }
          faq={
            <>
        <WhereWeWork
          service="Roof repair"
          intro={`We repair roofs across ${COUNTY_COUNT} Western North Carolina counties from our Franklin and Sylva showrooms. These are the towns we work in most.`}
        />
        <ProjectProof
          heading="Recent roofing projects"
          intro="We don't have a repair-only job written up yet. These are documented Highlander roofs, the same crews and standards that do our repairs."
          slugs={["standing-seam-metal-dark-bronze-highlands", "certainteed-landmark-weathered-wood-waynesville", "brava-synthetic-shake-glenville"]}
        />

        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 md:mb-14">
              <span className="eyebrow mb-3 block">Roof Repair FAQs</span>
              <h2 className="section-heading mb-4">Common Roofing Questions From{" "}<br className="hidden md:block" /> NC Homeowners.</h2>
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
        <TownServiceLinks
          service="roof-repair"
          label="roof repair"
          heading="Roof repair in your town"
          intro="Leak patterns change with elevation and rainfall. These pages cover what we see on roofs in each town and the nearest Highlander showroom."
        />
        <ServiceInternalLinks title="Roof Repair" slug="roof-repair" />
            </>
          }
          cta={
            <>
        <section className="section-dark tartan-dark relative overflow-hidden">
          <motion.div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.5), hsl(var(--highland-gold) / 0))" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
          <div className="section-padding">
            <div className="container-tight">
              <div className="max-w-3xl mx-auto text-center">
                <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                  <span className="eyebrow mb-5 block text-[hsl(var(--gold-ink))]">Don't Wait Until It Gets Worse</span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 leading-[1.1] text-dark-section-foreground">
                    The Best Repair Is the One<br className="hidden md:block" /> You Don't Have to Do Twice.
                  </h2>
                  <p className="text-dark-section-foreground text-base md:text-lg max-w-xl mx-auto mb-10 font-body leading-relaxed">
                    If something doesn't look right, it probably isn't. Call us for an honest, expert roof assessment — we'll tell you what's happening, what it will take to fix it, and whether a repair or having the roof replaced is the better path forward.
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
                      { icon: Clock, text: "Urgent Roof Support" },
                      { icon: Award, text: "CertainTeed ShingleMaster PREMIER Credentialed Contractor" },
                      { icon: Star, text: `${REVIEW_STARS} Google · ${REVIEW_COUNT_LABEL}` },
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

export default RoofRepair;
