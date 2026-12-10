import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { a11yViolations } from "@/test/a11y";
import { ReorderDemo } from "../reorder-demo";

function setup() {
  const user = userEvent.setup();
  render(
    <main>
      <ReorderDemo />
    </main>,
  );
  const order = () => screen.getAllByRole("listitem").map((item) => item.textContent);
  const up = (name: string) => screen.getByRole("button", { name: `Move ${name} up` });
  const down = (name: string) => screen.getByRole("button", { name: `Move ${name} down` });
  return { user, order, up, down };
}

describe("drag to reorder, by keyboard", () => {
  it("moves a row up and announces where it went", async () => {
    const { user, order, up } = setup();
    expect(order()).toEqual(["announcements", "introductions", "events", "jobs", "off-topic"]);
    await user.click(up("events"));
    expect(order()).toEqual(["announcements", "events", "introductions", "jobs", "off-topic"]);
    expect(screen.getByText("events moved to position 2 of 5.")).toBeInTheDocument();
  });

  it("keeps focus on the same button, even when the row reaches the top", async () => {
    const { user, order, up } = setup();
    await user.click(up("introductions"));
    expect(order()[0]).toBe("introductions");
    expect(up("introductions")).toHaveFocus();
    expect(up("introductions")).toHaveAttribute("aria-disabled", "true");
    // Pressing it again at the top changes nothing.
    await user.keyboard("{Enter}");
    expect(order()[0]).toBe("introductions");
  });

  it("moves a row down with the keyboard alone", async () => {
    const { user, order, down } = setup();
    down("jobs").focus();
    await user.keyboard("{Enter}");
    expect(order()).toEqual(["announcements", "introductions", "events", "off-topic", "jobs"]);
    expect(down("jobs")).toHaveAttribute("aria-disabled", "true");
  });

  it("has no accessibility violations", async () => {
    setup();
    expect(await a11yViolations()).toEqual([]);
  });
});
