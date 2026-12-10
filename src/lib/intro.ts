/**
 * The intro loader plays on the first visit of a session. An inline script in
 * the root layout adds the `intro` class to <html> before first paint; the
 * loader removes it and fires this event when it is done.
 */
export const INTRO_DONE_EVENT = "intro:done";

/** Runs `start` now, or once the intro loader has finished. Returns a cleanup. */
export function afterIntro(start: () => void) {
  if (!document.documentElement.classList.contains("intro")) {
    start();
    return () => {};
  }
  window.addEventListener(INTRO_DONE_EVENT, start, { once: true });
  return () => window.removeEventListener(INTRO_DONE_EVENT, start);
}
