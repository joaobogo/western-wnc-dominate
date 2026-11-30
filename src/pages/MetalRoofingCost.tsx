import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mountain, Snowflake } from "lucide-react";
import SEOHead, { buildPageSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import TrustStrip from "@/components/TrustStrip";
import InspectionForm from "@/components/InspectionForm";
import AnswerBlock from "@/components/seo/AnswerBlock";
import RelatedLinks from "@/components/RelatedLinks";
import { PHONE_DISPLAY, PHONE_PLAIN, PHONE_TEL } from "@/data/business";
import ProjectSpotlight from "@/components/conversion/ProjectSpotlight";
import TownServiceLinks from "@/components/seo/TownServiceLinks";
import {
  metalSystems,
  metalCostFactors,
  metalCostAnswer,
  METAL_COST_YEAR,
} from "@/data/metal-roof-cost";

const faqs = [
  {
    q: "How much does a metal roof cost in Western North Carolina?",
    a: `This year, installed metal roofing prices in Western NC typically run $650–$1,100 per square for exposed fastener panels, $1,000–$1,700 per square for metal shingles, and $1,300–$2,100 per square for standing seam. A square is 100 square feet of roof area, which is more than 100 square feet of floor area once pitch is counted.`,
  },
  {
    q: "Is metal more expensive than a shingle roof here?",
    a: "On quote day, yes — standing seam commonly runs two to three times a dimensional asphalt roof on the same house. Over a 40-year window the math narrows considerably: a new metal roof typically outlives two shingle roofs, holds up better to ice loading and wind at elevation, and metal roofs last long enough to protect your home for decades. That is usually what tips homeowners who are considering metal to go with metal.",
  },
  {
    q: "Do I need snow guards on a mountain metal roof?",
    a: "Anywhere the roof sheds over an entry, walkway, deck, driveway, or gas meter, yes. Metal releases snow in sheets rather than melting it off gradually. Engineered retention is sized to the elevation-driven snow load and local building codes, and generally adds $12–$25 per linear foot.",
  },
  {
    q: "Why do two similar homes get very different quotes from the same roofing contractor?",
    a: "Pitch, access, and detail count. A 9/12 roof on a switchback drive with four dormers and two valleys takes far more staging and custom flashing than a walkable 5/12 gable of the same square footage — even with identical panels. Any roofer who works these mountains prices that in from the start; roofing companies that do not tend to find it out mid-job.",
  },
  {
    q: "Can metal go over an existing shingle roof?",
    a: "Sometimes, if the existing roof is a single layer on a sound deck with the right framing. We inspect the old roof and the sheathing first. If the deck is soft or already carries two layers, we tear off and do a full replacement — laying metal over a compromised deck buys a few dollars now and costs a roof later.",
  },
  {
    q: "Are these prices a quote?",
    a: `No. They are honest current ranges for Western North Carolina so you can budget before investing in a new roof. A measured on-site inspection gives you a written roofing estimate, including a per-sheet decking rate agreed before the roof comes off.`,
  },
];

const MetalRoofingCost = () => (
  <>
    <SEOHead
      title={`Metal Roofing Cost in Western NC (${METAL_COST_YEAR} Guide) | Highlander`}
      description={`Metal roofing cost in Western NC for ${METAL_COST_YEAR}: price ranges per square for standing seam, exposed fastener and metal shingles, plus what moves the price.`}
      path="/roofing/metal/cost"
      jsonLd={buildPageSchema({
        type: "service",
        service: {
          name: "Metal Roofing Cost Estimating",
          description:
            "Measured, written metal roofing estimates for homeowners across Western North Carolina — standing seam, exposed fastener, and metal shingle systems.",
          url: "/roofing/metal/cost",
          areaServed: "Western North Carolina",
        },
        breadcrumbs: [
          { name: "Home", url: "/" },
          { name: "Roofing", url: "/roofing" },
          { name: "Metal Roofing", url: "/roofing/metal" },
          { name: "Metal Roofing Cost", url: "/roofing/metal/cost" },
        ],
        faqs: faqs.map((f) => ({ question: f.q, answer: f.a })),
      })}
    />
    <Header />
    <PageBreadcrumbs
      items={[
        { name: "Home", url: "/" },
        { name: "Roofing", url: "/roofing" },
        { name: "Metal Roofing", url: "/roofing/metal" },
        { name: "Metal Roofing Cost", url: "/roofing/metal/cost" },
      ]}
    />

    <main id="main-content">
      {/* HERO */}
      <section className="bg-heritage-charcoal hero-clears-header pb-14 md:pb-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{ backgroundImage: "url('/tartan.webp')", backgroundSize: "300px auto" }}
        />
        <div className="container-tight relative z-10">
          <span className="text-caption md:text-body-xs font-body font-bold uppercase tracking-[0.3em] text-[hsl(var(--gold-ink))] block mb-4">
            {METAL_COST_YEAR} Cost Guide
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6 max-w-4xl">
            Metal Roofing Cost in{" "}
            <span className="text-[hsl(var(--gold-ink))]">Western NC</span> ({METAL_COST_YEAR})
          </h1>
          <p className="text-white/95 text-lg md:text-xl max-w-2xl leading-relaxed font-body mb-8">
            Installed price ranges per square by system, and the mountain conditions — pitch, access,
            and snow retention — that decide where inside the range your roof lands.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/request-inspection" className="btn btn-primary btn-md">
              Get My Written Estimate <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={PHONE_TEL}
              aria-label={`Call Highlander Building Services at ${PHONE_PLAIN}`}
              className="btn btn-secondary btn-md btn-on-dark"
            >
              <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* ANSWER-FIRST */}
      <section className="section-padding bg-background">
        <div className="container-tight max-w-4xl">
          <AnswerBlock
            question={`How much does a metal roof cost in Western North Carolina in ${METAL_COST_YEAR}?`}
            answer={metalCostAnswer.replace("decking repairs push a mountain project", "sheathing repairs push a mountain roofing project")}
            points={[
              "Exposed fastener: $650–$1,100 per installed square",
              "Metal shingles: $1,000–$1,700 per installed square",
              "Standing seam: $1,300–$2,100 per installed square",
              "Ranges, not quotes — your number is measured and written",
            ]}
          />
        </div>
      </section>

      {/* SYSTEMS */}
      <section className="section-padding bg-secondary">
        <div className="container-tight max-w-5xl">
          <span className="text-caption font-body font-bold uppercase tracking-[0.3em] text-primary block mb-3">
            System by system
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Metal roof replacement cost per square in Western NC
          </h2>
          <p className="text-muted-foreground font-body max-w-2xl mb-10 leading-relaxed">
            One roofing square is 100 square feet of roof surface. We quote ranges rather than one average cost because pitch and access move the number as much as the panel does. For a metal roof replacement on a 2,000 sq ft mountain home with a
            steep pitch, that commonly means 24–30 squares once the roof planes are measured.
          </p>

          <div className="space-y-6">
            {metalSystems.map((m, i) => (
              <motion.article
                key={m.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="bg-background border border-border rounded-sm p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-2">{m.name}</h3>
                <p className="text-lg font-body font-bold text-primary mb-1">{m.rangePerSquare}</p>
                <p className="text-sm text-muted-foreground font-body mb-1">{m.rangePerSqFt}</p>
                <p className="text-sm text-muted-foreground font-body mb-4">Service life: {m.lifespan}</p>
                <p className="text-muted-foreground font-body leading-relaxed mb-4">{m.body}</p>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">
                  <span className="font-bold text-foreground">Best fit: </span>
                  {m.bestFor}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* STANDING SEAM VS EXPOSED FASTENER — merged from /blog/metal-roofing-cost-wnc (round 3, 30 Nov 2026) */}
      <section className="section-padding bg-background" id="standing-seam-vs-exposed-fastener">
        <div className="container-tight max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Standing seam vs. exposed fastener: which one fits your house
          </h2>
          <p className="text-muted-foreground font-body max-w-3xl mb-8 leading-relaxed">
            These are the two metal systems most homeowners compare, and they are very different roofs. The
            short version: exposed fastener is the cheapest way to get metal, with screws to maintain;
            standing seam costs more and has nothing exposed to wear out.
          </p>
          <div className="overflow-x-auto mb-8">
            <table className="w-full text-left font-body text-sm md:text-base border border-border">
              <thead className="bg-secondary">
                <tr>
                  <th scope="col" className="p-3 font-bold text-foreground"></th>
                  <th scope="col" className="p-3 font-bold text-foreground">Standing seam</th>
                  <th scope="col" className="p-3 font-bold text-foreground">Exposed fastener</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {[
                  ["Installed price", metalSystems[0].rangePerSquare, metalSystems[1].rangePerSquare],
                  ["How it's fastened", "Hidden clips under raised seams; no screws through the panel face", "Gasketed screws driven through the panel face into the deck or purlins"],
                  ["How panels move", "Panels float on the clips, so heat and freeze-thaw don't work the fasteners loose", "Expansion works the screws; they can back out over the years"],
                  ["Maintenance", "Check sealant at penetrations and trim", "Rubber gaskets are a wear item and need inspection and replacement as the roof ages"],
                  ["Service life", metalSystems[0].lifespan, metalSystems[1].lifespan],
                  ["Best fit", "Primary homes, steep pitches, long runs, ridge-top wind and snow", "Barns, workshops, outbuildings, cabins and simple gable roofs"],
                ].map(([label, ss, ef]) => (
                  <tr key={label} className="border-t border-border align-top">
                    <th scope="row" className="p-3 font-bold text-foreground">{label}</th>
                    <td className="p-3">{ss}</td>
                    <td className="p-3">{ef}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="text-xl md:text-2xl font-heading font-bold text-foreground mb-3">
            What a wind-rated mountain metal roof includes
          </h3>
          <p className="text-muted-foreground font-body max-w-3xl mb-4 leading-relaxed">
            North Carolina code sets wind-load design by your site's exposure. On a metal roof, meeting it
            comes down to four line items, and a quote far below the others is often missing one of them:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground font-body max-w-3xl leading-relaxed">
            <li>Panel gauge heavy enough to resist the required uplift (24-gauge steel is standard for premium standing seam here)</li>
            <li>Clip spacing tightened at the eaves, ridges and corners, where uplift concentrates</li>
            <li>A fastener schedule matched to the tested assembly</li>
            <li>Edge metal and trim installed to the manufacturer's wind-tested details</li>
          </ul>
        </div>
      </section>

      {/* MOUNTAIN FACTORS */}
      <section className="section-padding bg-heritage-charcoal">
        <div className="container-tight max-w-5xl">
          <span className="text-caption font-body font-bold uppercase tracking-[0.3em] text-[hsl(var(--gold-ink))] block mb-3 flex items-center gap-2">
            <Mountain className="w-4 h-4" aria-hidden="true" /> Mountain-specific factors
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-10">
            What moves the cost to install a metal roof inside the range
          </h2>
          <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
            {metalCostFactors.map((f) => (
              <div key={f.title} className="flex gap-4">
                <Snowflake
                  className="w-5 h-5 text-[hsl(var(--gold-ink))] flex-shrink-0 mt-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading font-bold text-lg text-white mb-2">{f.title}</h3>
                  <p className="text-white/80 font-body leading-relaxed">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectSpotlight
        slugs={["standing-seam-metal-dark-bronze-highlands"]}
        eyebrow="A Real Metal Roof"
        heading="What a Finished Standing Seam Job Looks Like."
      />
      <TownServiceLinks
        service="metal-roofing"
        label="metal roofing"
        heading="Metal Roofing by Town."
        intro="Elevation, snow load and exposure change what a metal roof needs. Each town page covers the local conditions."
      />

      {/* FAQ */}
      <section className="section-padding bg-background">
        <div className="container-tight max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
            Frequently asked metal roofing cost questions
          </h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-l-2 border-primary/30 pl-5 py-1">
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">{f.q}</h3>
                <p className="text-muted-foreground font-body leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InspectionForm />

      <RelatedLinks
        heading="Keep reading"
        links={[
          { label: "Metal roofing in Western North Carolina", href: "/roofing/metal" },
          { label: "Full Western NC roofing cost guide", href: "/roofing-cost-western-nc" },
          { label: "Metal vs. shingle roofs in Western NC", href: "/blog/metal-vs-shingle-roof-western-nc" },
          { label: "Roof replacement in Western NC", href: "/roofing/roof-replacement" },
          { label: "Roof financing options", href: "/financing" },
        ]}
      />
    </main>

    <Footer />
    <StickyMobileCTA />
  </>
);

export default MetalRoofingCost;
