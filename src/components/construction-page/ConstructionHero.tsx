import HeroImage from "@/components/media/HeroImage";
import { BUSINESS, LICENSE_NUMBER, REVIEW_STARS } from "@/data/business";
import type { HeroContent } from "@/content/construction/types";
import HeroActions from "@/components/hero/HeroActions";
import HeroTrustLine from "@/components/hero/HeroTrustLine";

export const FORM_ANCHOR = "written-scope-form";

/** Rating, licence and founding year, all read from business.ts. */
export const constructionTrustLine = () =>
  [`${REVIEW_STARS} Google`, LICENSE_NUMBER, `Family-owned in Franklin since ${BUSINESS.foundingYear}`];

export const CALL_MICROCOPY = "Call to ask what your project might cost. We'll tell you straight if it's a fit.";

/**
 * Template hero (plan §3.2.1): one real photo (eager, high priority), the H1,
 * a one-sentence subhead, the call button first, the written estimate
 * second (scrolls to the form at the bottom), and the shared trust bar.
 */
const ConstructionHero = ({ hero }: { hero: HeroContent }) => (
  <section className="relative isolate flex min-h-[560px] items-end overflow-hidden md:min-h-[620px]">
    <div className="absolute inset-0 -z-10">
      <HeroImage
        src={hero.image.src}
        avifSrcSet={hero.image.avifSrcSet}
        webpSrcSet={hero.image.webpSrcSet}
        width={hero.image.width}
        height={hero.image.height}
        alt={hero.image.alt}
        objectPosition={hero.image.position}
        className="h-full w-full object-cover"
      />
      {hero.image.example && (
        <span className="absolute right-3 top-3 z-10 bg-[hsl(var(--heritage-charcoal)/0.85)] px-2 py-0.5 font-body text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white">
          Design example
        </span>
      )}
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--hero-overlay)/0.92)] via-[hsl(var(--hero-overlay)/0.55)] to-[hsl(var(--hero-overlay)/0.15)]" />
    </div>
    <div className="container-tight w-full pb-10 pt-28 md:pb-16">
      <h1 className="max-w-3xl font-heading text-[2rem] font-bold leading-[1.05] tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
        {hero.h1}
      </h1>
      <p className="mt-4 max-w-2xl font-body text-body md:text-body-lg font-semibold leading-snug text-white/95 drop-shadow">
        {hero.subhead}
      </p>
      {/* HL-05 (Site Fix Spec, 17 Dec 2026): the shared hero pair. The estimate
          still scrolls to the short form at the bottom of this page. */}
      <HeroActions location="construction_hero" estimateHref={`#${FORM_ANCHOR}`} estimateIsAnchor className="mt-6" />
      <p className="mt-3 max-w-xl font-body text-body-xs text-white/85">{CALL_MICROCOPY}</p>
      <HeroTrustLine className="mt-5" />
    </div>
  </section>
);

export default ConstructionHero;
