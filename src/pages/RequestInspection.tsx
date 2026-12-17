import { PHONE_DISPLAY, PHONE_PLAIN, PHONE_TEL } from "@/data/business";
import { Link } from "react-router-dom";
import { Phone, ClipboardCheck, CalendarClock, FileCheck2 } from "lucide-react";
import SEOHead, { breadcrumbSchema } from "@/components/SEOHead";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import InspectionForm from "@/components/InspectionForm";

const steps = [
  {
    icon: ClipboardCheck,
    title: "You submit the form",
    body: "Send your first name, email, and phone. No budget, address, timeline, or project description is required to start.",
  },
  {
    icon: CalendarClock,
    title: "We discuss the next step",
    body: "A Highlander team member reviews the request during staffed business hours and contacts you to discuss the property and appropriate next step.",
  },
  {
    icon: FileCheck2,
    title: "You review the written scope",
    body: "When an on-site assessment is appropriate, Highlander documents the proposed work and provides the applicable written estimate or scope before you authorize work.",
  },
];

const RequestInspection = () => {
  return (
    <>
      <SEOHead
        title="Request a Free Estimate in Western NC | Highlander"
        description="Request a free roofing or construction estimate in Western North Carolina. Start with first name, email, and phone."
        path="/request-inspection"
        jsonLd={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Request Estimate", url: "/request-inspection" },
        ])}
      />
      <Header />
      <main id="main-content">
        {/* FORM — first thing on the page, no competing nav-heavy sections above */}
        <div id="inspection-form">
          <InspectionForm variant="page" />
        </div>

        {/* PHONE ALTERNATIVE — visible immediately under the form */}
        <section className="bg-secondary border-b border-border py-6">
          <div className="container-tight flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center">
            <p className="font-body font-semibold text-foreground text-body-sm">
              Would rather talk it through? Call the Franklin office directly.
            </p>
            <a
              href={PHONE_TEL}
              className="btn btn-secondary btn-sm"
            >
              <Phone className="w-4 h-4" aria-hidden="true" /> Call Direct: {PHONE_PLAIN}
            </a>
          </div>
        </section>

        {/* WHAT HAPPENS NEXT */}
        <section className="section-padding bg-background border-b border-border">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="eyebrow block mb-3">What Happens After You Submit</span>
              <h2 className="section-heading">A simple, three-step process</h2>
              <p className="text-muted-foreground mt-3 font-body">
                No aggressive sales calls. No pressure. Just a clear path from your first message to a written recommendation for your property.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => (
                <div key={s.title} className="card-premium p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-10 h-10 rounded-sm bg-primary/10 text-primary flex items-center justify-center font-heading font-bold">
                      {i + 1}
                    </span>
                    <s.icon className="w-5 h-5 text-[hsl(var(--gold-ink))]" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground text-lg mb-2">{s.title}</h3>
                  <p className="text-muted-foreground font-body text-body-sm leading-relaxed">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Site Fix Spec 17 Dec 2026 (HL-10). Report format and turnaround are
            left out until Highlander confirms them (TRACKER B8). */}
        <section id="pre-listing" className="section-padding bg-secondary/40 border-b border-border" aria-labelledby="pre-listing-h">
          <div className="container-tight max-w-3xl">
            <span className="eyebrow block mb-3">For sellers and real estate agents</span>
            <h2 id="pre-listing-h" className="section-heading mb-4">Selling a home? Pre-listing roof inspections</h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              A roof problem found by the buyer's inspector turns into a price cut or a delayed closing. Finding it before the listing gives the seller time to repair it, price it in or disclose it on their own terms.
            </p>
            <p className="text-foreground font-body font-semibold mb-2">What we check</p>
            <ul className="mb-4 list-disc pl-5 text-muted-foreground font-body leading-relaxed space-y-1">
              <li>Every slope for worn, damaged or missing shingles or panels</li>
              <li>Flashing at chimneys, walls, skylights and pipe boots</li>
              <li>Valleys, ridges and roof-to-wall transitions</li>
              <li>Gutters, drip edge and where downspouts send water</li>
              <li>Signs of leaks, soft decking or poor ventilation from the attic where it is accessible</li>
            </ul>
            <p className="text-muted-foreground font-body leading-relaxed mb-4">
              You get photos of what we find and our written findings, the same documentation we give property managers and HOA boards. If something needs fixing, we price the repair in writing so it can go into the listing plan.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Agents: send the request with the form above and mention the listing in your message, or call {PHONE_DISPLAY}. We also work with <Link to="/roofing/property-managers" className="text-primary underline underline-offset-4">property managers and HOAs</Link>.
            </p>
          </div>
        </section>

        {/* FOOT CTA */}
        <section className="section-padding bg-primary">
          <div className="container-tight text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-foreground mb-4">
              Prefer to talk? Call a real person.
            </h2>
            <p className="text-primary-foreground mb-8 max-w-xl mx-auto">
              Call the Highlander office directly during staffed business hours.
            </p>
            <a href={PHONE_TEL} className="btn btn-secondary btn-md btn-on-dark">
              <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE_DISPLAY}
            </a>
            <p className="text-dark-section-muted text-sm mt-6">
              By submitting the form on this page you agree to our{" "}
              <Link to="/privacy-policy" className="underline hover:text-primary-foreground">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
};

export default RequestInspection;
