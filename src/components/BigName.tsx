import { useEffect, useRef } from "react";
import { logos } from "@/content/logo";
import { site } from "@/content/site";
import { useStill } from "@/lib/behaviour";
import { Logo } from "./Logo";

/** The brand's name in dots that make way for the pointer. It is drawn from the logo, so a new logo needs nothing here. */
export function BigName({ className }: { className: string }) {
  const box = useRef<HTMLDivElement>(null);
  const still = useStill();

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const leave = new AbortController();
    // The drawing part is only fetched by people who get this far down.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        import("@/lib/dots")
          .then(({ dots }) => dots(el, logos.logo.src, still, leave.signal))
          .catch(() => {});
      },
      { rootMargin: "600px" },
    );
    near.observe(el);
    return () => {
      near.disconnect();
      leave.abort();
    };
  }, [still]);

  return (
    <div
      ref={box}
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
