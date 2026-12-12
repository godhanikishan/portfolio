import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { type Frames, REST } from "../frames";
import { followTouch, type Turn } from "../inputs";

const ZONE_WIDTH = 400;
const ZONE_HEIGHT = 400;

function setup({ saveData = false } = {}) {
  const zone = document.createElement("div");
  Object.defineProperties(zone, { clientWidth: { value: ZONE_WIDTH }, clientHeight: { value: ZONE_HEIGHT } });

  let target = REST;
  const turn: Turn = {
    target: () => target,
    turnTo: (value) => {
      target = value;
    },
    isVisible: () => true,
  };
  const loadEvery = vi.fn();
  const frames: Frames = { load: vi.fn(), loadEvery, image: () => undefined, isLoaded: () => false };
  const input = followTouch(turn, frames, saveData, zone);

  const pointer = (type: string, clientX: number, clientY: number) =>
    zone.dispatchEvent(new MouseEvent(type, { clientX, clientY }));
  const scrollTo = (y: number) => {
    vi.stubGlobal("scrollY", y);
    window.dispatchEvent(new Event("scroll"));
  };
  return { input, loadEvery, pointer, scrollTo, target: () => target };
}

describe("followTouch", () => {
  let stop = () => {};

  const start = (options?: { saveData?: boolean }) => {
    const touch = setup(options);
    stop = touch.input.stop;
    return touch;
  };

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("scrollY", 0);
  });

  afterEach(() => stop());

  it("turns the head with a sideways drag", () => {
    const { pointer, target } = start();
    pointer("pointerdown", 200, 100);
    pointer("pointermove", 100, 105);
    expect(target()).toBeLessThan(REST);
  });

  it("leaves a vertical drag to the page", () => {
    const { pointer, target } = start();
    pointer("pointerdown", 200, 100);
    pointer("pointermove", 205, 160);
    pointer("pointermove", 100, 200);
    expect(target()).toBe(REST);
  });

  it("turns the head as the hero scrolls away, and back on the way up", () => {
    const { scrollTo, target } = start();
    scrollTo(ZONE_HEIGHT);
    expect(target()).toBe(0);
    scrollTo(0);
    expect(target()).toBe(REST);
  });

  it("looks to the side once as a hint, then returns", () => {
    const { target } = start();
    vi.advanceTimersByTime(3300);
    expect(target()).toBeLessThan(REST);
    vi.advanceTimersByTime(1500);
    expect(target()).toBe(REST);
  });

  it("skips the hint once the visitor has scrolled", () => {
    const { scrollTo, target } = start();
    scrollTo(ZONE_HEIGHT);
    vi.advanceTimersByTime(3300);
    expect(target()).toBe(0);
  });

  it("with data-saver on, fetches frames for a touch but not for time passing or a scroll", () => {
    const { loadEvery, pointer, scrollTo } = start({ saveData: true });
    vi.advanceTimersByTime(5000);
    scrollTo(ZONE_HEIGHT);
    expect(loadEvery).not.toHaveBeenCalled();
    pointer("pointerdown", 200, 100);
    expect(loadEvery).toHaveBeenCalledOnce();
  });

  it("stops listening when it is torn down", () => {
    const { input, scrollTo, target } = start();
    input.stop();
    scrollTo(ZONE_HEIGHT);
    vi.advanceTimersByTime(5000);
    expect(target()).toBe(REST);
  });
});
