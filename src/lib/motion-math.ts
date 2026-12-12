/** The arithmetic behind the scroll effects, kept apart from the DOM so it can be tested. */

/** Room kept above a stacked card, so the fixed header does not cover its top edge. */
const HEADER_SPACE = 76;
const BOTTOM_GAP = 12;

/**
 * Where a stacked card sticks, in pixels from the top of the screen. A card taller than the screen gets
 * a negative offset: it scrolls until its last line is visible before it sticks, so the next card never
 * covers something that has not been readable yet.
 */
export function stickOffset(cardHeight: number, viewportHeight: number) {
  return Math.min(HEADER_SPACE, viewportHeight - cardHeight - BOTTOM_GAP);
}

/** How fast the skills rows run for a scroll speed in pixels per second: 1 at rest, 10 at most. */
export function marqueeRate(scrollVelocity: number) {
  return 1 + Math.min(9, Math.abs(scrollVelocity) / 260);
}

export const REST_WEIGHT = 500;
const MIN_WEIGHT = 200;
const MAX_WEIGHT = 900;
/** How far the pointer's pull reaches, as a share of the word's width. */
const REACH = 0.16;

/**
 * Font weights for letters whose centers sit at `centers` (0 to 1 across the word): bold near `pointer`,
 * thin away from it. `pull` fades the effect in, from 0 to 1.
 */
export function letterWeights(centers: number[], pointer: number, pull: number) {
  // A bell curve around the pointer; subtracting the mean keeps the word about the same width.
  const bell = centers.map((center) => Math.exp(-((center - pointer) ** 2) / (2 * REACH ** 2)));
  const mean = bell.reduce((sum, value) => sum + value, 0) / (bell.length || 1);
  return bell.map((value) => Math.max(MIN_WEIGHT, Math.min(MAX_WEIGHT, REST_WEIGHT + (value - mean) * 900 * pull)));
}
