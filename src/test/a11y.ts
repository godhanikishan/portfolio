import { axe } from "vitest-axe";

/**
 * Runs axe on the rendered page and returns the violations as short lines, so a test can
 * expect an empty list and a failure prints what is wrong.
 *
 * Colour contrast is left out: jsdom does not lay out or paint, so that rule cannot give a
 * real answer here. Contrast is checked in a browser instead.
 */
export async function a11yViolations(root: Element = document.body) {
  const results = await axe(root, { rules: { "color-contrast": { enabled: false } } });
  return results.violations.map((violation) => `${violation.id}: ${violation.help}`);
}
