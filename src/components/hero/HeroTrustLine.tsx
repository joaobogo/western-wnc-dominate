import { GOOGLE_REVIEW_AGGREGATE } from "@/data/reviews";

/**
 * Hero trust bar. Site Fix Spec 17 Dec 2026 (HL-05): the homepage's four
 * proof points on every service, construction and town hero. Rating and
 * review count come from the review data, never typed in.
 */
export const heroTrustItems = () => {
  const { ratingValue, reviewCount } = GOOGLE_REVIEW_AGGREGATE;
  return [
    `${ratingValue}★ Google · ${reviewCount} reviews`,
    "Licensed NC General Contractor",
    "CertainTeed ShingleMaster PREMIER",
    "VELUX Certified",
  ];
};

const HeroTrustLine = ({ className = "" }: { className?: string }) => (
  <p
    data-hero-trust
    className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-caption md:text-body-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground ${className}`}
  >
    {heroTrustItems().map((item, i) => (
      <span key={item} className="flex items-center gap-2.5">
        {i > 0 && <span aria-hidden="true" className="h-3 w-px bg-primary-foreground/30" />}
        <span className={i === 0 ? "text-[hsl(var(--gold-ink))]" : undefined}>{item}</span>
      </span>
    ))}
  </p>
);

export default HeroTrustLine;
