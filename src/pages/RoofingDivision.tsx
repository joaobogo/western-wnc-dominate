import CertainTeedPremierBadge from "@/components/trust/CertainTeedPremierBadge";
import { HERO_CTA } from "@/lib/cta-config";
import RoofAdditionLine from "@/components/construction-page/RoofAdditionLine";
import GalleryImage from "@/components/media/GalleryImage";
import { PHONE_DISPLAY, PHONE_PLAIN, PHONE_TEL, REVIEW_STARS } from "@/data/business";
import AnswerBlock from "@/components/seo/AnswerBlock";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, Phone, Shield, Award, Clock, Star, Mountain,
  Home, Layers, Wrench, CloudLightning, Building2, CheckCircle,
  Thermometer, Wind, Droplets, MapPin, FileText, Hammer,
  ChevronRight, TreePine, Zap, Users, Eye, MessageSquare,
  Target, Ruler, ClipboardCheck, Truck, BadgeCheck, HeartHandshake
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEOHead, { serviceSchema, faqSchema, breadcrumbSchema } from "@/components/SEOHead";
import Section from "@/components/layout/Section";
import Header from "@/components/Header";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import ProofKit from "@/components/conversion/ProofKit";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import RelatedLinks from "@/components/RelatedLinks";
import InspectionForm from "@/components/InspectionForm";

import metalRoof from "@/assets/gallery/metal-005.webp";
import roofingMobileHero from "@/assets/heroes/roofing-mobile.webp";
import roofingMobileHeroSet from "@/assets/heroes/roofing-mobile.webp?w=480;640;828&format=webp&as=srcset";
import roofingMobileHeroAvif from "@/assets/heroes/roofing-mobile.webp?w=480;640;828&format=avif&as=srcset";
import metalRoofSet from "@/assets/gallery/metal-005.webp?w=1024;1600&format=webp&as=srcset";
import metalRoofAvif from "@/assets/gallery/metal-005.webp?w=1024;1600&format=avif&as=srcset";
import cedarRoof from "@/assets/gallery/cedar-001.webp";
import asphaltRoof from "@/assets/gallery/asphalt-hero.webp";
import metalCabin from "@/assets/gallery/metal-006.webp";
import bravaGlenville from "@/assets/gallery/brava-glenville-aerial.webp";
import copperCabin from "@/assets/work/roof-copper-dormer-cabin-front.webp";
import VeluxWidget from "@/components/VeluxWidget";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import WhoShowsUp from "@/components/trust/WhoShowsUp";
import RoofingPathFinder from "@/components/roofing/RoofingPathFinder";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
import { towns } from "@/data/towns";
import ProjectSpotlight from "@/components/conversion/ProjectSpotlight";
import TownServiceLinks from "@/components/seo/TownServiceLinks";

import HeroActions from "@/components/hero/HeroActions";
import { ProjectProof } from "@/components/seo/MoneyPageLocalSections";
/* ═══════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════ */

const roofingServices = [
  {
    icon: Home,
    title: "Residential Roofing",
    slug: "/roofing/residential",
    problem: "Your roof is near the end of its life and you need a replacement plan you can trust.",
    description: "Complete roof systems for mountain homes — from material selection through final walkthrough. Engineered for your elevation, exposure, and decades of WNC weather.",
    features: ["Full replacements", "New construction", "Re-roofing", "Ventilation design"],
  },
  {
    icon: Wrench,
    title: "Roof Repair",
    slug: "/roofing/roof-repair",
    problem: "You have a leak, stain, or damaged section and need it stopped before it spreads.",
    description: "Targeted repairs that stop leaks and prevent escalation. We diagnose accurately, fix it right, and document everything.",
    features: ["Leak detection", "Flashing repair", "Shingle replacement", "Chimney seals"],
  },
  {
    icon: CloudLightning,
    title: "Storm Damage & Insurance",
    slug: "/roofing/storm-damage",
    problem: "A storm hit your property and you need documented damage your insurer will accept.",
    description: "Storm-damage assessment with photo documentation, repair or replacement scoping, and insurance-ready project information when applicable.",
    features: ["Storm damage assessment", "Contractor documentation", "Adjuster coordination when appropriate", "Repair or replacement scope"],
  },
  {
    icon: Building2,
    title: "Commercial Roofing",
    slug: "/roofing/commercial",
    problem: "You manage a building or HOA and need a low-slope system kept watertight on schedule.",
    description: "Inspections, maintenance programs, and full-scope solutions for property managers, HOAs, and facility owners across Western NC.",
    features: ["Flat & low-slope systems", "TPO & EPDM", "Maintenance programs", "Multi-property"],
  },
  {
    icon: Layers,
    title: "Metal Roofing",
    slug: "/roofing/metal",
    problem: "You want a roof that outlasts shingles in wind, snow, and mountain sun exposure.",
    description: "Standing seam and other metal systems selected around roof geometry, exposure, snow shedding, drainage, and the long-term goals for the property.",
    features: ["Standing seam", "Concealed fastener", "Snow guards", "Custom colors"],
  },
  {
    icon: TreePine,
    title: "Specialty Roofing",
    slug: "/roofing/specialty",
    problem: "Your home's character calls for the cedar or slate look — installed by people who detail it right.",
    description: "Brava synthetic shake and slate, standing seam details and complex rooflines for properties that need distinctive craftsmanship and heritage character.",
    features: ["Brava synthetic shake", "Brava synthetic slate", "Standing seam details", "Complex rooflines"],
  },
];

// The hero already shows the Highlands standing seam job, so the gallery leads
// with other documented work. Captions name a town only when it is documented.
const galleryItems = [
  { image: bravaGlenville, title: "Brava Synthetic Shake: Lake Glenville", category: "Synthetic" },
  { image: cedarRoof, title: "Cedar Shake Estate: Highlands", category: "Cedar" },
  { image: asphaltRoof, title: "CertainTeed Landmark: Waynesville", category: "Shingle" },
  { image: metalCabin, title: "Standing Seam on a Log Home", category: "Metal" },
  { image: copperCabin, title: "Shingles with a Metal Porch Roof", category: "Shingle + Metal" },
];

const faqs = [
  { q: "How long does a roof replacement take in WNC?", a: "Timing depends on roof size, pitch, access, material system, weather, and any decking repairs discovered during tear-off. Highlander provides the project schedule and updates for the specific scope before work begins." },
  { q: "What roofing materials work best for mountain homes?", a: "It depends on your elevation, wind exposure, aesthetic preference, and budget. We typically recommend CertainTeed Landmark PRO dimensional shingles or standing seam metal for WNC homes — both handle high winds, heavy rain, and snow loads exceptionally well." },
  { q: "Do you handle insurance claims for storm damage?", a: "Yes. We provide complete damage documentation with photos and measurements, meet with your adjuster on-site, and coordinate the entire repair or replacement process through your insurance claim." },
  { q: "Metal or shingles in the mountains?", a: "Both work here when they are installed for the site. CertainTeed Landmark Pro dimensional shingles cost less up front and suit most homes. Standing seam metal costs more, lasts 40 years or more on a correctly designed system, sheds snow and holds up on exposed ridges, so it often wins on second homes, steep roofs and high-elevation lots. We price both in writing when both make sense for your roof." },
  { q: "What does a new roof cost in Western North Carolina?", a: "Replacement pricing is scope-based — every proposal reflects size, material system, pitch complexity, and access conditions. We provide free estimates as a detailed, grouped-cost proposal after assessing your specific property rather than publishing a generic range." },
  { q: "Are you certified to install specific roofing brands?", a: "Highlander is a CertainTeed ShingleMaster PREMIER Credentialed Contractor and a VELUX Certified Installer. Product, system, and warranty eligibility are confirmed for the specific project before installation." },
  { q: "Do you offer warranties on your roofing work?", a: "Warranty coverage, for materials and for workmanship, depends on the manufacturer, products, roof assembly, and written scope. Highlander reviews the coverage that applies to your project before installation and provides the applicable documentation." },
  { q: "Can I finance a new roof?", a: "Ask the Highlander team about the financing options currently available for your project. Availability, provider terms, and eligibility are confirmed before you make a commitment." },
  { q: "How do I know if I need a repair or full replacement?", a: "We'll assess your roof honestly and explain both options with their pros, cons, and costs. We never recommend a replacement when a repair will extend the life of your roof — and we'll document our reasoning so you can decide with confidence." },
];

const trustSignals = [
  { icon: Award, label: "CertainTeed ShingleMaster PREMIER Credentialed Contractor", detail: "Manufacturer credential" },
  { icon: Shield, label: "Licensed General Contractor", detail: "State of North Carolina" },
  { icon: FileText, label: "Written Project Scope", detail: "Project-specific terms" },
  { icon: Clock, label: "Storm Damage Assessment", detail: "Documented next steps" },
];

/* ═══════════════════════════════════════════
   ROOFLINE SVG — designer motif
   ═══════════════════════════════════════════ */
const RooflineSVG = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={className}>
    <motion.path
      d="M0,60 L0,40 L180,10 L360,40 L480,8 L600,40 L720,5 L840,35 L960,12 L1080,38 L1200,6 L1320,32 L1440,15 L1440,60 Z"
      fill="currentColor"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    />
    <motion.path
      d="M0,40 L180,10 L360,40 L480,8 L600,40 L720,5 L840,35 L960,12 L1080,38 L1200,6 L1320,32 L1440,15"
      fill="none"
      stroke="hsl(var(--highland-gold))"
      strokeWidth="1"
      strokeOpacity="0.3"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
    />
  </svg>
);

/* ═══════════════════════════════════════════
   PAGE COMPONENT
   ═══════════════════════════════════════════ */
/** Towns we publish a page for, grouped by county in the order the town data lists them. */
const wncCounties = Object.entries(
  towns
    .filter((t) => t.indexable !== false)
    .reduce<Record<string, typeof towns>>((acc, t) => {
      (acc[t.county] ||= []).push(t);
      return acc;
    }, {}),
);

const RoofingDivision = () => {
  return (
    <>
      <SEOHead
        title="Roofing Contractor in Western NC | Highlander"
        description="Roofing in Western North Carolina: repair, replacement, metal, cedar, storm damage, skylights, gutters, and commercial systems from Highlander."
        path="/roofing"
        jsonLd={[
          serviceSchema({ name: "Roofing Services", description: "Expert residential and commercial roofing across Western North Carolina.", url: "/roofing" }),
          breadcrumbSchema([{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }]),
          faqSchema(faqs.map(f => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Header />
      <PageBreadcrumbs items={[{ name: "Home", url: "/" }, { name: "Roofing", url: "/roofing" }]} />
      <main id="main-content" className="md:pt-0">
        {/* ─── HERO ─── */}
        <section className="relative min-h-[70vh] md:min-h-[80vh] flex items-end overflow-hidden hero-legible">
          <div className="absolute inset-0">
            <picture>
              <source media="(max-width: 767px)" type="image/avif" srcSet={roofingMobileHeroAvif} sizes="100vw" />
              <source media="(max-width: 767px)" type="image/webp" srcSet={roofingMobileHeroSet} sizes="100vw" />
              <source type="image/avif" srcSet={metalRoofAvif} sizes="100vw" />
              <source type="image/webp" srcSet={metalRoofSet} sizes="100vw" />
              <img width={1600} height={1067} decoding="async" fetchPriority="high"
                src={metalRoof}
                alt="Dark bronze standing seam metal roof on a steep-pitch mountain home in Highlands, NC"
                className="w-full h-full object-cover object-[50%_25%] md:object-center"
                loading="eager"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.65)] via-[hsl(var(--hero-overlay)/0.35)] to-[hsl(var(--hero-overlay)/0.1)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.4)] via-transparent to-transparent opacity-80" />
          </div>

          <div className="absolute bottom-0 left-0 right-0 z-[1] text-background">
            <RooflineSVG className="w-full h-[40px] md:h-[60px]" />
          </div>

          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.6)] to-[hsl(var(--heritage-green)/0)] z-10" />

          <motion.div
            className="absolute left-0 top-0 w-[2px] z-20"
            style={{ background: "linear-gradient(to bottom, hsl(var(--highland-gold)), hsl(var(--highland-gold) / 0))" }}
            initial={{ height: "0%" }}
            animate={{ height: "100%" }}
            transition={{ duration: 0.4, delay: 0.3 }}
          />

          <div className="relative z-10 w-full px-5 md:px-8 lg:px-16 hero-clears-header pb-24 md:pb-32">
            <div className="max-w-3xl flex flex-col">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="order-4 md:order-none flex flex-col gap-4 md:gap-6 mt-8 md:mt-0 mb-0 md:mb-8"
              >
                <div className="inline-flex items-center gap-4">
                  <div className="h-10 w-px bg-[hsl(var(--highland-gold)/0.5)]" />
                  <div className="flex flex-col">
                    <span className="text-body-xs font-heading font-bold text-white tracking-[0.1em]">Highlander</span>
                    <span className="text-caption font-body font-bold text-[hsl(var(--gold-ink))] uppercase tracking-[0.2em] -mt-1">Roofing Division</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-none bg-primary/20 flex items-center justify-center">
                    <Home className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
                  </div>
                  <span className="text-caption md:text-caption font-body font-semibold uppercase tracking-[0.2em] text-primary-foreground">
                    Authority Since 2017
                  </span>
                </div>
              </motion.div>

              <h1 className="order-1 md:order-none mb-4 md:mb-8 text-heading md:text-5xl lg:text-6xl xl:text-8xl font-heading font-bold text-primary-foreground leading-[0.98] tracking-tight">
                <span className="block">
                  <span className="block overflow-hidden mb-2">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Roofing Contractor for
                    </motion.span>
                  </span>{" "}
                  <span className="block overflow-hidden">
                    <motion.span
                      className="block"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      Western NC <span className="text-[hsl(var(--gold-ink))]">Weather.</span>
                    </motion.span>
                  </span>
                </span>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="order-2 md:order-none text-body-sm md:text-body-lg text-primary-foreground max-w-2xl mb-5 md:mb-12 leading-snug md:leading-relaxed font-body font-medium"
              >
                <span className="md:hidden">We inspect, spec the right system for your elevation, and put scope and price in writing first.</span>
                <span className="hidden md:inline">Wind-driven rain, ice, and ridgeline exposure end mountain roofs early. We evaluate your roof's condition, spec the best roofing system for your elevation, shingle or standing seam metal, and put the scope and price in writing before you sign a contract — CertainTeed credentialed, fully insured, and licensed as an NC General Contractor.</span>
              </motion.p>

              <HeroActions location="roofing_hero" className="order-3 md:order-none" />

              <HeroTrustLine className="order-3 md:order-none mt-4 md:mt-6" />
            </div>
          </div>
        </section>

        <AnswerBlock
          question="What roofing services does Highlander provide in Western North Carolina?"
          answer="Highlander Building Services, Inc. is a residential and commercial roofing contractor handling roofing inspections, roof repair services, full roof replacement, metal roof installation, synthetic slate and shake, skylights, gutters, and storm damage assessment across Western NC. Work is supported from the Franklin and Sylva showrooms, with the project scope documented before installation."
          points={[
            "Repair, replacement, metal, and specialty roofing",
            "Storm damage inspections after mountain weather",
            `Call ${PHONE_PLAIN} to reach a roofing lead`,
          ]}
        />

        {/* ─── EDITORIAL GALLERY ─── */}
        <Section density="default" width="wide" className="bg-background">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10"
          >
            <div>
              <span className="eyebrow mb-3 block">Roofing Portfolio</span>
              <h2 className="section-heading">
                Recent Roofing<br className="hidden md:block" /> Projects.
              </h2>
            </div>
            <Link
              to="/recent-projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[hsl(var(--gold-ink))] hover:text-[hsl(var(--gold-ink))]/80 transition-colors font-body"
            >
              Full Gallery
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Editorial layout: large feature + grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Featured large image */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group relative aspect-[4/3] lg:aspect-auto lg:row-span-2 rounded-none overflow-hidden"
            >
              <GalleryImage width={1600} height={1067} decoding="async" sizes="(max-width: 1024px) 100vw, 50vw" src={galleryItems[0].image} alt={galleryItems[0].title} className="w-full h-full object-cover img-zoom-dramatic transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--heritage-charcoal)/0.92)] via-[hsl(var(--heritage-charcoal)/0.3)] to-transparent" />
              <div className="absolute top-4 left-4 text-caption font-body font-semibold uppercase tracking-[0.14em] bg-[hsl(var(--highland-gold))] text-accent-foreground px-3 py-1.5 rounded-none">Featured</div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                <span className="text-caption font-body font-semibold uppercase tracking-[0.15em] text-white/85 mb-1 block">{galleryItems[0].category}</span>
                <h3 className="font-heading font-bold text-white text-lg md:text-xl">{galleryItems[0].title}</h3>
              </div>
            </motion.div>

            {/* Grid of smaller images */}
            <div className="grid grid-cols-2 gap-4">
              {galleryItems.slice(1, 5).map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  className="group relative aspect-[4/3] rounded-none overflow-hidden"
                >
                  <GalleryImage width={1600} height={1067} decoding="async" src={item.image} alt={item.title} className="w-full h-full object-cover img-zoom-dramatic transition-transform duration-700" loading="lazy" sizes="(max-width: 1024px) 50vw, 25vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--heritage-charcoal)/0.92)] via-[hsl(var(--heritage-charcoal)/0.3)] to-transparent" />
                  <div className="absolute top-2 left-2 text-caption font-body font-semibold uppercase tracking-[0.12em] bg-primary/90 text-primary-foreground px-2 py-0.5 rounded-none">{item.category}</div>
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <h3 className="font-heading font-semibold text-white text-xs">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* ─── INTENT ROUTER ─── */}
        {/* One "what's going on with your roof" picker per page: RoofingPathFinder
            below (five paths plus the phone). A second, shorter picker here
            repeated it (Nov 2026 audit). */}

        {/* ─── TRUST STRIP ─── */}
        <section className="bg-primary text-primary-foreground tartan-dark">
          <div className="container-tight px-5 md:px-8 py-6 md:py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-0 md:divide-x md:divide-dark-section-border">
              {trustSignals.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex flex-col items-center text-center md:px-6"
                >
                  {item.label.includes("CertainTeed") ? <CertainTeedPremierBadge className="mb-2" /> : <item.icon className="w-5 h-5 text-[hsl(var(--highland-gold)/0.7)] mb-2" />}
                  <span className="text-xs font-heading font-semibold text-primary-foreground mb-0.5">{item.label}</span>
                  <span className="text-caption text-primary-foreground font-body">{item.detail}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── ROOFING SERVICES ECOSYSTEM ─── */}
        <Section density="default" width="wide" className="bg-background">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center mb-12 md:mb-16"
          >
            <span className="eyebrow mb-3 block">Roofing Services</span>
            <h2 className="section-heading mb-4">
              Residential and Commercial Roofing{" "}<br className="hidden md:block" /> From One Contractor.
            </h2>
            <p className="text-muted-foreground text-base font-body max-w-lg mx-auto">
              From your first phone call to your warranty package delivery — dependable roofing
              solutions for every need, handled under one roof, with one standard.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {roofingServices.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <Link
                  to={service.slug}
                  className="group block h-full bg-card border border-border rounded-none overflow-hidden hover:border-primary/20 card-lift spotlight-hover"
                >
                  <div className="h-[2px] w-full bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.3)] to-[hsl(var(--heritage-green)/0)]" />

                  <div className="p-6 md:p-7 flex flex-col h-full">
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-none bg-primary/8 flex items-center justify-center group-hover:bg-primary/14 transition-colors">
                        <service.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-caption font-body font-semibold uppercase tracking-[0.14em] text-primary/80 group-hover:text-primary/80 transition-opacity">
                        Roofing
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-bold text-foreground mb-2.5 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-body-xs leading-relaxed font-body text-muted-foreground mb-5">
                      {service.problem}
                    </p>
                    <div className="flex-grow" />

                    <span className="inline-flex items-center gap-1.5 font-semibold text-sm text-primary group-hover:gap-2.5 transition-[color,background-color,border-color,opacity,transform] font-body mt-auto">
                      See {service.title} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ─── NOT SURE WHICH YOU NEED? ─── */}
        <RoofingPathFinder />

        {/* ─── LOCAL PROOF ─── */}
        {/* ─── FAQS ─── */}
        <Section density="default" width="tight" className="bg-secondary tartan-bg">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-14"
          >
            <span className="eyebrow mb-3 block">Roofing FAQs</span>
            <h2 className="section-heading mb-4">
              Common Questions{" "}<br className="hidden md:block" /> Before You Hire a Roofer.
            </h2>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="bg-card border border-border rounded-none px-5 md:px-7 data-[state=open]:border-primary/15 data-[state=open]:shadow-flat transition-[color,background-color,border-color,opacity,transform] duration-300"
                >
                  <AccordionTrigger className="py-5 md:py-6 hover:no-underline gap-4">
                    <span className="font-heading font-semibold text-foreground text-body-sm leading-snug text-left">
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pr-2">
                    <p className="text-muted-foreground text-sm leading-relaxed font-body">
                      {faq.a}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </Section>

        <WhoShowsUp />

        {/* ─── ROOFING ACROSS WESTERN NC (15 Sep 2026 SEO audit) ───
            "roofing company western north carolina", "roof repair western north
            carolina" and "storm damage roof repair western north carolina" sit at
            positions 8–15 on this hub with almost no clicks. A visible list of the
            counties and towns we actually drive to, linked to the town pages,
            gives those queries something concrete to land on. */}
        {/* Site Fix Spec 17 Dec 2026 (HL-08): the three roofs we install, side by side. */}
        <Section density="default" aria-labelledby="choose-roof-h">
          <h2 id="choose-roof-h" className="section-heading mb-4">Choose your roof</h2>
          <p className="max-w-3xl text-muted-foreground font-body leading-relaxed mb-8">
            We install three roofing systems on homes, and each one wins on a different kind of house and lot. We'll tell you which fits yours, and price the alternatives in writing when more than one does.
          </p>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="border border-border bg-card p-6">
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">CertainTeed Landmark Pro shingles</h3>
              <p className="font-body text-body-sm text-muted-foreground leading-relaxed mb-4">Dimensional asphalt shingles, installed as a complete CertainTeed system by a ShingleMaster PREMIER contractor. The lowest cost per square of the three and right for most valley and in-town homes. We don't install 3-tab.</p>
              <Link to="/roofing/residential" className="font-semibold text-primary underline underline-offset-4">Landmark Pro shingle roofs</Link>
            </div>
            <div className="border border-border bg-card p-6">
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">Standing seam metal</h3>
              <p className="font-body text-body-sm text-muted-foreground leading-relaxed mb-4">Concealed-fastener panels that last 40 years or more on a correctly designed system and shed snow and ice. The choice for steep roofs, exposed ridges and second homes that sit empty in winter.</p>
              <Link to="/roofing/metal" className="font-semibold text-primary underline underline-offset-4">Standing seam metal roofs</Link>
            </div>
            <div className="border border-border bg-card p-6">
              <h3 className="font-heading font-bold text-xl text-foreground mb-2">Brava synthetic shake and slate</h3>
              <p className="font-body text-body-sm text-muted-foreground leading-relaxed mb-4">The look of cedar shake or slate without the weight of slate or the rot and upkeep of wood. Common on Highlands, Cashiers and lake homes where the roof is a big part of how the house looks.</p>
              <Link to="/roofing/brava-synthetic" className="font-semibold text-primary underline underline-offset-4">Brava synthetic roofing</Link>
            </div>
          </div>
          <p className="mt-6 font-body text-body text-muted-foreground">
            Wondering about price? See <Link to="/roofing-cost-western-nc" className="text-primary underline underline-offset-4">2026 roof cost ranges for Western NC</Link>.
          </p>
        </Section>

        <ProjectProof
          heading="Recent roofing projects"
          intro="One of each: a standing seam estate roof in Highlands, a Landmark replacement in Waynesville and a Brava re-roof near Lake Glenville."
          slugs={["standing-seam-metal-dark-bronze-highlands", "certainteed-landmark-weathered-wood-waynesville", "brava-synthetic-shake-glenville"]}
        />

        <Section density="default" className="bg-secondary/40 border-t border-border/60">
          <div className="max-w-2xl mb-8 md:mb-10">
            <span className="eyebrow mb-3 block">Service Area</span>
            {/* HL-08: spec heading; the full county and town list stays. */}
            <h2 className="section-heading mb-4">Where we work</h2>
            <p className="text-muted-foreground font-body leading-relaxed">
              Crews are based in Franklin and Sylva, southwest of Asheville, and we roof homes across {wncCounties.length} counties in the Blue Ridge mountains of Western NC. Unlike roofing companies that travel in from outside the area, we work where we live. Pick your town for local conditions, drive times, and how we schedule work there.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {wncCounties.map(([county, list]) => (
              <div key={county} className="border border-border bg-card rounded-sm px-5 py-5">
                <h3 className="font-heading font-bold text-foreground mb-3">{county}</h3>
                <ul className="flex flex-wrap gap-2">
                  {list.map((t) => (
                    <li key={t.slug}>
                      <Link
                        to={`/service-areas/${t.slug}`}
                        className="inline-flex min-h-[44px] items-center border border-border bg-background px-3 text-sm font-semibold text-primary hover:border-primary/40 transition-colors"
                      >
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground font-body">
            Not listed? <Link to="/service-areas" className="text-primary font-semibold underline underline-offset-4">See the full service area</Link> or call {PHONE_DISPLAY} — if we can reach it from Franklin or Sylva in a normal working day, we roof it.
          </p>
        </Section>

        <VeluxWidget
          heading="VELUX Skylights, Installed by a Certified Roofer"
          description="Daylight and fresh air for mountain homes. Browse the VELUX lineup below, then talk to our team about adding or replacing skylights during your roofing project."
          className="section-padding bg-background border-t border-border/60"
        />

        <ProjectSpotlight
          slugs={["certainteed-landmark-weathered-wood-waynesville", "standing-seam-metal-dark-bronze-highlands"]}
          eyebrow="Recent Roofs"
          heading="Two documented Highlander roofs"
          intro="A shingle replacement in Waynesville and a standing seam metal roof in Highlands. Tap either one for the full scope, photos and timeline."
        />
        <TownServiceLinks
          service="roof-replacement"
          label="roof replacement"
          heading="Roof replacement by town"
        />
        <ProofKit topic="roofing" reviews articles />
        <InspectionForm />

        {/* ─── CLOSING CTA ─── */}
        <section className="section-dark tartan-dark relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-px"
            style={{ background: "linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.5), hsl(var(--highland-gold) / 0))" }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="section-padding">
            <div className="container-tight">
              <div className="max-w-3xl mx-auto text-center">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="eyebrow mb-5 block text-[hsl(var(--gold-ink))]">
                    Your Roof, Our Expertise
                  </span>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 leading-[1.1] text-dark-section-foreground">
                    Your Roof Protects Everything<br className="hidden md:block" /> That Matters. Plan It With<br className="hidden md:block" /> a Team That Knows.
                  </h2>
                  <p className="text-dark-section-foreground text-base md:text-lg max-w-xl mx-auto mb-10 font-body leading-relaxed">
                    Whether it's time for a replacement, a repair, or seasonal maintenance —
                    let's build a plan that gives you confidence for the next 30 years.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                    <Link
                      to="/request-inspection"
                      className="btn btn-primary btn-lg group relative"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      <span className="relative">{HERO_CTA.estimate}</span>
                      <ArrowRight className="w-4 h-4 relative group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Link>
                    <a
                      href={PHONE_TEL}
                      className="btn btn-secondary btn-lg btn-on-dark group"
                    >
                      <Phone className="w-4 h-4 text-[hsl(var(--highland-gold)/0.9)]" aria-hidden="true" />
                      {HERO_CTA.call}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-6 pt-8 border-t border-dark-section-border">
                    {[
                      { icon: Shield, text: "Licensed & Insured" },
                      { icon: Award, text: "CertainTeed ShingleMaster PREMIER" },
                      { icon: Clock, text: "Business-Hours Response" },
                      { icon: Star, text: `${REVIEW_STARS} Google Rating` },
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
        <RelatedLinks
          eyebrow="Keep Exploring"
          heading="Roofing costs and the towns we serve"
          columns={2}
          links={[
            { label: "Roof Replacement Cost in Western NC (2026)", href: "/roofing-cost-western-nc", description: "Material tiers, repair bands and what moves the price" },
            { label: "Metal Roofing Cost in Western NC (2026)", href: "/roofing/metal/cost", description: "Price ranges per square for each metal system" },
            { label: "Seamless Gutters & Gutter Guards", href: "/roofing/gutters", description: "Sized for mountain rainfall, installed with the roof" },
            { label: "Skylights & VELUX Installation", href: "/roofing/skylights", description: "Daylight and ventilation, flashed as part of the roof" },
            { label: "Roofing for Property Managers & HOAs", href: "/roofing/property-managers", description: "Scheduled inspections and photo reports for boards" },
            { label: "Roofers in Franklin, NC", href: "/service-areas/franklin-nc", description: "Our home market in Macon County" },
            { label: "Roofers in Highlands, NC", href: "/service-areas/highlands-nc", description: "Roofing built for 4,000 feet" },
            { label: "Roofers in Cashiers, NC", href: "/service-areas/cashiers-nc", description: "Roofs built for plateau rain" },
            { label: "Roofers in Sylva, NC", href: "/service-areas/sylva-nc", description: "Jackson County roofing" },
            { label: "Glenville, NC Roofing Company", href: "/service-areas/lake-glenville-nc", description: "Lake Glenville roofs built for plateau rain" },
            { label: "Macon County, NC Roofing", href: "/service-areas/county/macon-county", description: "Franklin, Highlands, Otto and Scaly Mountain" },
          ]}
        />
      </main>
      <ConversionTrustBlock variant="band" category="roofing" />
      <RoofAdditionLine />
      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default RoofingDivision;
