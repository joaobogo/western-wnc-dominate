import { assert, assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { buildLeadMessage } from "./index.ts";

Deno.test("Teams shows the real estate requester only for a true stored flag", () => {
  const row = {
    id: "local-test",
    name: "Jane Agent",
    email: "jane.agent@gmail.com",
    source: "inspection_form",
    metadata: { is_real_estate_agent: true },
  };
  const agent = buildLeadMessage("website lead", row);
  assert(agent.includes("<b>Requester:</b> Real estate agent (pre-listing inspection)"));

  const other = buildLeadMessage("website lead", {
    ...row,
    metadata: { is_real_estate_agent: false },
  });
  assertEquals(other.includes("Requester:"), false);
});
