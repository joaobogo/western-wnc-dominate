import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { olderThanOneBusinessDay } from "@/intake/business-time";
import { MyDayCard } from "@/intake/MyDayCard";
import { EMPTY_LEAD, scoreLead } from "@/intake/scoring";
import { hasBookedAppointment, toRow } from "@/intake/save";
import type { CallRow } from "@/intake/tracker";
import type { MyDay } from "@/intake/useMyDay";

const leadWithAppointment = (appointment: Record<string, string>) => ({
  ...EMPTY_LEAD,
  firstName: "Jane",
  email: "jane@gmail.com",
  phone: "828-555-0100",
  appointment,
});

const call = (over: Partial<CallRow>): CallRow => ({
  id: "call",
  created_at: "2026-12-16T15:00:00Z",
  taken_by_user: "desk",
  taken_by_person: "frank-id",
  taken_by: "Frank",
  first_name: "Old",
  last_name: "Caller",
  phone: "+18285550100",
  town: "Franklin",
  job_type: "roof_repair",
  source: "google",
  grade: "B",
  score: 60,
  outcome: null,
  callback_at: null,
  callback_done: false,
  jobtread_sync_status: "success",
  ...over,
});

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-18T16:00:00Z"));
});

afterEach(() => vi.useRealTimers());

describe("automatic front-desk booked outcomes", () => {
  it("marks an appointment booked when its state is booked", () => {
    const lead = leadWithAppointment({ state: "booked" });
    const row = toRow(lead, scoreLead(lead));
    expect(row.outcome).toBe("booked");
    expect(row.outcome_at).toEqual(expect.any(String));
  });

  it("marks an appointment booked when only a date and time are entered", () => {
    const lead = leadWithAppointment({ state: "wants_one", dateTime: "Monday at 10 AM" });
    const row = toRow(lead, scoreLead(lead));
    expect(row.outcome).toBe("booked");
    expect(row.outcome_at).toEqual(expect.any(String));
  });

  it("leaves the outcome empty when no appointment is booked", () => {
    expect(hasBookedAppointment({ state: "wants_one", dateTime: "   " })).toBe(false);
    const lead = leadWithAppointment({ state: "wants_one", dateTime: "   " });
    const row = toRow(lead, scoreLead(lead));
    expect(row.outcome).toBeNull();
    expect(row.outcome_at).toBeNull();
  });
});

describe("needs a result business-day rule", () => {
  it("uses one full business day, not a calendar day", () => {
    expect(olderThanOneBusinessDay("2026-12-17T15:59:00Z", new Date("2026-12-18T16:00:00Z"))).toBe(true);
    expect(olderThanOneBusinessDay("2026-12-17T16:01:00Z", new Date("2026-12-18T16:00:00Z"))).toBe(false);
  });

  it("skips the weekend when measuring a business day", () => {
    expect(olderThanOneBusinessDay("2026-12-11T15:59:00Z", new Date("2026-12-14T16:00:00Z"))).toBe(true);
    expect(olderThanOneBusinessDay("2026-12-11T16:01:00Z", new Date("2026-12-14T16:00:00Z"))).toBe(false);
  });

  it("does not flag an invalid or recent timestamp", () => {
    expect(olderThanOneBusinessDay("not-a-date", new Date("2026-12-18T16:00:00Z"))).toBe(false);
    expect(olderThanOneBusinessDay("2026-12-18T15:00:00Z", new Date("2026-12-18T16:00:00Z"))).toBe(false);
  });
});

describe("the call taker's needs-a-result queue", () => {
  it("shows only that person's old unresolved calls and records their chosen outcome", async () => {
    const setOutcome = vi.fn();
    const myDay = {
      calls: [
        call({ id: "old-unresolved" }),
        call({ id: "old-booked", first_name: "Already", last_name: "Booked", outcome: "booked" }),
        call({ id: "recent", first_name: "Recent", last_name: "Caller", created_at: "2026-12-18T15:00:00Z" }),
        call({ id: "other-person", first_name: "Other", last_name: "Person", taken_by_person: "susan-id", taken_by: "Susan" }),
      ],
      missed: [],
      team: null,
      loaded: true,
      error: null,
      refresh: vi.fn(),
      setOutcome,
      markCallbackDone: vi.fn(),
      logMissed: vi.fn(),
      markMissedCalledBack: vi.fn(),
    } as unknown as MyDay;

    render(<MyDayCard myDay={myDay} person={{ id: "frank-id", name: "Frank", daily_goal: 8 }} onSwitch={vi.fn()} />);

    expect(screen.getByRole("heading", { name: "Needs a result (1)" })).toBeInTheDocument();
    const item = screen.getByTestId("needs-result-old-unresolved");
    expect(item).toHaveTextContent("Old Caller");
    expect(screen.queryByText("Other Person")).not.toBeInTheDocument();
    expect(screen.queryByText("Already Booked")).not.toBeInTheDocument();
    expect(screen.queryByText("Recent Caller")).not.toBeInTheDocument();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Not a fit" }));
    });
    expect(setOutcome).toHaveBeenCalledWith("old-unresolved", "not_fit", undefined);
  });
});
