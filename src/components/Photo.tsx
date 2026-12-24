import type { CSSProperties } from "react";
import { photos } from "@/content/photos.gen";

type Props = {
  name: string;
  alt: string;
  /** How wide it is drawn, so a phone never downloads the desktop size. */
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  /** For pictures at the top of a page. */
  eager?: boolean;
  /** "high" for the one people see first, "low" for those waiting behind it. */
  priority?: "high" | "low";
};

export function Photo({ name, alt, sizes = "100vw", className, style, eager, priority }: Props) {
  const photo = photos[name];
  if (!photo) throw new Error(`No photo called ${name}`);
  const [width, height, widths] = photo;
  const file = (w: number) => `/photos/${name}-${w}.webp`;
  return (
    <img
      src={file(widths[widths.length - 1])}
      srcSet={widths.length > 1 ? widths.map((w) => `${file(w)} ${w}w`).join(", ") : undefined}
      sizes={widths.length > 1 ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={priority}
      decoding="async"
    />
  );
}
