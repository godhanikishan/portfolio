import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { a11yViolations } from "@/test/a11y";
import { EmailPreview } from "../email-preview";

function setup() {
  const user = userEvent.setup();
  render(
    <main>
      <EmailPreview />
    </main>,
  );
  return { user };
}

describe("email preview", () => {
  it("starts on Gmail at desktop width", () => {
    setup();
    expect(screen.getByRole("button", { name: "Gmail" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Desktop" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Gmail, the baseline/)).toBeInTheDocument();
  });

  it("each view explains what that mail app changes", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: "Outlook" }));
    expect(screen.getByText(/Outlook swaps the web font/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Dark mode" }));
    expect(screen.getByText(/Dark mode flips the colors/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Dark mode" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Gmail" })).toHaveAttribute("aria-pressed", "false");
  });

  it("the email itself is the same in every view", async () => {
    const { user } = setup();
    for (const view of ["Outlook", "Dark mode", "Gmail"]) {
      await user.click(screen.getByRole("button", { name: view }));
      expect(screen.getByText("You are in. See you on Friday.")).toBeInTheDocument();
      expect(screen.getByText("Add to calendar")).toBeInTheDocument();
    }
  });

  it("switches between desktop and phone width", async () => {
    const { user } = setup();
    await user.click(screen.getByRole("button", { name: "Phone" }));
    expect(screen.getByRole("button", { name: "Phone" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Desktop" })).toHaveAttribute("aria-pressed", "false");
  });

  it("has no accessibility violations", async () => {
    setup();
    expect(await a11yViolations()).toEqual([]);
  });
});
