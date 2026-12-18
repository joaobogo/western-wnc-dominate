import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

// Mocked storage and delivery: this test never writes a lead or calls JobTread.
const submitLead = vi.fn(async (_payload: unknown) => ({ id: "local-test", error: null }));
vi.mock("@/lib/leads", async (original) => ({
  ...(await original<Record<string, unknown>>()),
  submitLead: (...args: unknown[]) => submitLead(...(args as [unknown])),
}));

import InspectionForm from "@/components/InspectionForm";

describe("real estate agent inspection requests", () => {
  beforeEach(() => {
    submitLead.mockClear();
    window.sessionStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("adds one optional choice without changing required contact fields or the honeypot", () => {
    const { container } = render(
      <MemoryRouter>
        <InspectionForm variant="page" />
      </MemoryRouter>,
    );

    const checkbox = screen.getByLabelText("I'm a real estate agent") as HTMLInputElement;
    expect(checkbox.type).toBe("checkbox");
    expect(checkbox.required).toBe(false);
    expect(checkbox.checked).toBe(false);
    expect(container.querySelectorAll('input:not([name="website_url"])')).toHaveLength(4);

    const trap = container.querySelector('[data-honeypot] input[name="website_url"]') as HTMLInputElement;
    expect(trap).not.toBeNull();
    expect(trap.tabIndex).toBe(-1);
    expect(trap.closest("[data-honeypot]")?.getAttribute("aria-hidden")).toBe("true");
  });

  it("submits the selected choice as a boolean through the shared lead payload", async () => {
    const { container } = render(
      <MemoryRouter>
        <InspectionForm variant="page" />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Jane Agent" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "jane.agent@gmail.com" } });
    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "8285550100" } });
    fireEvent.click(screen.getByLabelText("I'm a real estate agent"));
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() => expect(submitLead).toHaveBeenCalledTimes(1));
    const payload = submitLead.mock.calls[0][0] as Record<string, unknown>;
    expect(payload.is_real_estate_agent).toBe(true);
    expect(typeof payload.is_real_estate_agent).toBe("boolean");
    expect(payload.email).toBe("jane.agent@gmail.com");
  });

  it("keeps email required even when the phone is valid", async () => {
    const { container } = render(
      <MemoryRouter>
        <InspectionForm variant="page" />
      </MemoryRouter>,
    );
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Jane Agent" } });
    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "8285550100" } });
    fireEvent.submit(container.querySelector("form")!);

    await waitFor(() =>
      expect(container.querySelector("#estimate-email-error")?.textContent).toBe(
        "Email address is required.",
      ),
    );
    expect(submitLead).not.toHaveBeenCalled();
  });

  it("does not add the agent choice to embedded inspection forms", () => {
    render(
      <MemoryRouter>
        <InspectionForm />
      </MemoryRouter>,
    );
    expect(screen.queryByLabelText("I'm a real estate agent")).toBeNull();
  });
});
