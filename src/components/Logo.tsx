import type { CSSProperties } from "react";
import { appLogos } from "@/content/photos.gen";

type Props = { className?: string; style?: CSSProperties; alt: string };

const kinds = {
  logo: { src: "/brand/logo.svg", width: 138, height: 32 },
  "logo-white": { src: "/brand/logo-white.svg", width: 138, height: 32 },
  mark: { src: "/brand/mark.svg", width: 33, height: 32 },
};

/** The brand's own logo. */
export function Logo({ kind = "logo", ...rest }: Props & { kind?: string }) {
  return <img {...kinds[kind as keyof typeof kinds]} {...rest} />;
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
