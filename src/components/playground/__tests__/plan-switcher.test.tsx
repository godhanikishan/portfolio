import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { a11yViolations } from "@/test/a11y";
import { PlanSwitcher } from "../plan-switcher";

/** The demo confirms a change after 1.1 s, like a slow server. */
const SLOW = { timeout: 3000 };

function setup() {
  const user = userEvent.setup();
  render(
    <main>
      <PlanSwitcher />
    </main>,
  );
  const plan = (name: string) => screen.getByRole("button", { name: new RegExp(`^${name}`) });
  const summary = () => screen.getByText(/You pay|You will|costs nothing|Done\.|ing to/);
  return { user, plan, summary };
}

describe("plan switcher", () => {
  it("starts on the current plan with nothing to confirm", () => {
    const { plan, summary } = setup();
    expect(plan("Pro")).toHaveAttribute("aria-pressed", "true");
    expect(summary()).toHaveTextContent("You pay $29 a month.");
    expect(screen.getByRole("button", { name: "Your current plan" })).toHaveAttribute("aria-disabled", "true");
  });

  it("an upgrade says what will be charged, and when", async () => {
    const { user, plan, summary } = setup();
    await user.click(plan("Ultra"));
    expect(summary()).toHaveTextContent("You will pay $79 a month, starting today.");
    expect(screen.getByRole("button", { name: "Upgrade to Ultra" })).toBeInTheDocument();
  });

  it("nothing changes until the change is confirmed, and focus stays on the button", async () => {
    const { user, plan, summary } = setup();
    await user.click(plan("Ultra"));
    expect(plan("Pro")).toHaveTextContent("Current"); // selecting is not changing
    const confirm = screen.getByRole("button", { name: "Upgrade to Ultra" });
    await user.click(confirm);
    expect(summary()).toHaveTextContent("Upgrading to Ultra…");
    expect(confirm).toHaveAttribute("aria-busy", "true");
    expect(plan("Pro")).toHaveTextContent("Current"); // still pending
    expect(await screen.findByText("Done. You are on Ultra, billed monthly.", undefined, SLOW)).toBeInTheDocument();
    expect(plan("Ultra")).toHaveTextContent("Current");
    expect(screen.getByRole("button", { name: "Your current plan" })).toHaveFocus();
  });

  it("a second click while pending does nothing", async () => {
    const { user, plan } = setup();
    await user.click(plan("Ultra"));
    const confirm = screen.getByRole("button", { name: "Upgrade to Ultra" });
    await user.click(confirm);
    await user.click(plan("Free")); // ignored while the change is in flight
    expect(plan("Ultra")).toHaveAttribute("aria-pressed", "true");
    await screen.findByText("Done. You are on Ultra, billed monthly.", undefined, SLOW);
  });

  it("a downgrade is worded differently from an upgrade", async () => {
    const { user, plan, summary } = setup();
    await user.click(plan("Ultra"));
    await user.click(screen.getByRole("button", { name: "Upgrade to Ultra" }));
    await screen.findByText(/Done\./, undefined, SLOW);
    await user.click(plan("Pro"));
    expect(summary()).toHaveTextContent("You will move to Pro today, and pay $29 a month from your next bill.");
    expect(screen.getByRole("button", { name: "Downgrade to Pro" })).toBeInTheDocument();
  });

  it("moving to Free says there is no further charge", async () => {
    const { user, plan, summary } = setup();
    await user.click(plan("Free"));
    expect(summary()).toHaveTextContent("The Free plan costs nothing. You will not be charged again.");
  });

  it("changing the billing cycle also needs confirming", async () => {
    const { user, summary } = setup();
    await user.click(screen.getByRole("button", { name: /yearly/i }));
    expect(summary()).toHaveTextContent("You will pay $290 a year, starting today.");
    await user.click(screen.getByRole("button", { name: "Switch to yearly billing" }));
    expect(await screen.findByText("Done. You are on Pro, billed yearly.", undefined, SLOW)).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    setup();
    expect(await a11yViolations()).toEqual([]);
  });
});
