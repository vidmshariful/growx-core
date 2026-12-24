import { logos } from "@/content/logo";
import { site } from "@/content/site";
import { useDrawing } from "@/lib/drawing";
import { Logo } from "./Logo";

const draw = async (box: HTMLElement, still: boolean, signal: AbortSignal) =>
  (await import("@/lib/dots")).dots(box, logos.logo.src, still, signal);

/** The brand's name in dots that make way for the pointer. It is drawn from the logo, so a new logo needs nothing here. */
export function BigName({ className }: { className: string }) {
  const ref = useDrawing<HTMLDivElement>(draw);
  return (
    <div
      ref={ref}
      className={className}
      role="img"
      aria-label={site.brand.name}
      style={{ aspectRatio: `${logos.logo.width} / ${logos.logo.height}` }}
    >
      <canvas />
      <noscript>
        <Logo kind="logo-white" alt="" />
      </noscript>
    </div>
  );
}
