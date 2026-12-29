import { PHONE_DISPLAY, PHONE_PLAIN, PHONE_TEL } from "@/data/business";
import { Link } from "react-router-dom";
import { GOOGLE_REVIEW_AGGREGATE } from "@/data/reviews";
import { motion } from "framer-motion";
import { ArrowRight, HardHat, Home, Mountain, Phone } from "lucide-react";
import heroImage from "@/assets/hero-roofing.webp";
import heroLayer2 from "@/assets/gallery/metal-010.webp";
import heroLayer3 from "@/assets/gallery/asphalt-hero.webp";
import heroImageAvif from "@/assets/hero-roofing.webp?format=avif";
import heroImageAvifSet from "@/assets/hero-roofing.webp?w=640;960;1280;1600&format=avif&as=srcset";
import heroImageWebpSet from "@/assets/hero-roofing.webp?w=640;960;1280;1600&format=webp&as=srcset";
import heroLayer2Avif from "@/assets/gallery/metal-010.webp?format=avif";
import heroLayer3Avif from "@/assets/gallery/asphalt-hero.webp?format=avif";
// P5.1: the cross-fade layers were shipping the 1600px masters (260 KB+) to
// phones — responsive sets let a 412px viewport pick the 640px rendition.
import heroLayer2AvifSet from "@/assets/gallery/metal-010.webp?w=640;960;1280;1600&format=avif&as=srcset";
import heroLayer2WebpSet from "@/assets/gallery/metal-010.webp?w=640;960;1280;1600&format=webp&as=srcset";
import heroLayer3AvifSet from "@/assets/gallery/asphalt-hero.webp?w=640;960;1280;1600&format=avif&as=srcset";
import heroLayer3WebpSet from "@/assets/gallery/asphalt-hero.webp?w=640;960;1280;1600&format=webp&as=srcset";
import HeroPicture from "@/components/media/HeroPicture";
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useExperiment } from "@/hooks/use-experiment";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const HIGHLAND_EASE = [0.22, 1, 0.36, 1] as any;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DRAMATIC_EASE = [0.16, 1, 0.3, 1] as any;

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();
  // The original layout experiment was retired because the implementation
  // drifted after launch. Keep the stable control treatment until a new,
  // versioned experiment is deliberately launched.
  const textLed = false;
  // Queued CTA test — control copy until it is deliberately promoted.
  const heroCta = useExperiment("home_hero_cta");
  const [layer, setLayer] = useState(0);
  // Only the LCP image is in the DOM on first paint. The two cross-fade
  // layers mount after load so they never compete for bandwidth with the LCP.
  const [extraLayersReady, setExtraLayersReady] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  useEffect(() => {
    const mount = () => setExtraLayersReady(true);
    const id = window.setTimeout(mount, 2500);
    window.addEventListener("load", mount, { once: true });
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("load", mount);
    };
  }, []);

  // Layered still imagery — slow cinematic cross-fade across real WNC roof
  // photos. Reduced-motion visitors keep the first image unless they choose a
  // different image manually.
  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => setLayer((l) => (l + 1) % 3), 9000);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const layers = [heroImage, heroLayer2, heroLayer3];
  const layersAvif = [heroImageAvif, heroLayer2Avif, heroLayer3Avif];
  const layersAvifSet = [heroImageAvifSet, heroLayer2AvifSet, heroLayer3AvifSet];
  const layersWebpSet = [heroImageWebpSet, heroLayer2WebpSet, heroLayer3WebpSet];
  const layerAlts = [
    "Premium mountain home roof in Western North Carolina",
    "Standing seam metal roof on a WNC residence",
    "Premium dimensional asphalt roof on a Highlands-area home",
  ];

  return (
    <section
      ref={ref}
      data-hero
      data-hero-variant="stable"
      className={`dark-surface relative flex flex-col overflow-hidden min-h-[100svh] hero-clears-header pb-12 md:pb-16`}
    >
      {/* Text-led variant: solid brand panel carries the copy; photography is
          demoted to a supporting right-hand column on desktop and a short band
          on mobile, so the offer and CTA read before any image loads. */}
      {/* Text-led variant overlay logic removed to allow image to cover whole hero */}

      {/* === BACKGROUND — static, no parallax for smooth scroll === */}
      <div className="absolute inset-0">
        {/* Layered still imagery — premium cross-fade with continuous Ken-Burns drift.
            No video. All real WNC roof photography. */}
        {layers.map((src, i) => (i > 0 && !extraLayersReady ? null : (
          <HeroPicture
            key={src}
            src={src}
            avif={layersAvif[i]}
            alt={layerAlts[i]}
            width={1600}
            height={1067}
            priority={i === 0}
            avifSrcSet={layersAvifSet[i]}
            webpSrcSet={layersWebpSet[i]}
            className="absolute inset-0 w-full h-full object-cover object-[58%_18%] md:object-center"
            style={{
              opacity: layer === i ? 1 : 0,
              transition: "opacity 1800ms cubic-bezier(0.22, 1, 0.36, 1)",
              transform: "translateZ(0)",
            }}
          />
        )))}

        {/* Seam blend — feathers the photo column into the copy panel */}
        {/* Seam blend demoted as image is now full-width in all variants */}

        {/* Scrim tokens — side scrim behind left-anchored copy, hero scrim for headline legibility */}
        <div aria-hidden="true" className="absolute inset-0 bg-scrim-side opacity-50 md:opacity-35" />
        <div aria-hidden="true" className="absolute inset-0 md:hidden bg-scrim-hero" />
        <div aria-hidden="true" className="absolute inset-0 hidden md:block bg-scrim-hero opacity-40" />

        {/* Warm highlight wash — top-right, like golden hour light */}
        <div
          className="absolute inset-0 mix-blend-soft-light opacity-[0.08]"
          style={{
            background: "radial-gradient(ellipse 50% 50% at 80% 20%, hsl(var(--highland-gold)), transparent)",
          }}
        />

        {/* Grain texture */}
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")' }} />
      </div>

      {/* === LAYER INDICATOR — tiny premium ticks bottom-right of hero === */}
      <div className={`absolute z-20 hidden sm:flex items-center gap-1.5 ${
        textLed
          ? "right-6 md:right-10 top-6 md:top-auto md:bottom-10"
          : "right-6 md:right-10 lg:right-20 bottom-32 md:bottom-36"
      }`}>
        {layers.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setLayer(i)}
            aria-label={`Show hero image ${i + 1}`}
            aria-pressed={layer === i}
            className="flex min-h-11 min-w-11 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className="block h-px transition-[color,background-color,border-color,opacity,transform] duration-500"
              style={{
                width: layer === i ? 28 : 14,
                background: layer === i ? "hsl(var(--highland-gold))" : "hsl(var(--highland-gold) / 0.25)",
              }}
            />
          </button>
        ))}
      </div>

      {/* === GOLD VERTICAL ACCENT — left edge === */}
      <motion.div
        className="absolute left-0 top-0 w-[1.5px] h-[65%] z-20"
        style={{ background: 'linear-gradient(to bottom, hsl(var(--highland-gold) / 0.6), hsl(var(--highland-gold) / 0))' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}

        transition={{ duration: 0.4, delay: 0.2, ease: DRAMATIC_EASE }}
      />

      {/* === DESIGN PRECISION LINES — desktop only === */}
      <div className="absolute inset-0 hidden lg:block pointer-events-none z-[1]">
        {/* Thirds grid */}
        {[33.33, 66.66].map((pct, i) => (
          <motion.div
            key={`v-${i}`}
            className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary-foreground/[0.02] to-transparent"
            style={{ left: `${pct}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.05, duration: 0.4, ease: HIGHLAND_EASE }}
          />
        ))}

        {/* Horizontal datum at golden ratio */}
        <motion.div
          className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[hsl(var(--highland-gold)/0.04)] to-transparent"
          style={{ top: "61.8%" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.4, ease: DRAMATIC_EASE }}
        />
      </div>

      {/* === RIGHT EDGE — Elevation indicator === */}
      <div className={`absolute right-0 top-0 bottom-0 ${textLed ? "hidden" : "hidden xl:flex"} flex-col items-center justify-center z-10 pr-10`}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.4, ease: HIGHLAND_EASE }}
          className="flex flex-col items-center gap-5"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-px h-20 bg-gradient-to-b from-transparent to-primary-foreground/15" />
            <div className="w-7 h-7 rounded-none border border-dark-section-border flex items-center justify-center">
              <Home className="w-4 h-4 text-primary-foreground" aria-hidden="true" />
            </div>
            <span className="text-caption md:text-caption font-body font-bold uppercase tracking-[0.3em] text-primary-foreground [writing-mode:vertical-lr] rotate-180 bg-[hsl(var(--hero-overlay)/0.6)] px-1 py-2">
              Roofing
            </span>
          </div>
          <div className="w-5 h-px bg-[hsl(var(--highland-gold)/0.3)]" />
          <div className="flex flex-col items-center gap-2">
            <span className="text-caption md:text-caption font-body font-bold uppercase tracking-[0.3em] text-primary-foreground [writing-mode:vertical-lr] rotate-180 bg-[hsl(var(--hero-overlay)/0.6)] px-1 py-2">
              Construction
            </span>
            <div className="w-7 h-7 rounded-none border border-[hsl(var(--highland-gold)/0.12)] flex items-center justify-center">
              <HardHat className="w-4 h-4 text-[hsl(var(--highland-gold)/0.75)]" aria-hidden="true" />
            </div>
            <div className="w-px h-20 bg-gradient-to-b from-primary-foreground/15 to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* === MAIN CONTENT === */}
      <div className={`relative z-20 flex-1 flex w-full items-center md:items-end`}>
        <div className={`w-full px-5 md:px-10 lg:px-20 pb-8 md:pb-12 flex flex-col justify-end min-h-[inherit]`}>
          <div className="max-w-3xl">
            {/* Eyebrow — authority credential line */}
            <div
              className={`hidden md:flex items-center gap-2 md:gap-4 mb-3 ${textLed ? "md:mb-6" : "md:mb-10"}`}
            >
              <div className="h-px w-10" style={{ background: 'hsl(var(--highland-gold))' }} />
              <div
                className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 md:py-1.5 bg-black/50 backdrop-blur-none border border-[hsl(var(--highland-gold)/0.3)] rounded-sm"
              >
                <Mountain className="w-4 h-4 md:w-3 md:h-3 text-[hsl(var(--highland-gold)/0.85)]" aria-hidden="true" />
                <span className="text-caption md:text-body-sm font-body font-bold uppercase tracking-[0.16em] md:tracking-[0.3em] text-[hsl(var(--gold-ink))]">
                   Western North Carolina · Since 2017
                 </span>
              </div>
            </div>

            {/* Headline — one-line H1, then the two-line subhead (HL-03) */}
            <h1 className="mb-0.5 md:mb-1 2xl:mb-2">
              <span className="block">
                <span className="block overflow-hidden mb-0.5 md:mb-1 2xl:mb-2 pb-[0.2em] md:pb-[0.18em] 2xl:pb-[0.35em]">
                  <span
                    className={`block leading-[1.08] font-heading font-bold text-primary-foreground tracking-[-0.03em] ${textLed ? "text-heading-sm md:text-heading-lg" : "text-heading-sm md:text-heading-lg 2xl:text-display"}`}
                  >
                    Roofing & Construction in Franklin, NC
                  </span>
                </span>
              </span>
            </h1>
            {/* HL-03 (Site Fix Spec, 17 Dec 2026): the H1 is the 38-character local
                line; the mountain-homes promise moved into this subhead. */}
            <p
              className={`mt-2 mb-3 font-heading font-medium leading-snug text-[hsl(var(--gold-ink))] text-body-lg md:text-heading-sm ${textLed ? "md:mb-6" : "md:mb-5"}`}
              data-hero-subhead
            >
              Built for Western North Carolina mountain homes.
            </p>


            {/* Subtext — refined positioning statement */}
            <p
              className={`text-body-xs md:text-body-lg text-white/95 max-w-2xl mb-4 leading-[1.5] md:leading-[1.6] font-body font-medium md:font-bold drop-shadow-lg ${textLed ? "md:mb-8" : "md:mb-6 2xl:mb-12"}`}
            >
              <span className={textLed ? "hidden" : "md:hidden"}>Roof repair, replacement, and custom builds for mountain homes in Franklin, Highlands, Cashiers and Sylva.</span>
              {textLed && (
                <span className="block">Roof repair, replacement, and custom builds for mountain homes in Franklin, Highlands, Cashiers and Sylva — with a written scope and price before any work starts.</span>
              )}
              {/* One-sentence promise on desktop (Nov 2026 audit: the longer paragraph
                  pushed both hero buttons below a 1240 × 800 laptop's first screen). */}
              <span className={textLed ? "hidden" : "hidden md:inline"}>Roof repair, replacement, and custom builds for mountain homes in Franklin, Highlands, Cashiers, Sylva and across Western North Carolina, with a written scope and price before any work starts.</span>
            </p>


            {/* CTA Group — premium dual-action */}
            <div className={`flex flex-col gap-2.5 ${textLed ? "md:max-w-md md:gap-3" : "sm:flex-row sm:gap-6"}`}>
              {/* Call leads at every width (call plan, 28 Oct 2026); the estimate is the outline second. */}
              <a
                href={PHONE_TEL}
                data-cta="home-hero"
                aria-label={`Call Highlander Building Services at ${PHONE_PLAIN}`}
                className="hero-cta-call btn btn-primary btn-lg group relative md:text-base md:px-12 md:py-5 md:min-h-[60px] whitespace-nowrap"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Phone className="w-4 h-4 md:w-5 md:h-5 relative" aria-hidden="true" />
                <span className="relative md:hidden">Call · {PHONE_DISPLAY}</span>
                <span className="relative hidden md:inline">Call {PHONE_DISPLAY} · Free estimate</span>
              </a>
              <Link
                to="/request-inspection"
                data-gtm-experiment="home_hero_cta"
                data-gtm-variant={heroCta.variant}
                className="hero-cta-estimate btn btn-secondary btn-lg btn-on-dark group md:border-2 md:text-base md:px-14 md:py-5 md:tracking-[0.1em] md:min-h-[60px] whitespace-nowrap"
              >
                <span>{heroCta.pick("Get My Written Estimate", "See What My Roof Needs")}</span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>

            {/* One proof line; the full credentials sit below the hero. */}
            <p className="mt-6 font-body font-medium text-body-sm leading-relaxed text-primary-foreground">
              {GOOGLE_REVIEW_AGGREGATE.ratingValue}★ Google · {GOOGLE_REVIEW_AGGREGATE.reviewCount} reviews · CertainTeed ShingleMaster Premier · Licensed NC GC
            </p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;