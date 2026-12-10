import { pickFrames, type Frames } from "./frames";

export type Renderer = NonNullable<ReturnType<typeof createRenderer>>;

/** Draws frames to the canvas. `onFirstPaint` runs once the canvas shows a frame for the first time. */
export function createRenderer(canvas: HTMLCanvasElement, frames: Frames, onFirstPaint: () => void) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let drawn = "";
  let painted = false;

  return {
    /**
     * Gives the canvas as many pixels as it is shown at (times the screen's pixel ratio, at most 2),
     * not the full size of a frame: on a phone that is a few hundred pixels wide, not 1600.
     * Returns true when the size changed and the frame must be drawn again.
     */
    resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      if (canvas.width === width && canvas.height === height) return false;
      canvas.width = width;
      canvas.height = height;
      drawn = "";
      return true;
    },

    /** Draws the frame for a position from 0 to FRAME_COUNT - 1, cross-fading between two frames when it falls between them. */
    draw(position: number) {
      const pick = pickFrames(position, frames.isLoaded);
      if (!pick) return;
      const key = `${pick.first}:${pick.second}:${Math.round(pick.mix * 48)}`;
      if (key === drawn) return;
      drawn = key;

      const first = frames.image(pick.first);
      const second = pick.second >= 0 ? frames.image(pick.second) : undefined;
      if (!first) return;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      ctx.drawImage(first, 0, 0, width, height);
      if (second && pick.mix > 0.02) {
        ctx.globalAlpha = pick.mix;
        ctx.drawImage(second, 0, 0, width, height);
        ctx.globalAlpha = 1;
      }
      if (!painted) {
        painted = true;
        onFirstPaint();
      }
    },
  };
}
