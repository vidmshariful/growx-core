import { useEffect, useRef } from "react";
import { useStill } from "./behaviour";

type Draw<T> = (box: T, still: boolean, signal: AbortSignal) => Promise<void>;

/**
 * Starts a drawing just before it comes into view, so nobody waits for it at the top of the page.
 * It ends when the visitor leaves, and starts again without movement when they pause the motion.
 */
export function useDrawing<T extends Element>(draw: Draw<T>) {
  const ref = useRef<T>(null);
  const still = useStill();
  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const leave = new AbortController();
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        // Without the drawing the page still works, so nothing needs to be said.
        draw(box, still, leave.signal).catch(() => {});
      },
      { rootMargin: "600px" },
    );
    near.observe(box);
    return () => {
      near.disconnect();
      leave.abort();
    };
  }, [draw, still]);
  return ref;
}
