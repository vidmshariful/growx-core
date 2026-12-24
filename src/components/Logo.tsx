import type { CSSProperties } from "react";
import { logos } from "@/content/logo";
import { appLogos } from "@/content/photos.gen";

type Props = { className?: string; style?: CSSProperties; alt: string };

/** The brand's own logo. */
export function Logo({ kind = "logo", ...rest }: Props & { kind?: string }) {
  return <img {...logos[kind as keyof typeof logos]} {...rest} />;
}

/** The logo of an app we connect to. */
export function AppLogo({ name, ...rest }: Props & { name: string }) {
  const [width, height] = appLogos[name] ?? [32, 32];
  return (
    <img
      src={`/logos/${name}.svg`}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      {...rest}
    />
  );
}
