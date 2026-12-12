import { describe, expect, it } from "vitest";
import { pickFrames } from "../frames";

const loaded =
  (...indexes: number[]) =>
  (index: number) =>
    indexes.includes(index);

describe("pickFrames", () => {
  it("returns nothing while no frame has loaded", () => {
    expect(pickFrames(5, loaded(), 10)).toBeNull();
  });

  it("shows a frame as it is when the position lands on it", () => {
    expect(pickFrames(4, loaded(3, 4, 5), 10)).toEqual({ first: 4, second: 5, mix: 0 });
  });

  it("fades between neighbours for a position between two frames", () => {
    expect(pickFrames(4.25, loaded(4, 5), 10)).toEqual({ first: 4, second: 5, mix: 0.25 });
  });

  it("bridges a gap of frames that have not loaded yet", () => {
    // Only 0, 3 and 6 are in: position 4.5 sits half way between 3 and 6.
    expect(pickFrames(4.5, loaded(0, 3, 6), 10)).toEqual({ first: 3, second: 6, mix: 0.5 });
  });

  it("uses the only loaded frame when there is nothing on one side", () => {
    expect(pickFrames(8, loaded(2), 10)).toEqual({ first: 2, second: -1, mix: 0 });
    expect(pickFrames(1, loaded(6), 10)).toEqual({ first: 6, second: -1, mix: 0 });
  });

  it("clamps positions outside the sequence", () => {
    expect(pickFrames(-3, loaded(0, 1), 10)).toEqual({ first: 0, second: 1, mix: 0 });
    expect(pickFrames(99, loaded(8, 9), 10)).toEqual({ first: 9, second: -1, mix: 0 });
  });
});
