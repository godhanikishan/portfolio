import { REST, type Frames } from "./frames";

/** What an input needs from the portrait: where the head is heading, and a way to change that. */
export type Turn = {
  /** Where the head is heading, from 0 (far left) to 1 (far right). */
  target: () => number;
  /** Sends the head somewhere; values outside 0 to 1 are clamped. */
  turnTo: (value: number) => void;
  /** Whether the portrait is on screen right now. */
  isVisible: () => boolean;
};

type Input = {
  /** Removes every listener and timer. */
  stop: () => void;
  /** Called each time the portrait scrolls into view. */
  onVisible: () => void;
};

/**
 * Mouse: the head follows the pointer across the window. Every frame is fetched once the pointer
 * first moves, or shortly after load, and only while the portrait is on screen. With data-saver on,
 * only a pointer move fetches them.
 */
export function followMouse(turn: Turn, frames: Frames, saveData: boolean): Input {
  let started = false;
  const loadAll = () => {
    if (started) return;
    started = true;
    frames.loadEvery(1);
  };

  let waited = false;
  const preload = () => {
    if (waited && turn.isVisible() && !saveData) loadAll();
  };
  const timer = window.setTimeout(() => {
    waited = true;
    preload();
  }, 2500);

  const onMove = (event: PointerEvent) => {
    if (turn.isVisible()) loadAll();
    turn.turnTo(event.clientX / window.innerWidth);
  };
  const onLeave = () => turn.turnTo(REST);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);

  return {
    onVisible: preload,
    stop() {
      window.clearTimeout(timer);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    },
  };
}

/**
 * Touch: a sideways drag on `zone` turns the head, and so does scrolling the hero away. Until either
 * happens, the head looks to the side once as a hint. A drag that starts vertically is left to the page,
 * so scrolling still works. Only every third frame is fetched, after a short wait so they do not compete
 * with the first screen on a slow connection.
 */
export function followTouch(turn: Turn, frames: Frames, saveData: boolean, zone: HTMLElement): Input {
  let started = false;
  const loadSome = () => {
    if (started) return;
    started = true;
    frames.loadEvery(3);
  };
  const frameTimer = window.setTimeout(() => {
    if (!saveData) loadSome();
  }, 2000);

  let startX = 0;
  let startY = 0;
  let startAt = REST;
  let dragging: "no" | "maybe" | "yes" = "no";
  let used = false;

  const onDown = (event: PointerEvent) => {
    startX = event.clientX;
    startY = event.clientY;
    startAt = turn.target();
    dragging = "maybe";
    loadSome();
  };
  const onMove = (event: PointerEvent) => {
    if (dragging === "no") return;
    const dx = event.clientX - startX;
    const dy = event.clientY - startY;
    if (dragging === "maybe") {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      dragging = Math.abs(dx) > Math.abs(dy) ? "yes" : "no";
      if (dragging === "no") return;
    }
    used = true;
    turn.turnTo(startAt + dx / (zone.clientWidth * 0.7));
  };
  const onEnd = () => {
    dragging = "no";
  };
  zone.addEventListener("pointerdown", onDown, { passive: true });
  zone.addEventListener("pointermove", onMove, { passive: true });
  zone.addEventListener("pointerup", onEnd);
  zone.addEventListener("pointercancel", onEnd);

  // As the hero scrolls away the head turns to the left, and back again on the way up.
  const onScroll = () => {
    if (dragging === "yes" || !turn.isVisible()) return;
    const progress = Math.min(1, Math.max(0, window.scrollY / (zone.clientHeight * 0.85)));
    if (progress > 0.02) {
      used = true;
      // Scrolling past is not asking for the portrait: with data-saver on, only a drag fetches the frames.
      if (!saveData) loadSome();
    }
    if (used) turn.turnTo(REST * (1 - progress));
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  // The hint: look left once, then come back, unless the visitor has already dragged or scrolled.
  let hintBack = 0;
  const hint = window.setTimeout(() => {
    if (used || saveData) return;
    turn.turnTo(0.2);
    hintBack = window.setTimeout(() => {
      if (!used) turn.turnTo(REST);
    }, 1400);
  }, 3200);

  return {
    onVisible() {},
    stop() {
      window.clearTimeout(frameTimer);
      window.clearTimeout(hint);
      window.clearTimeout(hintBack);
      window.removeEventListener("scroll", onScroll);
      zone.removeEventListener("pointerdown", onDown);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerup", onEnd);
      zone.removeEventListener("pointercancel", onEnd);
    },
  };
}
