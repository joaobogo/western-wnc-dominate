import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { PHONE_TEL } from "@/data/business";
import { HERO_CTA } from "@/lib/cta-config";
import { SERVICE_CTA_COPY, type ServiceCtaService } from "@/data/blog-service-cta";

/**
 * Site Fix Spec 17 Dec 2026 (HL-14): one sentence, Call button, estimate link
 * and a link to the service page. Labels come from cta-config.ts.
 *
 * Tracking: no click handlers. The global tel: listener (src/lib/gtm.ts) reads
 * data-gtm-location; the estimate link carries data-gtm-cta, which the global
 * listener turns into request_inspection_click. One tap = one event.
 */
const ServiceCTA = ({
  service,
  town,
  extra,
  position,
}: {
  service: ServiceCtaService;
  town?: string;
  /** A second page to link, e.g. /financing on the tax post. */
  extra?: { href: string; label: string };
  /** "top" = after Key Takeaways, "end" = closing CTA. */
  position: "top" | "end";
}) => {
  const copy = SERVICE_CTA_COPY[service];
  const location = `blog_service_cta_${position}`;
  const where = town ? `${town}, NC` : "Western NC";
  return (
    <aside
      className="my-10 max-w-[68ch] rounded-sm border border-border bg-secondary/40 p-5 md:p-6"
      data-service-cta={position}
      data-gtm-location={location}
      aria-label={`${copy.linkLabel} in ${where}`}
    >
      <p className="font-body text-base leading-relaxed text-foreground">
        {copy.sentence}{" "}
        <Link to={service} className="font-semibold text-primary underline underline-offset-4">
          {copy.linkLabel} in {where}
        </Link>
        {extra && (
          <>
            {" · "}
            <Link to={extra.href} className="font-semibold text-primary underline underline-offset-4">
              {extra.label}
            </Link>
          </>
        )}
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <a href={PHONE_TEL} data-cta={location} data-gtm-location={location} className="btn btn-primary btn-sm justify-center">
          <Phone className="h-4 w-4" aria-hidden="true" /> {HERO_CTA.call}
        </a>
        <Link
          to={HERO_CTA.estimateHref}
          data-gtm-cta="request_inspection"
          data-gtm-location={`${location}_estimate`}
          className="btn btn-secondary btn-sm justify-center"
        >
          {HERO_CTA.estimate} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
};

export default ServiceCTA;
