import { useDrawing } from "@/lib/drawing";

const draw = async (canvas: HTMLCanvasElement, still: boolean, signal: AbortSignal) =>
  (await import("@/lib/stars")).stars(canvas, still, signal);

/** Stars that twinkle, drift and fall. A click on the sky around them makes the nearest ones fall. */
export function Stars({ className }: { className: string }) {
  return <canvas ref={useDrawing(draw)} className={className} aria-hidden="true" />;
}
