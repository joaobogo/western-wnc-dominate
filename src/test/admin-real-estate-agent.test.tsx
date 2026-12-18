import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

const mocks = vi.hoisted(() => {
  const agentLead = {
    id: "local-admin-test",
    created_at: "2026-12-18T00:00:00Z",
    source: "inspection_form",
    lead_type: "general_inquiry",
    status: "new",
    name: "Jane Agent",
    phone: "+18285550100",
    email: "jane.agent@gmail.com",
    property_town: "Franklin",
    service_category: "general",
    project_type: "general_inquiry",
    urgency: null,
    project_description: null,
    chat_summary: null,
    page_url: "https://highlandernc.com/request-inspection",
    jobtread_synced: false,
    jobtread_sync_status: "pending",
    jobtread_id: null,
    jobtread_last_attempt_at: null,
    jobtread_error_message: null,
    jobtread_retry_count: 0,
    jobtread_exhausted_at: null,
    lead_score: 0,
    metadata: { is_real_estate_agent: true },
  };
  const fromCalls: string[] = [];

  type MockQuery = {
    select: () => MockQuery;
    eq: () => MockQuery;
    or: () => MockQuery;
    gte: () => MockQuery;
    lte: () => MockQuery;
    order: () => MockQuery;
    range: () => MockQuery;
    limit: () => MockQuery;
    returns: () => Promise<{ data: Array<typeof agentLead>; error: null; count: number }>;
    then: (
      resolve: (value: unknown) => unknown,
      reject: (reason: unknown) => unknown,
    ) => Promise<unknown>;
  };

  // Entire admin data source is local and mocked; no live rows are read or written.
  function query() {
    const q: MockQuery = {
      select: () => q,
      eq: () => q,
      or: () => q,
      gte: () => q,
      lte: () => q,
      order: () => q,
      range: () => q,
      limit: () => q,
      returns: async () => ({ data: [agentLead], error: null, count: 1 }),
      then: (resolve, reject) =>
        Promise.resolve({ data: [], error: null, count: 0 }).then(resolve, reject),
    };
    return q;
  }

  const supabase = {
    auth: {
      getSession: async () => ({ data: { session: { user: { id: "local-admin" } } } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signOut: async () => ({}),
    },
    rpc: async () => ({ data: true }),
    from: (table: string) => {
      fromCalls.push(table);
      return query();
    },
    functions: { invoke: async () => ({ data: null, error: null }) },
  };
  return { supabase, fromCalls };
});

vi.mock("@/integrations/supabase/client", () => ({ supabase: mocks.supabase }));

import AdminLeads from "@/pages/AdminLeads";

describe("admin real estate agent lead detail", () => {
  it("loads the stored flag and shows the requester in the selected lead", async () => {
    render(
      <MemoryRouter>
        <AdminLeads />
      </MemoryRouter>,
    );

    const row = await screen.findByRole("button", { name: /Jane Agent/ });
    fireEvent.click(row);
    expect(await screen.findByText("Requester")).toBeTruthy();
    expect(screen.getByText("Real estate agent (pre-listing inspection)")).toBeTruthy();
    expect(mocks.fromCalls).toContain("leads");
  });
});
