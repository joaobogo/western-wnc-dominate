import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import RecoveryPrompt, { LEAD_DONE_KEY } from "@/components/recovery/RecoveryPrompt";

vi.mock("@/lib/gtm", () => ({
  trackExitIntentShown: vi.fn(), trackExitIntentDismissed: vi.fn(),
  trackExitIntentConversion: vi.fn(), trackFormSuccess: vi.fn(),
}));

const mount = (path = "/") => render(<MemoryRouter initialEntries={[path]}><RecoveryPrompt /></MemoryRouter>);
const advance = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
const scroll = (y: number, ms: number) => {
  advance(ms);
  Object.defineProperty(window, "scrollY", { configurable: true, value: y });
  fireEvent.scroll(window);
};
const mobile = () => vi.mocked(window.matchMedia).mockImplementation((query) => ({
  matches: query === "(max-width: 767px)", media: query,
  onchange: null, addListener: vi.fn(), removeListener: vi.fn(),
  addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
}));

describe("callback timing and exit intent", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
    delete document.body.dataset.leadConfirmed;
    Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
    vi.spyOn(window, "matchMedia");
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); sessionStorage.clear(); });

  it("stays closed on arrival and opens at 25 seconds", () => {
    mount();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    advance(24999);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    advance(1);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("opens on desktop top exit after the existing five-second guard", () => {
    mount();
    fireEvent.mouseOut(document, { clientY: 0, relatedTarget: null });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    advance(5000);
    fireEvent.mouseOut(document, { clientY: 0, relatedTarget: null });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not treat a sideways desktop exit as intent", () => {
    mount(); advance(5000);
    fireEvent.mouseOut(document, { clientY: 200, relatedTarget: null });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens for a fast upward mobile scroll, not downward reading", () => {
    mobile(); mount(); advance(5000);
    scroll(700, 100);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    scroll(450, 100);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not open for a slow upward mobile scroll", () => {
    mobile(); mount(); advance(5000);
    scroll(700, 100); scroll(450, 1000);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps dismissal capped across remounts in the same session", () => {
    const first = mount(); advance(25000);
    fireEvent.click(screen.getByRole("button", { name: /^Close$/ }));
    first.unmount(); mount(); advance(25000);
    fireEvent.mouseOut(document, { clientY: 0, relatedTarget: null });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not open on paid pages or after a completed lead", () => {
    const paid = mount("/lp/roofing"); advance(25000);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    paid.unmount(); sessionStorage.setItem(LEAD_DONE_KEY, "1");
    mount(); advance(25000);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not interrupt a visitor typing on mobile", () => {
    mobile(); mount();
    const input = document.createElement("input"); document.body.append(input); input.focus();
    advance(25000);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    input.remove();
  });
});
