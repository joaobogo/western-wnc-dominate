import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { PHONE_PLAIN, PHONE_TEL } from "@/data/business";
import { trackEvent } from "@/lib/analytics";

interface NextStepLineProps {
  /** Analytics context, e.g. "roof-repair". */
  context: string;
  label?: string;
  to?: string;
}

/**
 * One short call / request-inspection line. SEO round 3 (30 Nov 2026)
 * replaced the "Pick the next step that fits" band, which repeated word for
 * word on 11 service pages, with this line.
 */
const NextStepLine = ({ context, label = "Request an inspection", to = "/request-inspection" }: NextStepLineProps) => (
  <aside aria-label="Next step" className="border-y border-border bg-muted/20">
    <div className="container-tight py-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 font-body">
      <p className="text-foreground font-semibold">Ready for a written number?</p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link
          to={to}
          onClick={() => trackEvent("cta_click", { label, elementId: `next-step-${context}` })}
          className="inline-flex items-center gap-2 font-bold text-primary underline underline-offset-4"
        >
          {label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
        <a
          href={PHONE_TEL}
          onClick={() => trackEvent("phone_click", { label: "Next step call", elementId: `next-step-call-${context}` })}
          className="inline-flex items-center gap-2 font-bold text-foreground"
        >
          <Phone className="w-4 h-4 text-[hsl(var(--gold-ink))]" aria-hidden="true" /> or call {PHONE_PLAIN}
        </a>
      </div>
    </div>
  </aside>
);

export default NextStepLine;
