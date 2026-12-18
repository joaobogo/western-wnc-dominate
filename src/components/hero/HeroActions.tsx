import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { PHONE_TEL } from "@/data/business";
import { HERO_CTA } from "@/lib/cta-config";

/**
 * Site Fix Spec 17 Dec 2026 (HL-05): the hero button pair for service,
 * construction and town pages. Call is the primary (gold) button, the written
 * estimate is the outline second. Both are full width on phones so they sit in
 * the first 375x667 screen.
 *
 * Tracking: the global tel: listener in src/lib/gtm.ts reads the wrapper's
 * data-gtm-location (it contains "hero", so call_position = hero). No click
 * handler here, so one tap is one phone_click.
 */
const HeroActions = ({
  location,
  phoneTel = PHONE_TEL,
  phoneLabel = HERO_CTA.call,
  estimateHref = HERO_CTA.estimateHref,
  estimateIsAnchor = false,
  className = "",
}: {
  /** data-gtm-location value; must contain "hero". */
  location: string;
  phoneTel?: string;
  phoneLabel?: string;
  estimateHref?: string;
  /** True when the estimate scrolls to a form on the same page. */
  estimateIsAnchor?: boolean;
  className?: string;
}) => {
  const estimateClass =
    "hero-cta-estimate btn btn-secondary btn-lg btn-on-dark w-full sm:w-auto justify-center";
  const estimateBody = (
    <>
      {HERO_CTA.estimate} <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </>
  );
  return (
    <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${className}`} data-gtm-location={location} data-hero-actions>
      <a href={phoneTel} data-cta={location} data-gtm-location={location} className="hero-cta-call btn btn-primary btn-lg w-full sm:w-auto justify-center">
        <Phone className="w-4 h-4" aria-hidden="true" /> {phoneLabel}
      </a>
      {estimateIsAnchor ? (
        <a href={estimateHref} data-gtm-cta="request_inspection" data-gtm-location={`${location}_estimate`} className={estimateClass}>
          {estimateBody}
        </a>
      ) : (
        <Link to={estimateHref} data-gtm-cta="request_inspection" data-gtm-location={`${location}_estimate`} className={estimateClass}>
          {estimateBody}
        </Link>
      )}
    </div>
  );
};

export default HeroActions;
