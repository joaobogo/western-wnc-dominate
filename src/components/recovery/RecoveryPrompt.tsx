import { useCallback, useEffect, useRef, useState } from "react";
import { officeHoursShort } from "@/lib/office-hours";
import { useLocation } from "react-router-dom";
import { Phone, X } from "lucide-react";
import {
  trackExitIntentShown,
  trackExitIntentDismissed,
  trackExitIntentConversion,
  trackFormSuccess,
} from "@/lib/gtm";
import { normalizePhoneE164 } from "@/lib/lead-validation";
import { getAnalyticsPageType, getTownSlugFromPath } from "@/lib/urgent-intent";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/microcopy";
import { fieldAttrs } from "@/lib/field-ergonomics";
import Honeypot from "@/components/forms/Honeypot";
import { useHoneypot } from "@/hooks/use-honeypot";

const SESSION_KEY = "hl_recovery_prompt_seen";
/** Set once a lead is submitted — recovery never interrupts after that. */
export const LEAD_DONE_KEY = "hl_lead_submitted";

/** Pages where a recovery prompt is worth the interruption. */
function isHighIntentPath(pathname: string): boolean {
  const type = getAnalyticsPageType(pathname);
  return ["home", "service_roofing", "service_construction", "storm", "town", "town_service"].includes(type);
}

/** A visitor typing in a form should never be interrupted. */
function isMidForm(): boolean {
  const el = document.activeElement as HTMLElement | null;
  if (el && /^(input|textarea|select)$/i.test(el.tagName)) return true;
  return Array.from(document.querySelectorAll<HTMLInputElement>("form input, form textarea")).some(
    (i) => i.type !== "hidden" && i.value.trim().length > 0,
  );
}

const isMobile = () => typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

/** Confirmation screens mark the body — never interrupt the thank-you moment. */
function onConfirmationScreen(): boolean {
  if (document.body.dataset.leadConfirmed === "true") return true;
  try {
    return sessionStorage.getItem(LEAD_DONE_KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Single, dismissible recovery prompt (CRO Prompt 39).
 *
 * Triggers: 25 seconds on site, desktop top exit, or fast upward mobile
 * scrolling on high-intent pages. Shows at most once per session, never
 * on mobile while a form is being filled, and offers a two-field callback.
 */
const RecoveryPrompt = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState("pointer_exit_top");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const inFlight = useRef(false);
  const honeypot = useHoneypot();
  const [done, setDone] = useState(false);
  const shownRef = useRef(false);
  const mountedAt = useRef(Date.now());

  const eligible = isHighIntentPath(pathname);

  const show = useCallback(
    (why: string) => {
      if (shownRef.current) return;
      if (Date.now() - mountedAt.current < 5000) return;
      if (onConfirmationScreen()) return;
      try {
        if (sessionStorage.getItem(SESSION_KEY)) return;
      } catch { /* storage blocked — still cap per page load */ }
      if (isMobile() && isMidForm()) return;
      shownRef.current = true;
      try { sessionStorage.setItem(SESSION_KEY, "1"); } catch { /* ignore */ }
      setTrigger(why);
      setOpen(true);
      trackExitIntentShown({ trigger: why });
    },
    [],
  );

  // Desktop exit intent
  useEffect(() => {
    if (!eligible || isMobile()) return;
    const onMouseOut = (ev: MouseEvent) => {
      if (ev.clientY <= 0 && !ev.relatedTarget) show("pointer_exit_top");
    };
    document.addEventListener("mouseout", onMouseOut);
    return () => document.removeEventListener("mouseout", onMouseOut);
  }, [eligible, show]);

  // Time is measured across navigation, not restarted on every page.
  useEffect(() => {
    if (!eligible) return;
    const remaining = Math.max(0, 25000 - (Date.now() - mountedAt.current));
    const timer = window.setTimeout(() => show("time_on_site"), remaining);
    return () => window.clearTimeout(timer);
  }, [eligible, pathname, show]);

  // A quick upward swipe is mobile exit intent; reading down is not.
  useEffect(() => {
    if (!eligible || !isMobile()) return;
    let previousY = window.scrollY;
    let previousAt = Date.now();
    const onScroll = () => {
      const now = Date.now();
      const upward = previousY - window.scrollY;
      const elapsed = now - previousAt;
      if (upward >= 120 && elapsed > 0 && elapsed <= 250 && upward / elapsed >= 0.6) {
        show("scroll_back_up");
      }
      previousY = window.scrollY;
      previousAt = now;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [eligible, show]);

  const dismiss = () => {
    setOpen(false);
    if (!done) trackExitIntentDismissed({ trigger });
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") dismiss(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlight.current) return;
    const cleanName = name.trim();
    if (cleanName.length < 2) { setError("Please add your name so we know who to ask for."); return; }
    const p = normalizePhoneE164(phone);
    if (p.ok !== true) { setError(p.error); return; }
    // Honeypot: bots fill hidden fields. Behave as if it worked, store nothing.
    if (honeypot.tripped()) { setDone(true); return; }
    setError(null);
    inFlight.current = true;
    setSending(true);

    const { submitLead } = await import("@/lib/leads");
    const result = await submitLead({
      source: "recovery_prompt",
      lead_type: "callback_request",
      full_name: cleanName,
      phone: p.e164,
      property_town: getTownSlugFromPath(pathname),
      property_state: "NC",
      project_description: `Callback request from recovery prompt (${trigger}) on ${pathname}`,
      source_context: `recovery_prompt:${getAnalyticsPageType(pathname)}`,
    }).catch((err) => {
      console.error("RecoveryPrompt submitLead failed:", err);
      return { id: null, error: err } as const;
    });

    inFlight.current = false;
    if (!result || result.error || (!result.id && !("duplicate" in result && result.duplicate))) {
      setSending(false);
      setError(`We couldn't send that just now — call us at ${PHONE_DISPLAY} and we'll take it directly.`);
      return;
    }

    const leadId = (result as { id?: string | null })?.id ?? null;
    setSending(false);
    setDone(true);
    trackExitIntentConversion({ trigger, lead_id: leadId, property_town: getTownSlugFromPath(pathname) });
    if (leadId) {
      trackFormSuccess({
        form_name: "Recovery Callback",
        form_id: "recovery_prompt",
        lead_type: "callback_request",
        lead_id: leadId,
      });
    }
  };

  if (!open) return null;

  return (
    // Centred on every screen size (John, Nov 21: on phones it sat at the
    // bottom of the screen). Tall content scrolls inside the card instead of
    // running off a short phone screen.
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-foreground/50 p-4" role="presentation" onClick={dismiss}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recovery-prompt-title"
        className="relative w-full max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-sm bg-background border border-border shadow-floating p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-3 p-2 text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {done ? (
          <div>
            <h2 id="recovery-prompt-title" className="font-heading text-2xl text-foreground">Got it — we'll call you.</h2>
            <p className="mt-2 font-body text-body-sm text-muted-foreground">
              A Highlander team member calls you back as soon as possible during business hours ({officeHoursShort()}). Need us sooner? Call {PHONE_DISPLAY}.
            </p>
            <button type="button" onClick={() => setOpen(false)} className="mt-5 font-body font-semibold text-body-sm underline">
              Back to the site
            </button>
          </div>
        ) : (
          <>
            <h2 id="recovery-prompt-title" className="font-heading text-2xl text-foreground pr-8">
              Want us to call you instead?
            </h2>
            <p className="mt-2 font-body text-body-sm text-muted-foreground">
              Two fields. A Highlander team member calls you back as soon as possible during business hours — no forms to finish, no pressure.
            </p>
            <form method="post" onSubmit={submit} className="mt-5 space-y-3" noValidate>
              <Honeypot id="recovery-website" value={honeypot.value} onChange={honeypot.setValue} />
              <div>
                <label htmlFor="recovery-name" className="sr-only">Your name</label>
                <input
                  id="recovery-name"
                  {...fieldAttrs.name}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First and last name"
                  className="field-input"
                />
              </div>
              <div>
                <label htmlFor="recovery-phone" className="sr-only">Phone number</label>
                <input
                  id="recovery-phone"
                  {...fieldAttrs.phoneLast}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="field-input"
                />
              </div>
              {error && <p className="font-body text-body-xs text-destructive">{error}</p>}
              <button
                type="submit"
                disabled={sending}
                className="btn btn-primary btn-md btn-block"
              >
                {sending ? "Sending…" : "Request a callback"}
              </button>
            </form>
            <a
              href={`tel:${PHONE_TEL}`}
              className="mt-4 inline-flex items-center gap-2 font-body font-semibold text-body-sm text-foreground"
              data-gtm-location="recovery_prompt"
            >
              <Phone className="w-4 h-4" aria-hidden="true" /> Or call {PHONE_DISPLAY}
            </a>
            <a
              href="/blog/storm-damage-checklist-western-nc"
              onClick={() => trackExitIntentDismissed({ trigger: `${trigger}_checklist` })}
              className="mt-3 block font-body text-body-xs text-muted-foreground underline"
            >
              Not ready? Take our storm damage checklist with you.
            </a>
          </>
        )}
      </div>
    </div>
  );
};

export default RecoveryPrompt;
