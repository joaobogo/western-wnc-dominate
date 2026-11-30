/**
 * True only inside the build-time snapshot browser (scripts/prerender.mjs sets
 * the flag before any page script runs). A component whose mount effect would
 * change what it renders in a real visitor's first paint (e.g. loading the
 * Google map once it scrolls into view) checks this, so the saved HTML matches
 * the first client render and React can hydrate it instead of re-rendering the
 * whole page (React errors #418/#423).
 */
export const isPrerender = (): boolean =>
  typeof window !== "undefined" && (window as unknown as { __HL_PRERENDER__?: boolean }).__HL_PRERENDER__ === true;
