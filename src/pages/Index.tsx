import { FRANKLIN_NAP, PHONE_DISPLAY, PHONE_PLAIN, PHONE_TEL, REVIEW_LINE, FRANKLIN, SYLVA, napLine } from "@/data/business";
import { Link } from "react-router-dom";
import { homeFaqs } from "@/data/home-faqs";
import AnswerBlock from "@/components/seo/AnswerBlock";
import { lazyPreload, LazyFallback } from "@/lib/lazy-preload";
import SEOHead, { buildPageSchema, faqSchema } from "@/components/SEOHead";
import Section from "@/components/layout/Section";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CredibilityStrip from "@/components/home/CredibilityStrip";
import PriorityLocalLinks from "@/components/home/PriorityLocalLinks";
import MostRequestedLinks from "@/components/home/MostRequestedLinks";
import TartanBackground from "@/components/TartanBackground";

import ThreeDivisionPathway from "@/components/DualPathway";

import StickyMobileCTA from "@/components/StickyMobileCTA";
import HomepageStickyLeadBar from "@/components/HomepageStickyLeadBar";
import InspectionForm from "@/components/InspectionForm";
import SectionDivider from "@/components/SectionDivider";
// The homepage hero photo; the project carousel skips any card that would repeat it.
import homeHeroPhoto from "@/assets/gallery/asphalt-hero.webp";
// Shown elsewhere on the homepage (division card, Franklin project card), so the gallery skips them.
import additionRoomPhoto from "@/assets/gallery/addition-franklin-vaulted-room.webp";
import additionExteriorPhoto from "@/assets/work/addition-franklin-exterior-windows.webp";

/* Below-the-fold homepage sections — code-split so the first load only ships
   the hero, trust strip and shell. Each fallback reserves height to keep CLS at 0. */
const FeaturedProjects = lazyPreload("FeaturedProjects", () => import("@/components/FeaturedProjects"));
const WorkGallerySection = lazyPreload("WorkGallerySection", () => import("@/components/gallery/WorkGallerySection"));
const ReviewsCarousel = lazyPreload("ReviewsCarousel", () => import("@/components/reviews/ReviewsCarousel"));
const ServiceAreaMap = lazyPreload("ServiceAreaMap", () => import("@/components/ServiceAreaMap"));
const HomeFAQ = lazyPreload("HomeFAQ", () => import("@/components/HomeFAQ"));
const PageCloseCTA = lazyPreload("PageCloseCTA", () => import("@/components/PageCloseCTA"));
const Footer = lazyPreload("Footer", () => import("@/components/Footer"));

// data-prerender-pending: scripts/prerender.mjs waits until every placeholder
// has been replaced, so the snapshot always carries the lazy sections' SEO
// content (FAQ questions, town + footer links) — see P3.7.
const SectionFallback = ({ h = 480 }: { h?: number }) => (
  <div style={{ minHeight: h }} aria-hidden="true" data-prerender-pending="" />
);

const Index = () => {
  return (
    <>
      <SEOHead
        title="Roofing & Construction Company in Franklin, NC | Highlander"
        // P3.6 — the rating comes from REVIEW_LINE (single source), never typed.
        // "Western NC" and "&" keep the whole line under the 160-char guard so
        // normalizeDescription never trims the review sentence off the end.
        description={`Roofing in Franklin, Highlands, Cashiers, Sylva and Western NC, with construction for additions, renovations and outdoor living. ${REVIEW_LINE}.`}
        path="/"
        geo={{ lat: FRANKLIN.geo.lat, lng: FRANKLIN.geo.lng, region: FRANKLIN.region, placename: `${FRANKLIN.locality}, North Carolina` }}
        // No aggregateRating here — rating markup is only emitted on /reviews,
        // where the same live Google figure is visible on the page.
        // The homepage FAQPage rides in the same SEOHead graph (not a second
        // <script> inside HomeFAQ) so prerender's single data-seo-ld node
        // carries every schema for the page; the questions are visible below.
        jsonLd={[
          ...buildPageSchema({ type: "home" }),
          faqSchema(homeFaqs.map((f) => ({ question: f.q, answer: f.a }))),
        ]}
      />
      <Header />
      <main id="main-content">
        {/* 1. Hero — The Highland standard */}
        <section id="hero" className="min-h-[100svh] no-header-pad">
          <Hero />
        </section>

        {/* 2. Tight three-item proof band */}
        <CredibilityStrip />
        <MostRequestedLinks />

        {/* 2b. Real work first: photo gallery, then project stories */}
        <LazyFallback fallback={<SectionFallback h={2400} />}>
          <WorkGallerySection
            heading="Roofs and builds across the mountains."
            body="Recent Highlander roofing and construction work. Switch between divisions or tap any photo to see it full size."
            excludeImages={[homeHeroPhoto, additionRoomPhoto, additionExteriorPhoto]}
          />
          <FeaturedProjects excludeImages={[homeHeroPhoto]} />
        </LazyFallback>

        <AnswerBlock
          question="Who is Highlander, the roofing contractor in Franklin, NC?"
          answer={`Highlander Building Services, Inc. is a roofing and construction company based at ${FRANKLIN_NAP}. Our roofers in Franklin, NC handle roof repair and replacement, metal roofing, gutters, and custom construction, and we are the roofing company serving Highlands, Cashiers and Sylva from two walk-in showrooms.`}
          points={[
            "Roofing, exteriors, and construction under one contractor",
            "Serving mountain towns across the region",
            `Call ${PHONE_PLAIN} for a direct answer`,
            "Clear written estimates, scoped on site",
          ]}
        />

        {/* High-intent in-flow estimate form — complements, not duplicates, the sticky bar. */}
        <InspectionForm />

        {/* Two showrooms — NAP lines from business.ts, each linking to its location page (P3.6) */}
        <section aria-labelledby="two-showrooms" className="bg-background border-y border-border/40">
          <div className="container-tight px-6 py-8 md:py-10 grid gap-4 md:grid-cols-[auto_1fr] md:items-center">
            <h2 id="two-showrooms" className="eyebrow text-primary">Two showrooms</h2>
            <ul className="flex flex-col md:flex-row md:flex-wrap gap-2 md:gap-8 font-body text-body-sm text-foreground/90">
              {[FRANKLIN, SYLVA].map((loc) => (
                <li key={loc.id}>
                  <Link to={`/locations/${loc.id}-nc`} className="hover:text-primary underline-offset-4 hover:underline">
                    {napLine(loc)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="relative overflow-hidden bg-background">
          <TartanBackground opacity={0.02} />
          <SectionDivider variant="diamond" />
        </div>

        {/* 3. Two-division split (surface-raised) */}
        <ThreeDivisionPathway paths="two" />

        <LazyFallback fallback={<SectionFallback h={1800} />}>
          {/* 5. Local proof band — dark tone, two attributable quotes */}
          <Section
            density="compact"
            width="tight"
            className="bg-[hsl(var(--dark-section))] text-dark-section-foreground"
          >
            <ReviewsCarousel
              heading="What homeowners near Franklin say"
              subheading="Read real reviews below: published customer reviews, quoted word for word. Every one links to its source."
              tone="dark"
            />
          </Section>

          {/* 6. Local coverage (surface-raised) */}
          <ServiceAreaMap id="service-area" />

          {/* 6b. Descriptive internal links into priority towns + showrooms */}
          <PriorityLocalLinks />

          {/* 7. FAQ (light) */}
          <HomeFAQ />

          {/* 8. One closing CTA */}
          <PageCloseCTA
            context="homepage"
            eyebrow="Ready for a Clear Next Step?"
            heading="Talk with Highlander about your roof or home project."
            body="Call the team or send the same short estimate request. We will discuss the property and put the proposed next step in writing before you authorize work."
            primaryLabel="Request a Free Estimate"
            primaryTo="/request-inspection"
            secondaryLabel="See recent Highlander projects"
            secondaryTo="/recent-projects"
          />
        </LazyFallback>

        {/* Round 5 (2 Dec 2026): the homepage is the Franklin headquarters page, so the
            address, hours and phone sit in plain view above the footer. */}
        <section aria-labelledby="franklin-hq" className="bg-secondary/40 border-t border-border">
          <div className="container-tight px-6 py-10 md:py-12 grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
            <div className="font-body text-body text-foreground">
              <h2 id="franklin-hq" className="font-heading font-bold text-xl md:text-2xl text-foreground mb-2">Franklin headquarters and showroom</h2>
              <p>{napLine(FRANKLIN)}</p>
              <p className="text-muted-foreground">Open {FRANKLIN.hours[0].label} · <a href={PHONE_TEL} className="font-semibold text-primary underline underline-offset-4">{PHONE_DISPLAY}</a></p>
              {/* HL-11 (Site Fix Spec, 17 Dec 2026) */}
              <p className="mt-2 text-muted-foreground">
                Learn <Link to="/about" className="font-semibold text-primary underline underline-offset-4">about the team</Link>, see{" "}
                <Link to="/certifications" className="font-semibold text-primary underline underline-offset-4">our certifications</Link>, or{" "}
                <Link to="/careers" className="font-semibold text-primary underline underline-offset-4">join the crew</Link>.
              </p>
            </div>
            <Link to="/service-areas/franklin-nc" className="btn btn-secondary">
              <span>Roofing services in Franklin</span>
            </Link>
          </div>
        </section>

        <SectionDivider variant="gold-fade" />
      </main>
      <LazyFallback fallback={<SectionFallback h={600} />}>
        <Footer />
      </LazyFallback>
      <HomepageStickyLeadBar />
      <StickyMobileCTA />
    </>
  );
};

export default Index;
