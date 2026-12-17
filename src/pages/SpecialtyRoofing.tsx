import CertainTeedPremierBadge from "@/components/trust/CertainTeedPremierBadge";
import { HERO_CTA } from "@/lib/cta-config";
import { PHONE_DISPLAY, PHONE_TEL } from "@/data/business";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Phone, Shield, Award, Clock, Star, Home,
  CheckCircle, Gem, Ruler, Palette, Compass, PenTool,
  ChevronRight, Eye, ClipboardCheck, Hammer,
  BadgeCheck, Layers, Mountain, Sparkles
} from "lucide-react";
import Header from "@/components/Header";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEOHead, { serviceSchema, faqSchema, breadcrumbSchema } from "@/components/SEOHead";
import Footer from "@/components/Footer";
import InspectionForm from "@/components/InspectionForm";
import StickyMobileCTA from "@/components/StickyMobileCTA";

import heroImg from "@/assets/gallery/brava-glenville-top-down.webp";
import metal003 from "@/assets/gallery/metal-003.webp";
import metal005 from "@/assets/gallery/metal-005.webp";
import metal009 from "@/assets/gallery/metal-010.webp";
import bravaGlenvilleAerial from "@/assets/gallery/brava-glenville-aerial.webp";
import bravaGlenvilleChimney from "@/assets/gallery/brava-glenville-chimney-valley.webp";
import metalHipValley from "@/assets/gallery/metal-008.webp";
import metalLogHome from "@/assets/gallery/metal-006.webp";
import AnswerBlock from "@/components/seo/AnswerBlock";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import ServiceInternalLinks from "@/components/ServiceInternalLinks";
import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import ServiceSubtopics from "@/components/service/ServiceSubtopics";
import { specialtySubtopics } from "@/data/service-subtopics";
import ProjectSpotlight from "@/components/conversion/ProjectSpotlight";
import NextStepLine from "@/components/conversion/NextStepLine";
import WhoShowsUpLine from "@/components/trust/WhoShowsUpLine";

import HeroActions from "@/components/hero/HeroActions";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const complexRooflines = [
  { title: "Multi-Gable & Cross-Hip Intersections", detail: "Complex rooflines create dozens of valleys, transitions, and flashing points where precision is essential. Each intersection is a potential failure point if not executed with exact geometry and proper waterproofing sequence." },
  { title: "Steep-Slope & High-Pitch Applications", detail: "Mountain homes often feature dramatic pitches that require specialized safety systems, staging techniques, and material handling. The visual impact of steep slopes makes every line, every course, and every detail visible." },
  { title: "Curved, Turret, & Conical Rooflines", detail: "Turret roofs, eyebrow dormers, and curved transitions require hand-cut materials, custom flashing fabrication, and craftsmen who understand compound geometry — not just standard installation patterns." },
  { title: "Mixed-Material Transitions", detail: "Where shingle meets standing seam, where Brava meets a stone chimney, where a flat roof meets a steep slope: these transitions decide whether the whole roof stays dry and looks right." },
];

// Site Fix Spec 17 Dec 2026 (HL-18): only what Highlander installs (John, B10).
const premiumMaterials = [
  { title: "Brava Synthetic Shake & Slate", detail: "Brava synthetic shake gives the cedar look and Brava slate the slate look, without the rot, moss or weight of the real thing. We installed more than 80 squares of Brava shake, with ten VELUX skylights, near Lake Glenville." },
  { title: "Design-Oriented Standing Seam Metal", detail: "Concealed-fastener standing seam panels in painted steel, measured to the roof, with clean lines and no exposed screws. Snow retention is added where the roof needs it." },
  { title: "CertainTeed Landmark Pro Shingles", detail: "Where a complex roof suits shingles, we use CertainTeed Landmark Pro dimensional shingles, installed by a ShingleMaster PREMIER crew." },
  { title: "VELUX Skylights & Low-Slope Membranes", detail: "VELUX skylights with flashing matched to the roofing, and TPO or EPDM membrane where a low-slope section meets the pitched roof." },
];

const detailExecution = [
  { icon: PenTool, title: "Custom Flashing Fabrication", detail: "Every specialty roof requires custom-fabricated flashing — step flashing profiles, counter-flashing receivers, cricket assemblies, and transition details designed for the specific geometry of your roof." },
  { icon: Ruler, title: "Precision Layout & Coursing", detail: "On steep, visible rooflines, shingle coursing and panel alignment are immediately apparent. We lay out every course with string lines and laser reference to ensure visually perfect alignment across the entire plane." },
  { icon: Compass, title: "Valley & Transition Engineering", detail: "Valleys, hips, and transitions are where roofs succeed or fail. We engineer each transition for both waterproofing performance and visual continuity — because on a specialty roof, both matter equally." },
  { icon: Palette, title: "Color & Material Coordination", detail: "We work with designers, builders and homeowners to choose the product, colour and trim metal that suit the house and the site." },
];

const whyHigherStandard = [
  "Standard installation methods fail on complex geometry — every cut, every angle, every transition requires custom fitting",
  "Visible rooflines expose every imperfection — misaligned courses, uneven reveals, and inconsistent overhangs are immediately apparent",
  "Brava and standing seam need their own flashing and fastening details; shortcuts show on a visible roof",
  "Warranty coverage requires manufacturer-specified installation — and on specialty systems, those specifications are more exacting",
  "Mistakes on specialty roofs are exponentially more expensive to correct than on standard installations",
];

// Every photo here is distinct from the hero and the "Where Craft Meets Design" mosaic.
const galleryImages = [
  { src: bravaGlenvilleAerial, alt: "Brava synthetic cedar shake re-roof with ten VELUX skylights near Lake Glenville, North Carolina", label: "Brava Synthetic Shake — Lake Glenville" },
  { src: bravaGlenvilleChimney, alt: "Brava synthetic shake with a stone chimney and brown metal valley near Lake Glenville, North Carolina", label: "Brava Shake — Chimney & Valley Detail" },
  { src: metalHipValley, alt: "Silver metal panel roof with hip and valley detailing on a mountain home", label: "Metal Roof — Hip & Valley Detail" },
  { src: metalLogHome, alt: "Green standing seam metal roof on a log mountain home", label: "Standing Seam — Log Home" },
];

const processSteps = [
  { number: "01", title: "Design Consultation", description: "We meet with you — and your designer or lead project planner if involved — to understand the vision, review plans, and discuss material options that serve both the aesthetic and the environment." },
  { number: "02", title: "Site & Structure Assessment", description: "We evaluate roof geometry, structural capacity, ventilation requirements, and access logistics. Complex rooflines require detailed planning before a single material is ordered." },
  { number: "03", title: "Material Selection & Sourcing", description: "Premium materials often require advance ordering and specification. We confirm colors, profiles, grades, and quantities — and coordinate delivery timing with the project schedule." },
  { number: "04", title: "Custom Fabrication", description: "Flashing, trim and transition pieces are made to fit the roof before installation begins." },
  { number: "05", title: "Precision Installation", description: "Our specialty crews install with the care these materials and designs demand — string lines, laser alignment, documented quality checkpoints, and daily progress review." },
  { number: "06", title: "Final Walk-Through", description: "Every detail is reviewed with you. Every transition, every accent, every line — verified for visual perfection and waterproofing integrity before we consider the project complete." },
];

const faqs = [
  { q: "What qualifies as specialty roofing?", a: "A roof where the look matters as much as keeping water out, or where the geometry is complex: Brava synthetic shake or slate, standing seam on a complicated roof, steep pitches, dormers, turrets and transitions between materials." },
  { q: "Do you install wood shake or stone slate?", a: "No. For the shake or slate look we install Brava synthetic shake and slate, which keep the look without the rot, moss or weight. For metal we install standing seam in painted steel." },
  { q: "How much more does specialty roofing cost?", a: "More than a standard shingle roof, because of the product and the extra detail work. Brava and standing seam cost more than Landmark Pro shingles. We put the full price in a written proposal before any work starts." },
  { q: "Do you work with designers and builders?", a: "Yes. We build to the design team's drawings and coordinate the roof with the rest of the construction schedule." },
  { q: "How long does a specialty roof take?", a: "Longer than a standard roof, because of the detail work and material lead times. We put the schedule in the written proposal." },
  { q: "Do specialty roofs need more upkeep?", a: "Brava and standing seam need very little: keep valleys and gutters clear and have the flashing checked after big storms." },
];

/* ═══════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════ */
const SpecialtyRoofing = () => {
  return (
    <>
      <SEOHead
        title="Specialty Roofing in WNC: Brava & Standing Seam | Highlander"
        description="Specialty roofing for custom Western NC homes: Brava synthetic shake and slate, standing seam metal, VELUX skylights and complex rooflines, done in detail."
        path="/roofing/specialty"
        jsonLd={[
          serviceSchema({ name: "Specialty Roofing", description: "Specialty roofing for custom homes and visually distinctive properties across Western North Carolina.", url: "/roofing/specialty" }),
          breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }, { name: "Specialty", url: "/roofing/specialty" }]),
          faqSchema(faqs.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Header />
      <PageBreadcrumbs items={[{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }, { name: "Specialty", url: "/roofing/specialty" }]} />
      <ServicePageTemplate
        subtopics={
          <ServiceSubtopics
            heading="Specialty systems we install and repair"
            intro="Brava, standing seam metal and skylights each behave differently in the mountains, and each is priced and detailed differently."
            items={specialtySubtopics}
          />
        }
        alternateSurfaces={false}
        hero={
                  <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-end overflow-hidden hero-legible">
                    <div className="absolute inset-0">
                      <img width={1600} height={1067} decoding="async" src={heroImg} alt="Brava synthetic shake roof seen from above near Lake Glenville, North Carolina" className="w-full h-full object-cover" loading="eager" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.65)] via-[hsl(var(--hero-overlay)/0.35)] to-[hsl(var(--hero-overlay)/0.15)]" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.5)] via-transparent to-transparent" />
                    </div>

                    <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.6)] to-[hsl(var(--heritage-green)/0)] z-10" />
                    <motion.div className="absolute left-0 top-0 w-[2px] z-20" style={{ background: "linear-gradient(to bottom, hsl(var(--highland-gold)), hsl(var(--highland-gold) / 0))" }} initial={{ height: "0%" }} animate={{ height: "100%" }} transition={{ duration: 0.4, delay: 0.3 }} />

                    <div className="relative z-10 w-full px-5 md:px-8 lg:px-16 pb-14 md:pb-20 pt-32 md:pt-40">
                      <div className="max-w-3xl">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.3 }} className="flex items-center gap-3 mb-6">
                          <Link to="/roofing" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                            <div className="flex flex-col">
                              <span className="text-body md:text-body font-heading font-bold text-white tracking-[0.1em] uppercase">Highlander</span>
                              <span className="text-caption md:text-caption font-body font-bold text-[hsl(var(--gold-ink))] uppercase tracking-[0.3em] -mt-1">Specialty Division</span>
                            </div>
                          </Link>
                          <ChevronRight className="w-4 h-4 text-white/30" aria-hidden="true" />
                          <span className="text-body-xs font-body font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold-ink))]">Specialty Roofing</span>
                        </motion.div>

                        <div className="overflow-hidden mb-2">
                          <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-[1.05] tracking-tight">
                            Specialty Roofing in Western North Carolina
                          </motion.h1>
                        </div>
                        <div className="overflow-hidden mb-8">
                          <motion.h2 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-[1.05] tracking-tight">
                            Where Craft Meets Design.
                          </motion.h2>
                        </div>

                        <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="text-body-lg md:text-body-xl text-white/85 max-w-xl mb-10 leading-relaxed font-body font-medium drop-shadow-sm">
                          Specialty roofing for custom homes, visually distinctive properties, and projects where precision and aesthetics matter as much as weather protection. Brava synthetic shake and slate, standing seam metal and VELUX skylights on complex rooflines, built to be seen.
                        </motion.p>

                        <HeroActions location="specialty_hero" />
                        <HeroTrustLine className="mt-4 md:mt-6" />

                        {/* Material preview thumbnails — unique to Specialty */}
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.4, delay: 0.3 }}
                          className="mt-10 flex gap-2"
                        >
                          {[metal003, metal009, metal005].map((img, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
                              className="w-16 h-16 md:w-20 md:h-20 rounded-sm overflow-hidden border border-white/15"
                            >
                              <img width={1600} height={1067} src={img} alt="Specialty roofing detail" className="w-full h-full object-cover"  loading="lazy" decoding="async" />
                            </motion.div>
                          ))}
                          <Link to="/recent-projects" className="w-16 h-16 md:w-20 md:h-20 rounded-sm border border-white/15 flex items-center justify-center bg-white/5 hover:bg-white/10 transition-colors">
                            <span className="text-caption text-primary-foreground font-body text-center leading-tight">View<br/>Portfolio</span>
                          </Link>
                        </motion.div>
                      </div>
                    </div>
                  </section>
        }
        quickAnswer={
                  <AnswerBlock
                    question="What is specialty roofing?"
                    answer="Specialty roofing covers roofs beyond a standard shingle job: Brava synthetic shake and slate, standing seam metal on complex rooflines, skylights and unusual geometry. These roofs need their own flashing, fastening and ventilation details. Highlander installs them on mountain homes across Western North Carolina."
                    points={["Brava synthetic shake and slate", "Standing seam on complex rooflines", "Detail-driven flashing and ventilation work"]}
                  />
        }
        whatWeDo={
          <>
                    <section className="py-20 md:py-28 bg-background">
                      <div className="container-tight max-w-3xl">
                        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
                          <Gem className="w-6 h-6 text-[hsl(var(--highland-gold)/0.85)] mx-auto mb-8" aria-hidden="true" />
                          <h2 className="text-2xl md:text-3xl lg:text-heading-lg font-heading font-bold text-foreground leading-[1.15] mb-8 text-balance tracking-tight">
                            Some roofs are meant to be noticed. They deserve a team that treats every line, every material, and every detail as a reflection of the home itself.
                          </h2>
                          <p className="text-muted-foreground text-base md:text-lg leading-[1.8] font-body max-w-2xl mx-auto">
                            Highlander's specialty roofing work serves homeowners, designers, and builders who demand more than standard installation. Complex rooflines, premium materials, custom metalwork, and the kind of precision that only matters when you care deeply about the outcome.
                          </p>
                          <div className="flex items-center justify-center gap-2 mt-10">
                            <div className="w-1.5 h-1.5 rotate-45 bg-[hsl(var(--highland-gold)/0.3)]" />
                            <div className="w-12 h-px bg-[hsl(var(--highland-gold)/0.15)]" />
                            <div className="w-1.5 h-1.5 rotate-45 bg-[hsl(var(--highland-gold)/0.3)]" />
                          </div>
                        </motion.div>
                      </div>
                    </section>

                    <section className="section-padding bg-secondary tartan-bg">
                      <div className="container-tight">
                        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12 md:mb-14">
                          <span className="eyebrow mb-3 block">Complex Rooflines</span>
                          <h2 className="section-heading mb-4">Built for Geometry<br className="hidden md:block" /> That Demands Precision.</h2>
                          <p className="text-muted-foreground text-base font-body max-w-lg mx-auto">
                            Western North Carolina's custom homes feature some of the most demanding roof geometry in the Southeast. We thrive on the complexity.
                          </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                          {complexRooflines.map((item, i) => (
                            <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="group bg-card border border-border rounded-sm p-6 md:p-7 hover:border-primary/15 card-lift">
                              <h3 className="font-heading font-bold text-foreground text-base mb-2.5 group-hover:text-primary transition-colors">{item.title}</h3>
                              <p className="text-muted-foreground text-body-xs leading-relaxed font-body">{item.detail}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>

                    <section className="section-dark tartan-dark relative overflow-hidden">
                      <motion.div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.4), hsl(var(--highland-gold) / 0))" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} />
                      <div className="section-padding">
                        <div className="container-tight">
                          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12">
                            <span className="eyebrow mb-3 block text-[hsl(var(--gold-ink))]">Detail Execution</span>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 leading-[1.15] text-dark-section-foreground">
                              The Details That Separate<br className="hidden md:block" /> Good From Exceptional.
                            </h2>
                          </motion.div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                            {detailExecution.map((item, i) => (
                              <motion.div key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="border border-dark-section-border rounded-sm p-6 md:p-7 hover:border-dark-section-border transition-colors">
                                <div className="w-10 h-10 rounded-sm bg-[hsl(var(--highland-gold)/0.06)] flex items-center justify-center mb-5">
                                  <item.icon className="w-5 h-5 text-[hsl(var(--gold-ink))]" />
                                </div>
                                <h3 className="font-heading font-bold text-dark-section-foreground text-base mb-2.5">{item.title}</h3>
                                <p className="text-dark-section-foreground text-body-xs leading-relaxed font-body">{item.detail}</p>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="section-padding bg-background">
                      <div className="container-tight max-w-5xl">
                        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-start">
                          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-2">
                            <span className="eyebrow mb-3 block">Higher Standard</span>
                            <h2 className="section-heading mb-5">Why Specialty Roofing<br /> Can't Be Standard Work.</h2>
                            <p className="text-muted-foreground text-sm leading-relaxed font-body">
                              The gap between standard roofing and specialty work isn't just about better materials — it's about a fundamentally different approach to planning, execution, and quality verification.
                            </p>
                          </motion.div>

                          <div className="lg:col-span-3 space-y-3">
                            {whyHigherStandard.map((reason, i) => (
                              <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex items-start gap-3 p-4 bg-card border border-border rounded-sm">
                                <Sparkles className="w-4 h-4 text-[hsl(var(--highland-gold)/0.9)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                                <span className="text-muted-foreground text-body-xs leading-snug font-body">{reason}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </section>
          </>
        }
        whatsIncluded={
                  <section className="section-padding bg-background">
                    <div className="container-tight">
                      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
                        <span className="eyebrow mb-3 block">Premium Materials</span>
                        <h2 className="section-heading mb-4">Materials That Define<br className="hidden md:block" /> Your Project's Aesthetic.</h2>
                      </motion.div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                        {premiumMaterials.map((mat, i) => (
                          <motion.div key={mat.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }} className="group bg-card border border-border rounded-sm p-6 md:p-7 hover:border-primary/15 card-lift">
                            <div className="w-8 h-8 rounded-sm bg-[hsl(var(--highland-gold)/0.08)] flex items-center justify-center mb-4">
                              <Gem className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                            </div>
                            <h3 className="font-heading font-bold text-foreground text-base mb-2.5 group-hover:text-primary transition-colors">{mat.title}</h3>
                            <p className="text-muted-foreground text-body-xs leading-relaxed font-body">{mat.detail}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>
        }
        costContext={null}
        process={
                  <section className="section-padding bg-background">
                    <div className="container-tight">
                      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
                        <span className="eyebrow mb-3 block">Specialty Process</span>
                        <h2 className="section-heading mb-4">How a Specialty Project<br className="hidden md:block" /> Comes Together.</h2>
                      </motion.div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                        {processSteps.map((step, i) => (
                          <motion.div key={step.number} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="group relative bg-card border border-border rounded-sm p-6 md:p-7 hover:border-primary/15 card-lift">
                            <span className="absolute top-4 right-5 text-4xl font-heading font-bold text-muted-foreground/75 select-none group-hover:text-primary/70 transition-colors">{step.number}</span>
                            <h3 className="font-heading font-bold text-foreground text-sm mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                            <p className="text-muted-foreground text-body-xs leading-relaxed font-body">{step.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </section>
        }
        proof={
          <>
                    <section className="section-padding bg-secondary tartan-bg">
                      <div className="container-tight">
                        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mx-auto text-center mb-10 md:mb-14">
                          <span className="eyebrow mb-3 block">Specialty Portfolio</span>
                          <h2 className="section-heading">Craft in Context.</h2>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                          {galleryImages.map((img, i) => (
                            <motion.div key={img.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group relative aspect-[4/3] rounded-sm overflow-hidden">
                              <img width={1600} height={1067} decoding="async" src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                              <div className="absolute bottom-0 left-0 right-0 p-5">
                                <p className="text-white text-xs font-body font-medium tracking-wide">{img.label}</p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </section>

                    <WhoShowsUpLine />

                    <NextStepLine context="specialty-roofing" />




                  <ConversionTrustBlock variant="band" category="roofing" />
          </>
        }
        faq={
                  <section className="section-padding bg-secondary tartan-bg">
                    <div className="container-tight max-w-4xl">
                      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 md:mb-14">
                        <span className="eyebrow mb-3 block">Specialty Roofing FAQs</span>
                        <h2 className="section-heading mb-4">Questions About<br className="hidden md:block" /> Premium Roofing Work.</h2>
                      </motion.div>

                      <Accordion type="single" collapsible className="space-y-3">
                        {faqs.map((faq, i) => (
                          <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                            <AccordionItem value={`faq-${i}`} className="bg-card border border-border rounded-sm px-5 md:px-7 data-[state=open]:border-primary/15 data-[state=open]:shadow-flat transition-all duration-300">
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
        }
        coverage={
                  <ServiceInternalLinks title="Specialty Roofing" slug="specialty-roofing" />
        }
        cta={
          <>
          <ProjectSpotlight
            slugs={["brava-synthetic-shake-glenville", "standing-seam-metal-dark-bronze-highlands"]}
            heading="Recent Specialty Roofs: Brava Shake and Standing Seam."
          />
          {/* Every service page ends with the 3-field estimate form (Nov 2026). */}
          <InspectionForm />
                  <section className="section-dark tartan-dark relative overflow-hidden">
                    <motion.div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.5), hsl(var(--highland-gold) / 0))" }} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.4 }} />
                    <div className="section-padding">
                      <div className="container-tight">
                        <div className="max-w-3xl mx-auto text-center">
                          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                            <span className="eyebrow mb-5 block text-[hsl(var(--gold-ink))]">Start the Conversation</span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 leading-[1.1] text-dark-section-foreground">
                              Your Roof Should Be as Considered<br className="hidden md:block" /> as the Home Beneath It.
                            </h2>
                            <p className="text-dark-section-foreground text-base md:text-lg max-w-xl mx-auto mb-10 font-body leading-relaxed">
                              If you're building, renovating, or reimagining a home where the roof is part of the design statement — let's talk about what's possible.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                              <Link to="/request-inspection" className="btn btn-primary btn-lg group relative">
                                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                <span className="relative">{HERO_CTA.estimate}</span>
                                <ArrowRight className="w-4 h-4 relative group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                              </Link>
                              <a href={PHONE_TEL} className="btn btn-secondary btn-lg btn-on-dark group">
                                <Phone className="w-4 h-4 text-[hsl(var(--highland-gold)/0.9)]" aria-hidden="true" /> {HERO_CTA.call}
                              </a>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-dark-section-border">
                              {[
                                { icon: Gem, text: "Premium Material Specialists" },
                                { icon: Award, text: "CertainTeed ShingleMaster PREMIER Credentialed Contractor" },
                                { icon: Mountain, text: "WNC Custom Home Experience" },
                                { icon: Star, text: "Detail-Obsessed Crews" },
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
      />
      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default SpecialtyRoofing;
