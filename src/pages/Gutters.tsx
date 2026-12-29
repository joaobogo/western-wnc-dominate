import { PHONE_DISPLAY, PHONE_TEL } from "@/data/business";
import { smallSrc } from "@/lib/gallery-srcset";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Phone, CheckCircle, Droplets, Shield, Wind, Home, ChevronRight } from "lucide-react";
// Illustrative close-up (generated, Nov 2026); the gutter-guard photo further down is real Highlander work.
const guttersImg = "/media/highlander-seamless-gutter-eave.webp";
const guttersImgSet = "/media/highlander-seamless-gutter-eave-640.webp 640w, /media/highlander-seamless-gutter-eave-960.webp 960w, /media/highlander-seamless-gutter-eave.webp 1600w";
import gutterGuard from "@/assets/work/roof-gutter-guard-eave.webp";
import gutterGuardSet from "@/assets/work/roof-gutter-guard-eave.webp?w=640;960;1280;1600&format=webp&as=srcset";
import SEOHead, { buildPageSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import InspectionForm from "@/components/InspectionForm";
import AttributedReviews from "@/components/trust/AttributedReviews";
import CTABlock from "@/components/CTABlock";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import ServicePageTemplate from "@/components/service/ServicePageTemplate";
import ServiceSubtopics from "@/components/service/ServiceSubtopics";
import { gutterSubtopics } from "@/data/service-subtopics";
import AnswerBlock from "@/components/seo/AnswerBlock";
import CostOfWaiting from "@/components/conversion/CostOfWaiting";
import CostContextBlock from "@/components/conversion/CostContextBlock";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import ServiceInternalLinks from "@/components/ServiceInternalLinks";
import TownServiceLinks from "@/components/seo/TownServiceLinks";
import NextStepLine from "@/components/conversion/NextStepLine";
import WhoShowsUpLine from "@/components/trust/WhoShowsUpLine";

import HeroActions from "@/components/hero/HeroActions";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
import { ProjectProof, WhereWeWork } from "@/components/seo/MoneyPageLocalSections";
const faqs = [
  { q: "What size gutters do mountain homes need?", a: "Most WNC homes benefit from 6-inch K-style seamless gutters with oversized 3x4 downspouts. The steep terrain and heavy rainfall here demand higher-capacity systems than standard 5-inch gutters provide." },
  { q: "How much do new gutters cost in Western NC?", a: "Pricing is based on linear footage, drop count, material, and whether guards are added. We provide a tailored estimate after measuring your home." },
  { q: "Do you install gutter guards?", a: "Yes. We install micro-mesh and reverse-curve gutter guards that prevent leaves, pine needles, and debris from clogging your gutters — especially important in WNC's heavily wooded areas." },
  { q: "How often should gutters be cleaned?", a: "Under mountain tree cover, plan on two cleanings each fall: one before the heavy leaf drop and a follow-up once the canopy is bare. Gutter cleaning is also part of a roof maintenance visit, so we can check the gutters and the roofline in the same trip." },
  { q: "Can you repair existing gutters instead of replacing them?", a: "Often, yes. We repair leaking seams, rehang sagging sections, and replace damaged segments. We'll recommend repair vs. replacement based on your gutter's age and overall condition." },
  { q: "Do you install seamless gutters?", a: "Yes — seamless aluminum is our standard. Seams are the most common failure point on older gutter runs, so we roll continuous lengths on-site to match each elevation of the home." },
  { q: "Do you repair gutters in Western North Carolina?", a: "Yes. We reseal leaking seams and corners, rehang sagging runs, replace bent sections and reroute downspouts that dump water against the foundation. If a run has failed in several places, we show you photos and tell you plainly whether repair or a new seamless run makes more sense." },
  { q: "Which towns do you install seamless gutters in?", a: "Our main gutter area is Franklin, Highlands, Cashiers and Sylva, plus nearby towns such as Otto, Scaly Mountain, Sapphire, Lake Glenville, Cullowhee, Dillsboro and Bryson City. Call the office during business hours, Monday to Friday, 8 AM to 5 PM Eastern, and we will confirm your address." },
  { q: "Are gutters necessary on a mountain home?", a: "On almost every one we see. Western NC roofs are steep and shed a lot of water fast, and without gutters it lands at the foundation, splashes the siding and trim, and freezes on steps and walkways in winter. A few homes with wide overhangs on well-drained ground can do without on some sides; we tell you where that is true." },
  { q: "Can gutters cause roof leaks?", a: "They can. Clogged gutters hold water and debris at the eave, and in winter that water freezes and backs up under the shingles as an ice dam. Gutters hung without proper drip edge or gutter apron also let water run behind them into the fascia. Keeping them clear, with guards where the trees call for them, and detailing the eave correctly prevents both." },
  { q: "Can you put gutters on a metal roof?", a: "Yes. Under a standing seam metal roof we plan the eave with the roof: hangers set closer where snow and ice load the edge, the gutter placed so a sliding load clears it, and snow guards on the roof where a slide would land on a walkway or deck." },
  { q: "Can gutters be installed in winter?", a: "Yes, on dry days without ice on the eaves. Seamless aluminum gutters are rolled on site to length, so cold weather doesn't stop the work; snow, ice or freezing rain on the roof edge moves the visit to the next safe day." },
  { q: "Can you coordinate gutters with a new roof install?", a: "Yes. When we replace a roof, we detail the eaves, drip edge, and gutter attachment as one system. Gutters installed after a fresh roof by a separate crew often leak at the transition — we plan the two together." },
];

const Gutters = () => {
  return (
    <>
      <SEOHead
        title="6-Inch Seamless Gutters in Western NC | Highlander"
        description="Seamless 6-inch K-style aluminum gutters, guards and gutter repair in Franklin, Highlands, Cashiers and Sylva, sized for Western NC mountain rainfall."
        path="/roofing/gutters"
        jsonLd={buildPageSchema({
          type: "service",
          service: {
            name: "Gutter Services",
            description: "Seamless gutter installation, gutter guards, repair, and drainage coordination across Western North Carolina.",
            url: "/roofing/gutters",
            areaServed: "Western North Carolina",
          },
          breadcrumbs: [
            { name: "Home", url: "/" },
            { name: "Roofing", url: "/roofing" },
            { name: "Gutters", url: "/roofing/gutters" },
          ],
          faqs: faqs.map((f) => ({ question: f.q, answer: f.a })),
        })}
      />
      <Header />
      <ServicePageTemplate
        subtopics={
          <ServiceSubtopics
            heading="Every gutter job we take"
            intro="Gutters, guards and drainage work as one system in the mountains. Here is what each part does and when it matters."
            items={gutterSubtopics}
          />
        }
        alternateSurfaces={false}
        beforeHero={
        <PageBreadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: "Roofing", url: "/roofing" },
            { name: "Gutters", url: "/roofing/gutters" },
          ]}
        />
        }
        hero={<>
        {/* ─── HERO ─── */}
        <section className="relative min-h-[65vh] md:min-h-[85vh] flex items-end overflow-hidden hero-clears-header pb-32 md:pb-48 hero-legible">
          <div className="absolute inset-0">
            <img width={1600} height={1067} decoding="async"
              src={guttersImg}
              srcSet={guttersImgSet}
              sizes="100vw"
              alt="Seamless K-style gutter and downspout on the eave of a shingle roof, with Western North Carolina mountains behind"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--hero-overlay)/0.75)] via-[hsl(var(--hero-overlay)/0.45)] to-[hsl(var(--hero-overlay)/0.2)]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.65)] via-transparent to-[hsl(var(--hero-overlay)/0.25)]" />
          </div>

          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[hsl(var(--heritage-green)/0)] via-[hsl(var(--heritage-green)/0.6)] to-[hsl(var(--heritage-green)/0)] z-10" />
          <motion.div className="absolute left-0 top-0 w-[2px] z-20" style={{ background: "linear-gradient(to bottom, hsl(var(--highland-gold)), hsl(var(--highland-gold) / 0))" }} initial={{ height: "0%" }} animate={{ height: "100%" }} transition={{ duration: 0.4, delay: 0.3 }} />

          <div className="relative z-10 w-full px-5 md:px-8 lg:px-16 pb-14 md:pb-20">
            <div className="max-w-3xl">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: 0.3 }} className="flex items-center gap-3 mb-6">
                <Link to="/roofing" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                  <div className="w-7 h-7 rounded-sm bg-white/10 flex items-center justify-center"><Home className="w-4 h-4 text-white" aria-hidden="true" /></div>
                  <span className="text-caption font-body font-semibold uppercase tracking-[0.2em] text-white/85">Roofing</span>
                </Link>
                <ChevronRight className="w-4 h-4 text-white/90" aria-hidden="true" />
                <span className="text-caption font-body font-semibold uppercase tracking-[0.2em] text-[hsl(var(--gold-ink))]">Gutters</span>
              </motion.div>

              <div className="overflow-hidden mb-2">
                <motion.h1 initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.05] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                  Seamless Gutters in Western NC
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-8">
                <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.05] tracking-tight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                  Built for Mountain Rain.
                </motion.div>
              </div>

              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.3 }} className="text-base md:text-lg text-white/90 max-w-xl mb-10 leading-relaxed font-body font-medium drop-shadow-sm">
                Seamless 6-inch K-style aluminum gutters, guards and downspouts sized for Western NC rain, steep terrain and heavily wooded lots.
              </motion.p>

              <HeroActions location="gutters_hero" />
              <HeroTrustLine className="mt-4 md:mt-6" />
            </div>
          </div>
        </section>
        </>}
        quickAnswer={<>
        <AnswerBlock
          question="What gutters does a Western NC mountain home need?"
          answer="We install and repair seamless 6-inch K-style aluminum gutters across Western NC, from Franklin and Highlands to Cashiers and Sylva. Mountain homes need 6-inch gutters with 3x4 downspouts, because plateau storms drop more water than standard sizing assumes. Gutter guards, downspout routing and fascia repair are scoped with the gutters, and every estimate is written after we measure the runs."
          points={["Sizing matched to roof area and local rainfall", "Downspout routing that protects foundations on sloped lots", "Coordinated with roof edge, drip edge, and fascia detail"]}
        />
        </>}
        whatWeDo={<>
        {/* ─── WHY GUTTERS MATTER IN WNC ─── */}
        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl text-center">
            <span className="eyebrow mb-3 block">Why It Matters</span>
            <h2 className="section-heading mb-6">Water Management Is a<br className="hidden md:block" /> Mountain-Home Problem.</h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed font-body max-w-2xl mx-auto">
              Western NC gets some of the highest rainfall totals east of the Cascades, on steep lots surrounded by hardwoods and pines. Undersized or clogged gutters push water back under the eaves, saturate foundations, ice over walkways in winter, and quietly rot fascia and trim. A properly sized system solves all of it.
            </p>
            <figure className="mt-10 md:mt-12 m-0">
              <img src={smallSrc(gutterGuard)} srcSet={gutterGuardSet} sizes="(max-width: 896px) 100vw, 896px" width={1600} height={900} loading="lazy" decoding="async" alt="Charcoal shingle roof edge with seamless gutters, mesh gutter guards and a dormer" className="w-full aspect-[16/9] object-cover object-bottom border border-border" />
              <figcaption className="mt-3 text-sm text-muted-foreground font-body">Seamless gutters with mesh guards along a dormered shingle roof.</figcaption>
            </figure>
          </div>
        </section>

        {/* ─── SERVICES GRID ─── */}
        <section className="section-padding bg-muted/20">
          <div className="container-tight grid md:grid-cols-3 gap-6">
            {[
              { icon: Droplets, title: "Seamless installation", body: "Continuous aluminum runs rolled on-site — no factory seams, no leaks between drops." },
              { icon: Shield, title: "Guards & protection", body: "Micro-mesh and reverse-curve guards that actually hold up under pine needle load, so gutters stay clear year-round in wooded WNC lots." },
              { icon: Wind, title: "Repair & replacement", body: "Reseal leaking seams, rehang sagging runs, replace damaged sections, or fully replace an undersized system with a properly capacitized one." },
            ].map((b) => (
              <div key={b.title} className="border border-border rounded-lg p-6">
                <b.icon className="w-8 h-8 text-[hsl(var(--gold-ink))] mb-3" />
                <div className="font-heading font-bold text-xl mb-2">{b.title}</div>
                <p className="text-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>
        </section>
        </>}
        whatsIncluded={<>
        {/* ─── WHAT'S INCLUDED ─── */}
        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl">
            <div className="text-center mb-10 md:mb-14">
              <span className="eyebrow mb-3 block">What We Install</span>
              <h2 className="section-heading mb-4">A Complete Gutter &<br className="hidden md:block" /> Drainage System.</h2>
            </div>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {[
                "Seamless 6\" K-style aluminum gutters, rolled on-site for WNC rainfall",
                "Oversized 3×4 downspouts sized to peak-storm volume",
                "Micro-mesh and reverse-curve gutter guards",
                "Custom downspout routing and splash-block or extension planning",
                "Gutter repair, resealing, and rehanging",
                "Coordination with roof replacement — eaves, drip edge, and attachment as one detail",
                "French drain and grading coordination where site drainage is the real problem",
              ].map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-[hsl(var(--gold-ink))] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-foreground/80 font-body leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        </>}
        costContext={<>
        <CostOfWaiting variant="gutters" />
        <CostContextBlock serviceLabel="gutter" variant="gutters" />
        </>}
        process={<>
        <InspectionForm />
        </>}
        proof={<>
        <NextStepLine context="gutters" />
        <div className="container-tight pt-16 md:pt-20">
          <AttributedReviews services={["gutters"]} heading="What homeowners say about our gutter work" />
        </div>
        <WhoShowsUpLine />
        </>}
        faq={<>
        {/* Site Fix Spec 17 Dec 2026 (HL-08): what we install, and where. */}
        <section className="section-padding bg-background border-t border-border" aria-labelledby="gutters-how-h">
          <div className="container-tight max-w-4xl">
            <h2 id="gutters-how-h" className="section-heading mb-4">6-inch K-style aluminum, sized and hung for the mountains</h2>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              We install one gutter: seamless 6-inch K-style aluminum, rolled on site to the length of each run, with oversized 3x4 downspouts carried away from the foundation. A 6-inch gutter holds noticeably more water than a 5-inch one, which matters on steep roofs that empty a whole slope into a few corners during a mountain downpour. Our comparison of <Link to="/blog/5-inch-vs-6-inch-gutters" className="text-primary underline underline-offset-4">5-inch vs 6-inch gutters</Link> explains the difference.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-5">
              How a gutter is hung decides whether it survives its first heavy snow. We set hidden hangers closer together where snow and ice load the eaves; our guide to <Link to="/blog/gutter-hanger-types" className="text-primary underline underline-offset-4">gutter hanger types</Link> covers the options. At the roof edge, drip edge or gutter apron carries water into the gutter instead of behind it, and we detail that edge with the roof: see <Link to="/blog/drip-edge-vs-gutter-apron" className="text-primary underline underline-offset-4">drip edge vs gutter apron</Link>.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
              Under a <Link to="/roofing/metal" className="text-primary underline underline-offset-4">standing seam metal roof</Link>, snow and ice slide off in sheets, so we plan the gutter position, hanger spacing and snow guards with the roof. Under tree cover we add micro-mesh or reverse-curve guards. If you are replacing the roof, we do the gutters in the same project so the eave is built once.
            </p>
          </div>
        </section>

        <WhereWeWork
          service="Seamless gutters"
          intro="We install and repair gutters across Western North Carolina from our Franklin and Sylva showrooms. Every job is measured on site and quoted in writing."
        />
        <ProjectProof
          heading="Recent roofing projects"
          intro="We haven't written up a gutter-only job yet. These are documented Highlander roofs by the same crews."
          slugs={["standing-seam-metal-dark-bronze-highlands", "certainteed-landmark-weathered-wood-waynesville", "brava-synthetic-shake-glenville"]}
        />

        <section className="section-padding bg-background">
          <div className="container-tight max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10 md:mb-14">
              <span className="eyebrow mb-3 block">Gutter FAQs</span>
              <h2 className="section-heading mb-4">Common Questions About<br className="hidden md:block" /> Gutters in WNC.</h2>
            </motion.div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                  <AccordionItem value={`g-${i}`} className="bg-card border border-border rounded-sm px-5 md:px-7 data-[state=open]:border-primary/15 data-[state=open]:shadow-flat transition-[color,background-color,border-color,opacity,transform] duration-300">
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
        </>}
        coverage={<>
      <TownServiceLinks
        service="gutters"
        label="gutter installation"
        heading="Gutter installation by town"
        intro="Rainfall, leaf load and snow change what a gutter system has to handle. Each page covers local conditions and the showroom that serves the town."
      />
        <ServiceInternalLinks title="Seamless Gutters" slug="gutters" />
        </>}
        cta={<>
        <CTABlock />
        <ConversionTrustBlock variant="band" category="roofing" />
        </>}
      />

      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default Gutters;