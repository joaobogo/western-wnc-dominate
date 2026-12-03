import { useEffect, useRef, useState } from "react";
import { isPrerender } from "@/lib/prerender";

/**
 * December 2026 guide §6: light in-view animation. Returns a ref and a state
 * for the visual's root:
 *  - "static": the first render and the prerendered HTML. Everything is
 *    fully drawn, so crawlers, no-JS readers and reduced-motion visitors see
 *    the finished diagram.
 *  - "ready": set after mount, only when motion is allowed and the visual is
 *    not yet on screen; CSS holds the animated parts at their start.
 *  - "in": added once when 30% of the visual is on screen; plays once.
 * Transforms and opacity only, so no layout shift.
 */
export type AnimState = "static" | "ready" | "in";

export const useInViewOnce = <T extends Element>() => {
  const ref = useRef<T>(null);
  const [state, setState] = useState<AnimState>("static");

  useEffect(() => {
    const el = ref.current;
    if (!el || isPrerender() || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (/bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)) return;
    setState("ready");
    const io = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          // Next frame, so the "ready" start position paints before the transition.
          requestAnimationFrame(() => requestAnimationFrame(() => setState("in")));
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, state, animClass: state === "static" ? "" : state === "ready" ? "anim" : "anim in" };
};
