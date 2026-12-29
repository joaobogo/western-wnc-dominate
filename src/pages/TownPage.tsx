import { HERO_SIZES, mediaSrcSet, mediaWebp } from "@/lib/media-srcset";
import { BUSINESS, FRANKLIN, formatPhoneDisplay, napLine, PHONE_PLAIN, telHref, callPhoneE164 } from "@/data/business";
import { nearestShowroom } from "@/data/showrooms";
import HeroActions from "@/components/hero/HeroActions";
import { shortLead } from "@/lib/short-lead";
import HeroTrustLine from "@/components/hero/HeroTrustLine";
import AnswerBlock from "@/components/seo/AnswerBlock";
import Section from "@/components/layout/Section";
import { useParams, Link, Navigate } from "react-router-dom";
import { AREAS_ALSO_COVERED, KEPT_PAGE_LINKS, mergedTarget, proseList } from "@/data/seo-consolidation";
import { motion } from "framer-motion";
import { 
  ArrowRight, Phone, MapPin, Mountain,
  CloudLightning, Home
} from "lucide-react";
import { ScrollReveal } from "@/components/motion";
import SEOHead, { buildPageSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageBreadcrumbs from "@/components/PageBreadcrumbs";
import PageContext from "@/components/PageContext";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import InspectionForm from "@/components/InspectionForm";
import TownLocalServiceBlocks from "@/components/TownLocalServiceBlocks";
import TartanBackground from "@/components/TartanBackground";
import TownProofBlock from "@/components/TownProofBlock";
import {
  TownEmergencyBand,
  TownServicesGrid,
  TownFAQ,
  TownEstimateCTA,
  TownCTAStrip,
} from "@/components/town/TownLandingSections";
import { getTownBySlug, getLocalRelevance, towns } from "@/data/towns";
import { getTownProofContent } from "@/data/town-proof";
import { getTownFAQs } from "@/data/town-faqs-generated";
import { getCityPageCopy } from "@/data/city-page-copy";
import { AUTHORED_TOWN_FAQS } from "@/data/town-faqs-authored";
import ServiceAreasLine from "@/components/seo/ServiceAreasLine";
import ConversionTrustBlock from "@/components/trust/ConversionTrustBlock";
import AttributedReviews from "@/components/trust/AttributedReviews";
import LocalProjectProof from "@/components/trust/LocalProjectProof";
import ShowroomCommute from "@/components/locations/ShowroomCommute";
import ShowroomVisitBlock from "@/components/locations/ShowroomVisitBlock";
import { linkableCounties } from "@/data/counties";
import CityProofList from "@/components/town/CityProofList";
import { CityNeighborhoods, CityServiceSections, CityShowroomSection } from "@/components/town/CityHubSections";
import FeaturedProjectStrip from "@/components/town/FeaturedProjectStrip";


import { NEARBY_TOWNS } from "@/data/nearby-towns";
const BRAVA_TOWNS = ["highlands-nc", "cashiers-nc", "sapphire-nc", "lake-toxaway-nc", "lake-glenville-nc"];

const TownPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const town = getTownBySlug(slug || "");
  // Merged on 30 Nov 2026: the edge 301s this URL; in-app navigation follows suit.
  const merged = mergedTarget(`/service-areas/${slug ?? ""}`);
  if (merged) return <Navigate to={merged} replace />;

  if (!town) {
    return (
      <>
        <Header />
        <main id="main-content" className="section-padding text-center pt-32 min-h-[60vh] flex flex-col items-center justify-center">
          <h1 className="text-3xl font-heading font-bold text-foreground">Service Area Not Found</h1>
          <Link to="/service-areas" className="text-primary underline mt-4 inline-block">View All Service Areas</Link>
        </main>
        <Footer />
      </>
    );
  }

  const townProof = getTownProofContent(town.slug);
  // Authored FAQs first, then generated ones — capped at six so the town page
  // stays inside its 1,500–2,200-word budget (P3.4). The FAQPage schema below
  // uses the same list, so visible questions and markup always match.
  // The four main city pages carry hand-written copy (SEO handoff, 30 Nov 2026):
  // their intro, local section, proof and FAQ replace the template's.
  const copy = getCityPageCopy(town);
  const townFaqs = copy?.faqs ?? getTownFAQs(town.slug, townProof?.faqs ?? AUTHORED_TOWN_FAQS[town.slug]).slice(0, 6);
  const costHref = town.slug === "highlands-nc" || town.slug === "cashiers-nc" ? "/roofing-cost-western-nc#highlands" : "/roofing-cost-western-nc";
  const moreLinks = [
    ...(KEPT_PAGE_LINKS[town.slug] ?? []),
    ...(copy ? [{ href: costHref, label: town.slug === "lake-toxaway-nc" ? "What a roof costs at Lake Toxaway" : `What a roof costs in ${town.name}` }] : []),
    // HL-11 (Site Fix Spec, 17 Dec 2026): the plateau and lake towns link the Brava page.
    ...(BRAVA_TOWNS.includes(town.slug) && !(KEPT_PAGE_LINKS[town.slug] ?? []).some((l) => l.href === "/roofing/brava-synthetic")
      ? [{ href: "/roofing/brava-synthetic", label: "Brava synthetic shake" }]
      : []),
  ];
  const localRelevance = getLocalRelevance(town.slug);
  // The showroom this town is actually served from — Sylva for the Jackson,
  // Swain, and Haywood County markets; Franklin for everything else.
  const showroom = nearestShowroom(town.slug);

  // Franklin is our home market and the homepage owns "roofing company franklin
  // nc" — this page covers Franklin neighborhoods and links up to the homepage.
  const isPrimaryTownPage = town.slug === "franklin-nc";
  // County hub link (Asheville / Buncombe stays out of this pass).
  const countyPage = linkableCounties.find((c) => c.towns.includes(town.name) && c.slug !== "buncombe-county");

  const leadParagraph = copy ? copy.intro : isPrimaryTownPage
    ? `Highlander Building Services is a ${town.name}, NC roofing contractor with its headquarters and showroom in town. This page covers the neighborhoods and roofing needs we serve from here, from residential to commercial roofing.`
    : town.slug === "highlands-nc"
      ? `Highlander Building Services is a roofing contractor and licensed builder serving ${town.name}, NC. If you are searching for roofers near ${town.name}, the ${showroom.location.locality} showroom is the nearest Highlander point of contact for this service area.`
      : `Highlander Building Services is a roofing company and licensed builder serving ${town.name}, NC. ${town.slug === "cashiers-nc" ? "For roofing or construction, the" : "The"} ${showroom.location.locality} showroom is the nearest Highlander point of contact for this service area.`;
  const mobileLead = shortLead(leadParagraph);
  const mobileRest = leadParagraph.startsWith(mobileLead) ? leadParagraph.slice(mobileLead.length).trim() : leadParagraph;



  return (
    <>
      <SEOHead
        title={town.metaTitle}
        description={town.metaDescription}
        path={`/service-areas/${town.slug}`}
        // Task 7: towns switched off with `indexable: false` render noindex,follow.
        noindex={town.indexable === false ? "follow" : false}
        jsonLd={buildPageSchema({
          type: "town",
          town: {
            name: town.name,
            slug: town.slug,
            county: town.county,
            state: town.state,
            description: town.description,
          },
          faqs: townFaqs,
          page: { title: town.metaTitle, description: town.metaDescription },
        })}
      />
      <Header />
      <PageBreadcrumbs
        items={[
          { name: "Home", url: "/" },
          { name: "Service Areas", url: "/service-areas" },
          { name: `${town.name}, ${town.state}`, url: `/service-areas/${town.slug}` },
        ]}
      />
      <main id="main-content">
        {/* 1. Premium Hero */}
        <section className="dark-surface relative min-h-[70svh] flex flex-col items-center justify-center overflow-hidden hero-clears-header pb-32 md:pb-48 hero-legible hero-legible-even">
          <div className="absolute inset-0">
            <img width={1600} height={1067} loading="eager" fetchPriority="high" decoding="async"
              src={mediaWebp(town.heroImage)}
              srcSet={mediaSrcSet(town.heroImage)}
              sizes={HERO_SIZES}
              alt={town.heroAlt ?? `Mountain home in Western North Carolina — Highlander Building Services service area: ${town.name}, ${town.state}`}
              className="w-full h-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-[color:var(--scrim-flat)] md:bg-none md:bg-scrim-side" />
            <div aria-hidden="true" className="absolute inset-0 bg-scrim-hero" />
            <TartanBackground opacity={0.03} />
          </div>

          <div className="container-tight relative z-10 px-6 pb-12 md:pb-24 w-full">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-4 md:mb-8 flex items-center gap-4"
            >
              <div className="h-10 md:h-12 w-1 bg-[hsl(var(--highland-gold))]" />
              <div className="flex flex-col">
                <span className="text-body-sm md:text-body font-heading font-bold text-white tracking-[0.15em] uppercase">Highlander Building Services</span>
                <span className="text-caption md:text-caption font-body font-bold text-[hsl(var(--gold-ink))] uppercase tracking-[0.3em]">{town.name} · {town.county}, {town.state}</span>
              </div>
            </motion.div>

            <div className="max-w-4xl">
              <motion.h1 
                initial={{ opacity: 0, y: 16 }} 
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="text-display-lg md:text-display-xl font-heading font-bold mb-6 text-white tracking-tightest leading-[0.9] drop-shadow-lg"
              >
                {town.h1 ? (
                  // Hand-written heading (core towns, P3.6): "Roofers in <Town>, NC — <hook>".
                  // The town name stays gold; the hook after the dash reads as the subline.
                  (() => {
                    const [lead, ...rest] = town.h1.split(" — ");
                    return (
                      <>
                        <span className="text-[hsl(var(--gold-ink))]">{lead}</span>
                        {rest.length > 0 && <> — {rest.join(" — ")}</>}
                      </>
                    );
                  })()
                ) : isPrimaryTownPage ? (
                  <>
                    Roofing in{" "}
                    <span className="text-[hsl(var(--gold-ink))]">{town.name}, NC</span> Neighborhoods
                    &amp; Nearby Communities
                  </>
                ) : (
                  <>
                    <span className="text-[hsl(var(--gold-ink))]">{town.name}, NC</span> Roofing
                    Contractor &amp; Builder
                  </>
                )}
              </motion.h1>

              {town.heroSubhead && (
                <p className="-mt-2 mb-5 max-w-2xl text-body-lg md:text-2xl font-heading font-semibold text-white/95 leading-snug drop-shadow-md" data-hero-subhead>
                  {town.heroSubhead}
                </p>
              )}

              <PageContext
                division="Roofing & Construction"
                area={town.county}
                tone="dark"
              />

              {/* Site Fix Spec 17 Dec 2026 (HL-04/HL-05): the call and estimate
                  buttons come straight after the heading, before the intro, so
                  a 375x667 phone shows them without scrolling. Call uses the
                  showroom's number (Sylva towns call Sylva). */}
              <HeroActions
                location="town_hero"
                phoneTel={telHref(callPhoneE164(showroom.location))}
                phoneLabel={`Call ${formatPhoneDisplay(callPhoneE164(showroom.location))}`}
                className="mb-4"
              />
              <HeroTrustLine className="mb-6" />

              <motion.p 
                initial={{ opacity: 0, y: 16 }} 
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-body md:text-2xl text-white/95 mb-6 max-w-2xl leading-relaxed font-body font-bold drop-shadow-md"
              >
                {/* HL-05: at most 45 words on phones; the full intro follows the hero there. */}
                <span className="md:hidden">{mobileLead}</span>
                <span className="hidden md:inline">{leadParagraph}</span>
              </motion.p>

              {/* One genuinely local roofing reality, below the CTAs on phones */}
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mb-6 md:mb-10 max-w-2xl line-clamp-3 md:line-clamp-none border-l-2 border-[hsl(var(--highland-gold))] pl-4 text-body-sm md:text-base text-white/90 font-body leading-relaxed drop-shadow-md"
              >
                <span className="font-bold text-[hsl(var(--highland-gold-light))]">Local reality: </span>
                {town.climateExposure}
              </motion.p>
              


              {/* T12: the price question is the one every town page gets asked. */}
              <p className="mt-4 text-body-sm font-body text-white/85">
                Wondering what a roof costs here?{" "}
                <Link to="/roofing-cost-western-nc" className="font-semibold text-[hsl(var(--gold-ink))] underline underline-offset-4">
                  See 2026 Western NC price ranges
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="relative md:absolute md:bottom-0 md:left-0 md:right-0 z-20 border-t border-white/10 bg-black/60 backdrop-blur-none">
            <div className="container-tight px-4 sm:px-6 py-4 md:py-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                {[
                  { icon: MapPin, label: "Town", value: `${town.name}, ${town.state}` },
                  { icon: Home, label: "County", value: town.county },
                  { icon: Mountain, label: "Elevation", value: town.elevation },
                  { icon: CloudLightning, label: "Local Exposure", value: town.styleTendency, hideOnMobile: true }
                ].map((stat, i) => (
                  <div key={i} className={`flex-col ${(stat as { hideOnMobile?: boolean }).hideOnMobile ? "hidden lg:flex" : "flex"}`}>
                    <span className="text-caption md:text-body-xs uppercase tracking-widest text-white/85 font-bold mb-1">{stat.label}</span>
                    <span className="text-base md:text-lg font-heading font-bold text-white flex items-center gap-2">
                      <stat.icon className="w-3.5 h-3.5 text-[hsl(var(--gold-ink))]" />
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* HL-05: phones saw only the first 45 words of the intro in the hero; the rest reads here. */}
        {mobileRest && (
          <div className="container-rhythm max-w-7xl pt-8 md:hidden" data-mobile-full-intro>
            <p className="font-body text-body text-foreground leading-relaxed">{mobileRest}</p>
          </div>
        )}

        {copy?.featuredProject && <FeaturedProjectStrip slug={copy.featuredProject.slug} line={copy.featuredProject.line} />}

        {isPrimaryTownPage && (
          <Section density="compact" width="wide">
            <p className="font-body text-body text-muted-foreground">
              Looking for the main overview of our{" "}
              <Link to="/" className="text-primary underline underline-offset-4">
                roofing company in Franklin, NC
              </Link>
              ? Start on the homepage — this page goes neighborhood by neighborhood.
            </p>
          </Section>
        )}

        {isPrimaryTownPage ? (
          <AnswerBlock
            question="Who are the local roofers in Franklin, NC?"
            answer={`Highlander Building Services, Inc. has been roofing from ${napLine(showroom.location)} since ${BUSINESS.foundingYear}. We handle roof repair, roof replacement, metal roofing and gutters in town and across ${town.county}, and you get a free written estimate before any work starts.`}
            points={[
              `Crews and showroom at ${FRANKLIN.streetAddress}`,
              `Call ${PHONE_PLAIN} to reach the team directly`,
              `${town.county} permitting handled for you`,
              "Free written estimates after an on-site look",
            ]}
          />
        ) : (
        <AnswerBlock
          question={`Does Highlander do roofing and construction in ${town.name}, ${town.state}?`}
          answer={`Yes. Highlander Building Services, Inc. serves ${town.name} and the rest of ${town.county} from our ${isPrimaryTownPage ? "" : `${showroom.location.locality} `}showroom at ${napLine(showroom.location)}. We handle ${isPrimaryTownPage ? "roof inspections, roof leaks and repairs, roof replacement, new metal roofs, gutters, and general contracting services" : "roof repair, roof replacement, metal roofing, gutters, and construction work"} built for mountain conditions.`}
          points={[
            `Local crews based in ${showroom.location.locality}`,
            `Call ${PHONE_PLAIN} to reach the team directly`,
            `${town.county} permitting and inspection experience`,
            `${isPrimaryTownPage ? "Free estimates" : "Estimates"} scoped in person, not over guesswork`,
          ]}
        />
        )}

        {/* Nearest physical showroom — service-area pages point at a real building.
            HL-03: a hub page with its own showroom section shows that instead. */}
        {!copy?.showroomSection && (
        <Section density="compact" width="wide">
          <div className="flex flex-col gap-4 border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow mb-1 text-muted-foreground">Nearest showroom</p>
              <p className="font-body text-body font-semibold text-foreground">
                {showroom.cardLabel} — {napLine(showroom.location)}
              </p>
              <p className="font-body text-body-sm text-muted-foreground">
                Open {showroom.location.hours[0].label}. Walk in and see {isPrimaryTownPage ? "roofing " : ""}materials in person.
              </p>
            </div>
            <Link to={showroom.path} className="btn btn-secondary shrink-0">
              <span>Visit the {showroom.location.locality} showroom</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </Section>
        )}

        {/* Round 5: on the Franklin service page the drive-time tool and visit block
            belong to the showroom page (/locations/franklin-nc), not here. */}
        {/* 9 Dec 2026: a town with its own showroom (Sylva) doesn't need a drive-time tool to itself. */}
        {!isPrimaryTownPage && showroom.location.locality.toLowerCase() !== town.name.toLowerCase() && (
          <Section density="compact" width="wide">
            <ShowroomCommute location={showroom.location} showroomSlug={showroom.slug} originHint={town.name} />
          </Section>
        )}




        {/* 2. LOCAL CONDITIONS — what is specific to this town */}
        {copy ? (
          <Section density="default" className="bg-secondary/40 border-y border-border/60" width="wide">
            <span className="eyebrow mb-4 block">Local conditions</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6 leading-tight">{copy.sectionHeading}</h2>
            {copy.sectionParagraphs.map((para) => (
              <p key={para.slice(0, 32)} className="max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed font-body mb-5 last:mb-0">
                {para}
              </p>
            ))}
          </Section>
        ) : (
        <Section density="default" className="bg-secondary/40 border-y border-border/60" containerClassName="grid lg:grid-cols-2 gap-12 items-start">
          <ScrollReveal variant="fade">
            <span className="eyebrow mb-4 block">Local conditions</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6 leading-tight">
              What roofs face in <span className="text-primary italic">{town.name}</span>
            </h2>
            {/* 15 Sep 2026 SEO audit: the hero already quotes town.climateExposure
                verbatim, so this section leads with the town description and
                housing profile instead of repeating the same sentence. */}
            <p className="text-lg text-muted-foreground leading-relaxed font-body mb-6">
              {town.description}
            </p>
            <p className="text-base text-muted-foreground leading-relaxed font-body mb-6">
              {town.housingProfile}
            </p>
            {localRelevance && (
              <p className="text-base text-muted-foreground leading-relaxed font-body">
                {localRelevance}
              </p>
            )}
          </ScrollReveal>
          <div className="bg-background p-8 border relative z-10 shadow-flat">
            <h3 className="text-sm font-heading font-bold text-foreground mb-8 uppercase tracking-[0.3em] border-b border-border pb-6 flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
              {town.name} Site Realities
            </h3>
            <ul className="space-y-8">
              {[
                { label: "Construction Context", value: town.constructionContext },
                { label: "Style Tendency", value: town.styleTendency },
                { label: "Local Insight", value: town.localVibe },
                { label: "Notable Areas", value: town.notableNeighborhoods.join(", ") },
              ].map((item, i) => (
                <li key={i}>
                  <p className="text-caption font-bold text-[hsl(var(--gold-ink))] uppercase tracking-widest mb-1.5">{item.label}</p>
                  <p className="text-base text-foreground font-body leading-snug">{item.value}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
        )}

        {/* HL-03: one section per money service on a hub city page. */}
        {copy?.hubSections && <CityServiceSections sections={copy.hubSections} />}

        {/* 3. Storm / emergency band */}
        <TownEmergencyBand town={town} />

        {/* 4. SERVICES FOR THIS TOWN */}
        <TownServicesGrid town={town} lines={copy?.serviceLines} />

        {/* Round 2 (30 Nov 2026): every kept city x service page is linked from its city page. */}
        {/* Round 3 (30 Nov 2026): every city page with hand-written copy also links the cost hub. */}
        {moreLinks.length > 0 && (
          <Section density="compact" width="wide">
            <p className="font-body text-body text-foreground" data-kept-page-links>
              <span className="font-semibold">More on {town.name}:</span>{" "}
              {moreLinks.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && " · "}
                  <Link to={l.href} className="text-primary underline underline-offset-4 hover:no-underline">{l.label}</Link>
                </span>
              ))}
            </p>
          </Section>
        )}

        {/* Round 5: the Franklin page drops the template blocks that repeated the town name card by card. */}
        {!isPrimaryTownPage && <TownLocalServiceBlocks town={town} />}

        {!isPrimaryTownPage && <TownCTAStrip town={town} />}

        {/* Mobile audit F6: the intake sat ~16,000px (24 screens) down on a
            375px screen. It now follows the first CTA strip; TownEstimateCTA
            still closes the page as the second chance. */}
        <InspectionForm townName={town.name} county={town.county} />

        {/* 5. TWO LOCAL PROOF POINTS — local work, then local voices */}
        {copy ? (
          <>
            <CityProofList heading={copy.proofHeading} items={copy.proof} review={copy.review} moreReviews={copy.moreReviews} />
            {copy.showroomSection && <CityShowroomSection section={copy.showroomSection} location={showroom.location} />}
            {copy.neighborhoods && <CityNeighborhoods block={copy.neighborhoods} />}
          </>
        ) : townProof ? (
          <>
            <TownProofBlock town={town} content={townProof} />
            {/* Nov 2026 local SEO plan: the Franklin page (strongest town page)
                now also shows documented jobs in and near Franklin. */}
            {isPrimaryTownPage && (
              <div className="container-rhythm max-w-7xl pt-8 md:pt-12">
                <LocalProjectProof
                  town={{ name: town.name, slug: town.slug, county: town.county }}
                  limit={3}
                  heading={`Recent work in and near ${town.name}`}
                />
              </div>
            )}
          </>
        ) : (
          <div className="container-rhythm max-w-7xl pt-8 md:pt-12">
            {AUTHORED_TOWN_FAQS[town.slug] ? (
              // Towns added Nov 19 2026 have no Highlander job yet: show the
              // nearest real jobs, each labelled with the town it was done in.
              <LocalProjectProof town={{ name: town.name, slug: town.slug, county: town.county }} limit={3} heading={`Recent work near ${town.name}`} />
            ) : (
              <LocalProjectProof town={{ name: town.name, slug: town.slug, county: town.county }} category="roofing" strictTown limit={3} />
            )}
          </div>
        )}

        {/* A hand-written page already quotes its review in the proof block; don't show it twice. */}
        {!copy?.review && (
          <div className="container-rhythm max-w-7xl pt-8 md:pt-12">
            <AttributedReviews town={town.name} />
          </div>
        )}

        {AREAS_ALSO_COVERED[`/service-areas/${town.slug}`] && (
          <p className="container-rhythm max-w-7xl pt-6 font-body text-body text-foreground" data-areas-we-cover>
            <span className="font-semibold">Areas we cover around {town.name}:</span>{" "}
            {proseList([town.name, ...AREAS_ALSO_COVERED[`/service-areas/${town.slug}`]])}.
          </p>
        )}

        {countyPage && (
          <p className="container-rhythm max-w-7xl pt-6 font-body text-body text-foreground">
            {isPrimaryTownPage ? "Outside town?" : `${town.name} is one of the ${countyPage.name} towns we serve.`}{" "}
            <Link to={`/service-areas/county/${countyPage.slug}`} className="text-primary font-semibold underline underline-offset-4 hover:no-underline">
              See roofing and construction across {countyPage.name}
            </Link>
            .
          </p>
        )}

        {/* 6. TOWN-SPECIFIC FAQ */}
        <TownFAQ town={town} faqs={townFaqs} />

        {/* 7. SEO fix list, 14 Dec 2026: one line to the hub replaces the nearby-town and local link blocks. */}
        <ServiceAreasLine />

        {/* HL-11 (Site Fix Spec, 17 Dec 2026): the nearest live town pages. */}
        {(NEARBY_TOWNS[town.slug] ?? []).length > 0 && (
          <p className="container-rhythm max-w-7xl pb-8 font-body text-body text-foreground" data-also-near>
            <span className="font-semibold">Also near you:</span>{" "}
            {(NEARBY_TOWNS[town.slug] ?? []).map((slug, i, all) => {
              const t = towns.find((x) => x.slug === slug);
              if (!t) return null;
              return (
                <span key={slug}>
                  {i > 0 && (i === all.length - 1 ? " and " : ", ")}
                  <Link to={`/service-areas/${slug}`} className="text-primary underline underline-offset-4 hover:no-underline">
                    roofing in {t.name}, NC
                  </Link>
                </span>
              );
            })}
            .
          </p>
        )}

        {/* 8. PHYSICAL SHOWROOM IN THIS TOWN */}
        {!isPrimaryTownPage && showroom.location.locality.toLowerCase() === town.name.toLowerCase() && (
          <ShowroomVisitBlock location={showroom.location} />
        )}

        {/* 9. CLOSING CTA */}
        <TownEstimateCTA town={town} />
      </main>

      <ConversionTrustBlock variant="band" town={town.name} />
      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default TownPage;