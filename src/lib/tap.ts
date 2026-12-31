import { useRef, type TouchEvent } from "react";

/* Buttons inside a full-screen viewer that blocks touch scrolling: iPhones drop the click there when the finger moves
   even a little, so the button acts as the finger lifts. The click stays for mouse and keyboard. */
export function useTap() {
  const from = useRef<{ x: number; y: number } | null>(null);
  return (fn: () => void) => ({
    onClick: fn,
    onTouchStart: (e: TouchEvent) => {
      from.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    onTouchCancel: () => {
      from.current = null;
    },
    onTouchEnd: (e: TouchEvent) => {
      const a = from.current;
      const t = e.changedTouches[0];
      from.current = null;
      if (!a || !t || Math.hypot(t.clientX - a.x, t.clientY - a.y) > 24) return;
      if (e.cancelable) e.preventDefault(); // the click that would follow must not count twice
      fn();
    },
  });
}

/* distance of a viewer's controls from the bottom: on touch screens clear of the edge where Safari takes taps for its toolbar */
export const controlsBottom = (px: number) =>
  typeof window !== "undefined" && window.matchMedia("(hover: none)").matches ? 56 : px;
