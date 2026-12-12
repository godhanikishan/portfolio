import { twoDigits } from "@/lib/format";

/** Frames of the head turning from left (00) to right, in public/turn. */
export const FRAME_COUNT = 60;
export const FRAME_WIDTH = 1600;
export const FRAME_HEIGHT = 1242;
/** Where the head rests when the pointer is away, from 0 (far left) to 1 (far right): turned slightly to the right. */
export const REST = 0.62;
export const REST_FRAME = Math.round(REST * (FRAME_COUNT - 1));

/** Full-size frames, and a half-size set for small or touch screens (public/turn-sm). */
export const frameSrc = (index: number, small = false) => `/${small ? "turn-sm" : "turn"}/${twoDigits(index)}.webp`;

export type FramePick = {
  /** The loaded frame at or before the position (or the first loaded one after it). */
  first: number;
  /** The next loaded frame after the position, or -1 when there is none. */
  second: number;
  /** How far to fade from the first to the second, from 0 to 1. */
  mix: number;
};

/**
 * Which frames to show for a position that falls between frames. Frames that have not loaded yet
 * are skipped, and the gap is bridged by fading between the nearest loaded ones on each side.
 * Returns null while nothing has loaded.
 */
export function pickFrames(
  position: number,
  isLoaded: (index: number) => boolean,
  count = FRAME_COUNT,
): FramePick | null {
  const p = Math.max(0, Math.min(count - 1, position));
  let before = -1;
  let after = -1;
  for (let i = Math.floor(p); i >= 0; i--) {
    if (isLoaded(i)) {
      before = i;
      break;
    }
  }
  for (let i = Math.floor(p) + 1; i < count; i++) {
    if (isLoaded(i)) {
      after = i;
      break;
    }
  }
  if (before < 0) {
    before = after;
    after = -1;
  }
  if (before < 0) return null;
  return { first: before, second: after, mix: after < 0 ? 0 : (p - before) / (after - before) };
}

export type Frames = ReturnType<typeof createFrames>;

/** Downloads frames on request and remembers them. `onLoad` runs each time one arrives. */
export function createFrames(small: boolean, onLoad: () => void) {
  const images: (HTMLImageElement | undefined)[] = [];
  const load = (index: number) => {
    if (images[index]) return;
    const image = new window.Image();
    image.decoding = "async";
    image.onload = onLoad;
    image.src = frameSrc(index, small);
    images[index] = image;
  };
  return {
    load,
    /** Starts every `step`-th frame downloading: 1 for all of them. */
    loadEvery(step: number) {
      for (let i = 0; i < FRAME_COUNT; i += step) load(i);
    },
    image: (index: number) => images[index],
    isLoaded(index: number) {
      const image = images[index];
      return Boolean(image && image.complete && image.naturalWidth > 0);
    },
  };
}
