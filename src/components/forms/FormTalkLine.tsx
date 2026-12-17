import { PHONE_DISPLAY, PHONE_TEL, PRIMARY_HOURS_SHORT } from "@/data/business";

/**
 * Site Fix Spec 17 Dec 2026 (HL-05): one line under every estimate form's
 * submit button. Number and hours come from business.ts. The global tel:
 * listener records the tap (location "form_submit_line").
 */
const FormTalkLine = ({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) => (
  <p
    data-form-talk-line
    data-gtm-location="form_submit_line"
    className={`font-body text-sm ${tone === "dark" ? "text-white/85" : "text-muted-foreground"} ${className}`}
  >
    Prefer to talk? Call{" "}
    <a href={PHONE_TEL} className={`font-semibold underline underline-offset-2 ${tone === "dark" ? "text-white" : "text-foreground"}`}>
      {PHONE_DISPLAY}
    </a>
    , {PRIMARY_HOURS_SHORT}.
  </p>
);

export default FormTalkLine;
