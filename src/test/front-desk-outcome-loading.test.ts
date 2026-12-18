import { describe, expect, it, vi } from "vitest";
const mock = vi.hoisted(() => ({ responses: [] as { data: unknown[] | null; error: { message: string } | null }[], range: vi.fn(), or: vi.fn() }));
vi.mock("@/intake/save", () => {
  const query = { select: () => query, eq: () => query, or: (filter: string) => { mock.or(filter); return query; }, order: () => query, range: (start: number, end: number) => { mock.range(start, end); return Promise.resolve(mock.responses.shift()); } };
  return { TABLE: "intake_leads", db: { from: () => query } };
});
import { loadTrackerCalls } from "@/intake/useMyDay";
describe("front desk unresolved call loading", () => {
  it("keeps unresolved calls older than the history window and continues through short pages", async () => {
    mock.responses = [{ data: [{ id: "old", outcome: null }], error: null }, { data: [{ id: "recent", outcome: "booked" }], error: null }, { data: [], error: null }];
    const result = await loadTrackerCalls("desk", "2026-10-19T00:00:00Z");
    expect(mock.or).toHaveBeenCalledWith("created_at.gte.2026-10-19T00:00:00Z,outcome.is.null");
    expect(mock.range.mock.calls).toEqual([[0, 499], [1, 500], [2, 501]]);
    expect(result.data?.map(c => c.id)).toEqual(["old", "recent"]);
  });
  it("reports a failed page rather than silently treating incomplete history as complete", async () => {
    mock.responses = [{ data: null, error: { message: "read failed" } }];
    expect(await loadTrackerCalls("desk", "2026-10-19T00:00:00Z")).toEqual({ data: null, error: { message: "read failed" } });
  });
});
