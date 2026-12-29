import { PHONE_DISPLAY, PHONE_TEL, FRANKLIN, SYLVA } from "@/data/business";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Phone, Mail, Handshake, ArrowRight, Clock, Shield, Award, MapPin,
  CalendarCheck, MessageSquare,
} from "lucide-react";
import SEOHead, { buildPageSchema } from "@/components/SEOHead";
import Section from "@/components/layout/Section";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialLinks from "@/components/SocialLinks";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactMinimalForm from "@/components/contact/ContactMinimalForm";
import ContactIdentity from "@/components/contact/ContactIdentity";
import ServiceAreaMap from "@/components/ServiceAreaMap";
import PageCloseCTA from "@/components/PageCloseCTA";
import ShowroomVisitBlock from "@/components/locations/ShowroomVisitBlock";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const HIGHLAND_EASE = [0.22, 1, 0.36, 1] as any;

const TRUST_POINTS = [
  { icon: Clock, text: "Requests reviewed during staffed business hours" },
  { icon: Shield, text: "Licensed NC General Contractor · Written project scope" },
  { icon: Award, text: "CertainTeed ShingleMaster PREMIER Credentialed Contractor" },
  { icon: MapPin, text: "Locally owned — Franklin, NC" },
];

export default function Contact() {
  return (
    <>
      <SEOHead
        title="Roofing & Construction Estimates in Western NC | Highlander"
        description="Contact Highlander Building Services for roofing or construction questions and written estimates in Western NC. Call, email, or request an estimate."
        path="/contact"
        jsonLd={buildPageSchema({
          type: "contact",
          path: "/contact",
          breadcrumbs: [
            { name: "Home", url: "/" },
            { name: "Contact", url: "/contact" },
          ],
        })}
      />
      <Header />
      <main id="main-content">
        {/* ── HERO — clear decision header ── */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[hsl(var(--heritage-green))] via-[hsl(var(--heritage-green)/0.88)] to-[hsl(var(--heritage-charcoal)/0.92)] pt-20 md:pt-40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(var(--highland-gold)/0.18),transparent_60%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(var(--highland-gold)/0.08),transparent_55%)] pointer-events-none" />

          <div className="relative z-10 pt-6 md:pt-36 pb-10 md:pb-16 px-5 md:px-8 lg:px-16">
            <div className="container-tight">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: HIGHLAND_EASE }}
                  className="max-w-2xl"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Handshake className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                    <span className="text-caption font-body font-bold uppercase tracking-[0.25em] text-[hsl(var(--gold-ink))]">
                      Get My Questions Answered
                    </span>
                  </div>
                  <h1 className="text-display-lg md:text-display-xl font-heading font-bold text-[hsl(var(--dark-section-foreground))] mb-5 leading-[0.95] tracking-tightest">
                    Contact Highlander Building Services
                  </h1>
                  <p className="text-body-lg md:text-body-xl text-white/95 leading-relaxed max-w-xl font-medium drop-shadow-sm">
                    Call us, send a message, or request an estimate. A Highlander advisor reviews your inquiry and follows up with the appropriate next step.
                  </p>
                </motion.div>

                {/* Right: direct contact cluster */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1, ease: HIGHLAND_EASE }}
                  className="flex w-full max-w-full flex-col gap-3 lg:w-auto lg:items-end lg:flex-shrink-0"
                >
                  <a
                    href={PHONE_TEL}
                    className="btn btn-secondary btn-md group"
                  >
                    <Phone className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                    <div>
                      <span className="text-base font-heading font-bold text-[hsl(var(--dark-section-foreground))] block">{PHONE_DISPLAY}</span>
                      <span className="text-caption text-dark-section-muted font-body uppercase tracking-wider">Call Direct</span>
                    </div>
                  </a>
                  <a
                    href="mailto:info@highlandernc.com"
                    className="btn btn-secondary btn-md"
                  >
                    <Mail className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                    <span className="text-sm font-body text-dark-section-muted">info@highlandernc.com</span>
                  </a>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── THREE CHANNELS — equal decision cards ── */}
        <ContactChannels />

        {/* ── MINIMUM VIABLE FORM ── */}
        <Section id="contact-form" density="default" width="wide" className="bg-surface scroll-mt-24">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-14">
            {/* Left: form */}
            <div className="lg:col-span-7">
              <span className="text-caption font-body font-bold uppercase tracking-[0.25em] text-[hsl(var(--gold-ink))] block mb-3">
                Request a Free Estimate
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground mb-3 leading-tight">
                Tell us the basics. We&apos;ll handle the rest on the call.
              </h2>
              <p className="text-muted-foreground font-body text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
                Keep it short: first name, email, and phone. A Highlander team member will discuss the property, service, and appropriate next step with you after the request is stored.
              </p>
              {/* Call escape hatch — most conversions here are calls, so the
                  phone is offered before the form, not only after it. */}
              <p className="text-sm font-body text-muted-foreground mb-5">
                Prefer to talk?{" "}
                <a
                  href={PHONE_TEL}
                  className="font-semibold text-foreground underline underline-offset-2 hover:text-[hsl(var(--gold-ink))] transition-colors"
                >
                  Call {PHONE_DISPLAY}
                </a>{" "}
                — {FRANKLIN.hours[0].label}.
              </p>
              <ContactMinimalForm />
            </div>

            {/* Right: trust sidebar */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.4, ease: HIGHLAND_EASE }}
                className="lg:sticky lg:top-28 space-y-6"
              >
                <div className="border border-border bg-card p-6 md:p-7">
                  <h3 className="text-xs font-body font-bold uppercase tracking-[0.2em] text-muted-foreground mb-5">
                    Why Homeowners Trust Highlander
                  </h3>
                  <div className="space-y-4">
                    {TRUST_POINTS.map((t, i) => (
                      <motion.div
                        key={t.text}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 + i * 0.06, duration: 0.4 }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-8 h-8 bg-accent/8 flex items-center justify-center flex-shrink-0">
                          <t.icon className="w-3.5 h-3.5 text-[hsl(var(--gold-ink))]/60" />
                        </div>
                        <span className="text-sm text-muted-foreground font-body">{t.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="border border-border bg-secondary/30 p-6 md:p-7">
                  <h3 className="text-xs font-body font-bold uppercase tracking-[0.2em] text-muted-foreground mb-4">
                    Prefer to Connect Directly?
                  </h3>
                  <div className="space-y-3">
                    <a
                      href={PHONE_TEL}
                      className="group flex items-center gap-3 p-3 bg-card border border-border rounded-sm hover:border-primary/20 transition-[color,background-color,border-color,opacity,transform]"
                    >
                      <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-heading font-semibold text-foreground">{PHONE_DISPLAY}</p>
                        <p className="text-caption text-muted-foreground font-body">Call during office hours</p>
                      </div>
                    </a>
                    <a
                      href="mailto:info@highlandernc.com"
                      className="group flex items-center gap-3 p-3 bg-card border border-border rounded-sm hover:border-primary/20 transition-[color,background-color,border-color,opacity,transform]"
                    >
                      <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-heading font-semibold text-foreground">info@highlandernc.com</p>
                        <p className="text-caption text-muted-foreground font-body">Email the Highlander team</p>
                      </div>
                    </a>
                    <Link
                      to="/request-inspection"
                      className="group flex items-center gap-3 p-3 bg-card border border-border rounded-sm hover:border-primary/20 transition-[color,background-color,border-color,opacity,transform]"
                    >
                      <CalendarCheck className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-heading font-semibold text-foreground">Estimate Request</p>
                        <p className="text-caption text-muted-foreground font-body">Three-field first step</p>
                      </div>
                    </Link>
                    <Link
                      to="/faq"
                      className="group flex items-center gap-3 p-3 bg-card border border-border rounded-sm hover:border-primary/20 transition-[color,background-color,border-color,opacity,transform]"
                    >
                      <MessageSquare className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-heading font-semibold text-foreground">Common questions</p>
                        <p className="text-caption text-muted-foreground font-body">Browse the FAQ first</p>
                      </div>
                    </Link>
                  </div>
                  {/* Site Fix Spec 17 Dec 2026 (HL-11). */}
                  <p className="mt-4 text-sm font-body text-muted-foreground leading-relaxed">
                    Property manager or HOA? See <Link to="/roofing/property-managers" className="text-primary underline underline-offset-4">services for property managers</Link>. Looking for work? See <Link to="/careers" className="text-primary underline underline-offset-4">careers at Highlander</Link>, or read about <Link to="/community" className="text-primary underline underline-offset-4">our community work</Link>.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* ── SHOWROOMS — Franklin & Sylva NAP + lazy Google Maps ── */}
        <ShowroomVisitBlock location={FRANKLIN} />
        <ShowroomVisitBlock location={SYLVA} />

        {/* ── FRANKLIN ADDRESS + MAP + OFFICE HOURS ── */}
        <ContactIdentity />

        {/* ── SERVICE AREA COVERAGE ── */}
        <ServiceAreaMap />

        {/* ── CLOSING CTA ── */}
        <PageCloseCTA
          eyebrow="Ready to Start?"
          heading="Your project deserves a real partner."
          body="Tell us what's going on and a Highlander advisor will follow up personally — no obligation, no sales pressure."
          primaryLabel="Request My Estimate"
          primaryTo="/request-inspection"
          secondaryLabel="See the towns we serve"
          secondaryTo="/service-areas"
          context="contact"
        />

        {/* Social connect strip */}
        <section className="section-padding bg-background border-t border-border">
          <div className="container-tight text-center">
            <span className="text-caption font-body font-bold uppercase tracking-[0.25em] text-[hsl(var(--gold-ink))] block mb-3">
              Connect With Highlander
            </span>
            <p className="text-muted-foreground text-sm md:text-base font-body max-w-md mx-auto leading-relaxed mb-6">
              Follow along for recent work, community involvement, and roofing &amp; construction insights from across Western North Carolina.
            </p>
            <SocialLinks variant="light" size="md" className="justify-center" />
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
