import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { a11yViolations } from "@/test/a11y";
import { OtpDemo } from "../otp-demo";

/** The demo pretends to ask a server and answers after 900 ms, so the tests wait for the answer. */
const SLOW = { timeout: 2500 };

function setup() {
  const user = userEvent.setup();
  render(
    <main>
      <OtpDemo />
      <button type="button">Somewhere else</button>
    </main>,
  );
  const boxes = () => screen.getAllByRole("textbox") as HTMLInputElement[];
  const code = () =>
    boxes()
      .map((box) => box.value || "_")
      .join("");
  return { user, boxes, code };
}

describe("one-time code", () => {
  it("accepts the right code", async () => {
    const { user, boxes } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("424242");
    expect(screen.getByRole("status")).toHaveTextContent("Checking the code");
    expect(await screen.findByText(/Verified/, undefined, SLOW)).toBeInTheDocument();
  });

  it("explains a wrong code, keeps what was typed and puts focus on the last box", async () => {
    const { user, boxes, code } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("111111");
    expect(await screen.findByText(/That code is not right/, undefined, SLOW)).toBeInTheDocument();
    expect(code()).toBe("111111");
    expect(boxes()[5]).toHaveFocus();
    boxes().forEach((box) => expect(box).toBeInvalid());
  });

  it("has its own message for an expired code", async () => {
    const { user, boxes } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("000000");
    expect(await screen.findByText(/has expired/, undefined, SLOW)).toBeInTheDocument();
  });

  it("does not pull focus back if the user moved on while the code was checked", async () => {
    const { user, boxes } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("111111");
    const elsewhere = screen.getByRole("button", { name: "Somewhere else" });
    await user.click(elsewhere);
    await screen.findByText(/That code is not right/, undefined, SLOW);
    expect(elsewhere).toHaveFocus();
  });

  it("starts a fresh code after a failure, even when the first digit repeats", async () => {
    const { user, boxes, code } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("111111");
    await screen.findByText(/That code is not right/, undefined, SLOW);
    await user.keyboard("12");
    expect(code()).toBe("12____");
  });

  it("replaces only the box being typed in", async () => {
    const { user, boxes, code } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("123");
    await user.click(boxes()[0]);
    await user.keyboard("9");
    expect(code()).toBe("923___");
    expect(boxes()[1]).toHaveFocus();
  });

  it("fills forward when a whole code is pasted, ignoring spaces", async () => {
    const { user, boxes, code } = setup();
    await user.click(boxes()[0]);
    await user.paste("42 42 42");
    expect(code()).toBe("424242");
    expect(await screen.findByText(/Verified/, undefined, SLOW)).toBeInTheDocument();
  });

  it("backspace in an empty box clears the one before it and moves there", async () => {
    const { user, boxes, code } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("123");
    await user.keyboard("{Backspace}");
    expect(code()).toBe("12____");
    expect(boxes()[2]).toHaveFocus();
    await user.keyboard("{Backspace}");
    expect(code()).toBe("1_____");
  });

  it("arrow keys move between boxes", async () => {
    const { user, boxes } = setup();
    await user.click(boxes()[2]);
    await user.keyboard("{ArrowLeft}");
    expect(boxes()[1]).toHaveFocus();
    await user.keyboard("{ArrowRight}{ArrowRight}");
    expect(boxes()[3]).toHaveFocus();
  });

  it("sending a new code clears the boxes and starts a cool-down", async () => {
    const { user, boxes, code } = setup();
    await user.click(boxes()[0]);
    await user.keyboard("12");
    await user.click(screen.getByRole("button", { name: "Send a new code" }));
    expect(code()).toBe("______");
    expect(boxes()[0]).toHaveFocus();
    expect(screen.getByRole("button", { name: "Resend in 20s" })).toBeDisabled();
    expect(await screen.findByRole("button", { name: "Resend in 19s" }, SLOW)).toBeDisabled();
  });

  it("has no accessibility violations, idle or after a failure", async () => {
    const { user, boxes } = setup();
    expect(await a11yViolations()).toEqual([]);
    await user.click(boxes()[0]);
    await user.keyboard("111111");
    await screen.findByText(/That code is not right/, undefined, SLOW);
    expect(await a11yViolations()).toEqual([]);
  });
});
