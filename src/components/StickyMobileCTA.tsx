import { PHONE_DISPLAY, PHONE_TEL } from "@/data/business";
import { Phone, ArrowRight, FileText } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
import { trackPrimaryCtaClick } from "@/lib/gtm";
import { getPagePrimaryAction } from "@/lib/page-cta-hierarchy";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const HIGHLAND_EASE = [0.22, 1, 0.36, 1] as any;

/** Dedicated multi-step funnels: the form IS the page, so the bar would just
 *  duplicate their CTAs. /contact and /request-inspection are NOT in this list
 *  — they are landing destinations, and the mobile audit (F2) measured 4.5
 *  screens on /contact with no call action on screen. */
const INTAKE_ROUTES = [
  "/request-inspection",
  "/roofing-intake",
  "/construction-intake",
  "/roofing-builder",
  "/construction-builder",
  "/design-intake",
  "/quote-flow",
];

const StickyMobileCTA = () => {
  const { pathname } = useLocation();
  const action = getPagePrimaryAction(pathname);
  const callIsPrimary = action.intent === "call";

  const firePrimary = () =>
    trackPrimaryCtaClick({
      page_key: action.pageKey,
      intent: action.intent,
      cta_text: action.primaryLabel,
      destination_url: action.primaryHref,
      click_location: "sticky_bar",
      cta_position: "sticky_bar",
    });
  const onIntakePage = INTAKE_ROUTES.some(
    (r) => pathname === r || pathname.startsWith(`${r}/`),
  );
  const [scrolled, setScrolled] = useState(false);
  const [desktopHovered, setDesktopHovered] = useState(false);
  // The floating trigger opens on click/tap/keyboard too (it used to react to
  // mouse hover only, so a click did nothing and touch screens could not use it).
  const [desktopOpen, setDesktopOpen] = useState(false);
  const desktopPanelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!desktopOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDesktopOpen(false);
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (desktopPanelRef.current && !desktopPanelRef.current.contains(e.target as Node)) setDesktopOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [desktopOpen]);
  // Close it when the visitor moves to another page.
  useEffect(() => setDesktopOpen(false), [pathname]);
  // The cookie notice takes the bottom-right corner on a first visit and used
  // to sit on top of this button, so it could not be clicked. While the notice
  // is up, the button sits just above it.
  const [consentLift, setConsentLift] = useState(0);
  useEffect(() => {
    const measure = () => {
      const strip = document.querySelector<HTMLElement>(".consent-strip");
      const lift = strip ? Math.max(0, Math.round(window.innerHeight - strip.getBoundingClientRect().top)) : 0;
      setConsentLift((current) => (current === lift ? current : lift));
    };
    measure();
    const observer = new MutationObserver(measure);
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const [suppressed, setSuppressed] = useState(false);
  /** True while the visitor is typing in any field — the bar steps aside. */
  const [fieldFocused, setFieldFocused] = useState(false);
  /** True when the footer's closing CTA is on screen — never cover it. */
  const [finalCtaInView, setFinalCtaInView] = useState(false);

  useEffect(() => {
    // Reveal only once the hero has left the viewport so the sticky bar never
    // competes with the hero CTAs. Falls back to a viewport-height threshold
    // on pages without a marked hero.
    const onScroll = () => {
      const hero = document.querySelector<HTMLElement>(
        "[data-hero], [data-hero-anchored], #hero",
      );
      if (hero) {
        const heroCall = hero.querySelector<HTMLElement>('a[href^="tel:"]');
        if (heroCall) {
          // Show the bar whenever the hero's CALL button is not on screen —
          // scrolled above the top (audit F3) OR still below the fold, as on a
          // 375x553 iPhone SE Safari viewport where 47 of 89 routes put that
          // button at y 554–667 (re-audit M-3). Either way, a call action must
          // be reachable without hunting.
          const r = heroCall.getBoundingClientRect();
          const onScreen = r.bottom > 0 && r.top < window.innerHeight;
          setScrolled(!onScreen);
          return;
        }
        // A hero with no call button (about, reviews, projects…): the header
        // phone was the only call CTA on the first screen (re-audit L-5). Show
        // the bar from load; the data-hide-sticky observer still steps it aside
        // over any form.
        setScrolled(true);
        return;
      }
      // No marked hero at all: same reasoning — show from load.
      setScrolled(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Hide while a form field has focus (mobile keyboards steal the viewport).
  useEffect(() => {
    const isField = (el: EventTarget | null) =>
      el instanceof HTMLElement && /^(input|textarea|select)$/i.test(el.tagName);
    const onFocus = (e: FocusEvent) => { if (isField(e.target)) setFieldFocused(true); };
    const onBlur = () => setFieldFocused(false);
    document.addEventListener("focusin", onFocus);
    document.addEventListener("focusout", onBlur);
    return () => {
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("focusout", onBlur);
    };
  }, []);

  // Never cover the footer's final CTA region.
  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setFinalCtaInView(visible.size > 0);
      },
      { threshold: 0.01 },
    );
    const observed = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-final-cta]").forEach((el) => {
        if (!observed.has(el)) { io.observe(el); observed.add(el); }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);

  // Reflect visibility on <body> so global CSS can add page bottom padding
  // and any other overlay can coordinate. Cleared on unmount.
  const barVisible = scrolled && !suppressed && !fieldFocused && !finalCtaInView && !onIntakePage;

  useEffect(() => {
    const visible = barVisible;
    document.body.dataset.stickyBar = visible ? "visible" : "hidden";
    return () => { delete document.body.dataset.stickyBar; };
  }, [barVisible]);

  // Hide sticky mobile bar when chatbot or mobile menu is open, so the
  // floating overlays never stack and compete for the same tap area.
  useEffect(() => {
    const sync = () => {
      const chatOpen = document.body.dataset.chatOpen === "true";
      const menuOpen = document.body.dataset.menuOpen === "true";
      setSuppressed(chatOpen || menuOpen);
    };
    sync();
    window.addEventListener("chatbot:toggle", sync);
    window.addEventListener("mobilemenu:toggle", sync);
    return () => {
      window.removeEventListener("chatbot:toggle", sync);
      window.removeEventListener("mobilemenu:toggle", sync);
    };
  }, []);

  // Also hide the sticky bar when a primary lead-capture form is in view.
  // Any element with `data-hide-sticky` counts; when ≥25% visible the bar
  // steps out of the way so the submit button and consent stay clear.
  const [formInView, setFormInView] = useState(false);
  useEffect(() => {
    const visibleEls = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && e.intersectionRatio >= 0.25) visibleEls.add(e.target);
          else visibleEls.delete(e.target);
        }
        setFormInView(visibleEls.size > 0);
      },
      { threshold: [0, 0.25, 0.5] }
    );
    const observed = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll("[data-hide-sticky]").forEach((el) => {
        if (!observed.has(el)) { io.observe(el); observed.add(el); }
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  useEffect(() => {
    if (formInView) setSuppressed(true);
    else {
      const chatOpen = document.body.dataset.chatOpen === "true";
      const menuOpen = document.body.dataset.menuOpen === "true";
      setSuppressed(chatOpen || menuOpen);
    }
  }, [formInView]);

  if (onIntakePage) return null;

  return (
    <>
      {/* ─── MOBILE: Premium bottom action bar ─── */}
      <AnimatePresence>
        {barVisible && (
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: HIGHLAND_EASE }}
            // Appears only after mount: tagged so the prerender snapshot drops it.
            // Untagged, a dead copy stayed in the page HTML next to the live bar.
            data-client-only
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          >
            {/* Gold top accent */}
            <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, hsl(var(--highland-gold) / 0), hsl(var(--highland-gold) / 0.4), hsl(var(--highland-gold) / 0))' }} />
            
            <div className="bg-card border-t border-border shadow-raised">
              {/* Two-column layout: Primary (Get My Written Estimate) + Call */}
              {/* One primary action per page — see src/lib/page-cta-hierarchy.ts */}
              <div className="flex items-stretch" data-gtm-location="sticky_bar" data-gtm-position="sticky_bar" data-sticky-cta>
                {callIsPrimary ? (
                  <>
                    <a
                      href={action.primaryHref}
                      onClick={() => {
                        firePrimary();
                        trackEvent("phone_click", { label: "Call Direct", elementId: "sticky-cta-mobile-call" });
                      }}
                      data-cta="sticky-mobile"
                      className="flex-[2.33] flex items-center justify-center gap-2 px-4 cta-gradient text-accent-foreground active:opacity-95 active:scale-[0.97] transition-[color,background-color,border-color,opacity,transform] min-h-[56px]"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span className="text-body-xs font-body font-extrabold uppercase tracking-[0.08em]">
                        {action.stickyCall ?? "Call Direct"}
                      </span>
                    </a>
                    <Link
                      to={action.secondaryHref}
                      data-gtm-cta="request_inspection"
                      onClick={() => trackEvent("cta_click", { label: action.secondaryLabel, elementId: "sticky-cta-mobile-estimate" })}
                      className="flex-1 flex items-center justify-center gap-2 px-3 border-l border-border text-primary active:bg-primary/10 active:scale-95 transition-[color,background-color,border-color,opacity,transform] min-h-[56px]"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      <span className="text-body-xs font-body font-extrabold uppercase tracking-[0.06em]">{action.stickySecondary ?? "Estimate"}</span>
                    </Link>
                  </>
                ) : (
                  <>
                    <a
                      href={action.secondaryHref}
                      onClick={() => trackEvent("phone_click", { label: "Call Direct", elementId: "sticky-cta-mobile-call" })}
                      className="flex-1 flex items-center justify-center gap-2 px-3 border-r border-border text-primary active:bg-primary/10 active:scale-95 transition-[color,background-color,border-color,opacity,transform] min-h-[56px]"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span className="text-body-xs font-body font-extrabold uppercase tracking-[0.06em]">Call</span>
                    </a>
                    <Link
                      to={action.primaryHref}
                      onClick={() => {
                        firePrimary();
                        trackEvent("cta_click", { label: action.primaryLabel, elementId: "sticky-cta-mobile-estimate" });
                      }}
                      className="flex-[1.6] flex items-center justify-center gap-2 px-4 cta-gradient text-accent-foreground active:opacity-95 active:scale-[0.97] transition-[color,background-color,border-color,opacity,transform] min-h-[56px]"
                    >
                      <FileText className="w-4 h-4" aria-hidden="true" />
                      <span className="text-body-xs font-body font-extrabold uppercase tracking-[0.08em]">Estimate</span>
                    </Link>
                  </>
                )}
              </div>

              {/* Safe area spacer for notch phones */}
              <div className="h-[env(safe-area-inset-bottom,0px)] bg-card" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── DESKTOP: Floating consultation trigger ─── */}
      <AnimatePresence>
        {pathname !== "/" && scrolled && !suppressed && !fieldFocused && !finalCtaInView && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.35, ease: HIGHLAND_EASE }}
            // Client-only for the same reason: the dead snapshot copy ignored clicks.
            data-client-only
            style={consentLift ? { bottom: consentLift + 12 } : undefined}
            className="fixed bottom-8 right-8 z-50 hidden md:block"
            onMouseEnter={() => setDesktopHovered(true)}
            onMouseLeave={() => setDesktopHovered(false)}
          >
            <div className="relative" ref={desktopPanelRef}>
              {/* Expanded panel */}
              <AnimatePresence>
                {(desktopHovered || desktopOpen) && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.95 }}
                    transition={{ duration: 0.25, ease: HIGHLAND_EASE }}
                    id="desktop-contact-panel"
                    className="absolute bottom-full right-0 w-72 pb-3"
                  >
                  <div className="bg-card border border-border rounded-none shadow-floating overflow-hidden">
                    <div className="h-px w-full bg-gradient-to-r from-transparent via-[hsl(var(--highland-gold)/0.3)] to-transparent" />
                    <div className="p-4 border-b border-border">
                      <p className="text-sm font-heading font-bold text-foreground mb-0.5">Talk to Highlander</p>
                      <p className="text-caption text-muted-foreground font-body">Call the Franklin office or send three details and we call you.</p>
                    </div>
                    <div className="p-2 space-y-0.5">
                      <Link
                        to="/request-inspection"
                        onClick={() => setDesktopOpen(false)}
                        data-gtm-cta="request_inspection"
                        data-gtm-location="floating_desktop"
                        className="btn btn-ghost btn-sm group"
                      >
                        <div className="w-9 h-9 rounded-none bg-[hsl(var(--highland-gold)/0.08)] flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(var(--highland-gold)/0.15)] transition-colors">
                          <FileText className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-heading font-semibold text-foreground">Get My Written Estimate</p>
                          <p className="text-caption text-muted-foreground font-body">Three fields, we call you back</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-muted-foreground btn-arrow-icon" aria-hidden="true" />
                      </Link>
                      <a
                        href={PHONE_TEL}
                        data-cta="floating-desktop"
                        onClick={() => setDesktopOpen(false)}
                        className="btn btn-ghost btn-sm group"
                      >
                        <div className="w-9 h-9 rounded-none bg-primary/6 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/12 transition-colors">
                          <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-heading font-semibold text-foreground">Call Direct</p>
                          <p className="text-caption text-muted-foreground font-body">{PHONE_DISPLAY}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-muted-foreground btn-arrow-icon" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Trigger button */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setDesktopOpen((open) => !open)}
                aria-expanded={desktopHovered || desktopOpen}
                aria-controls="desktop-contact-panel"
                data-gtm-cta="contact_options"
                data-gtm-location="floating_desktop"
                className="group flex min-h-12 items-center gap-2.5 bg-primary text-primary-foreground pl-4 pr-5 py-3 rounded-none shadow-raised hover:shadow-floating transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--highland-gold))]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="text-sm font-body font-semibold">Call or Get an Estimate</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StickyMobileCTA;