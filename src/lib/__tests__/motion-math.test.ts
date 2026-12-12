import { describe, expect, it } from "vitest";
import { letterWeights, marqueeRate, REST_WEIGHT, stickOffset } from "../motion-math";

describe("stickOffset", () => {
  it("sticks a card that fits just under the header", () => {
    expect(stickOffset(500, 800)).toBe(76);
  });

  it("lets a card taller than the screen scroll to its last line first", () => {
    const offset = stickOffset(800, 640);
    expect(offset).toBeLessThan(0);
    // The card's bottom edge is on screen at the moment it sticks.
    expect(offset + 800).toBeLessThan(640);
  });
});

describe("marqueeRate", () => {
  it("runs at normal speed at rest", () => {
    expect(marqueeRate(0)).toBe(1);
  });

  it("speeds up the same way in both scroll directions, up to a limit", () => {
    expect(marqueeRate(-520)).toBe(marqueeRate(520));
    expect(marqueeRate(520)).toBe(3);
    expect(marqueeRate(100_000)).toBe(10);
  });
});

describe("letterWeights", () => {
  const centers = [0.1, 0.3, 0.5, 0.7, 0.9];

  it("leaves every letter at its resting weight without a pull", () => {
    expect(letterWeights(centers, 0.5, 0)).toEqual(centers.map(() => REST_WEIGHT));
  });

  it("makes the letter under the pointer the boldest and the far ones the thinnest", () => {
    const weights = letterWeights(centers, 0.1, 1);
    expect(Math.max(...weights)).toBe(weights[0]);
    expect(Math.min(...weights)).toBe(weights[4]);
  });

  it("stays inside the font's weight range", () => {
    for (const weight of letterWeights(centers, 0.1, 5)) {
      expect(weight).toBeGreaterThanOrEqual(200);
      expect(weight).toBeLessThanOrEqual(900);
    }
  });
});
