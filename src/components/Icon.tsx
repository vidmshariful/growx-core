/** Icons live in two small files in public/icons, so they are fetched once and never weigh on the scripts. */
export function Icon({ name, className = "i" }: { name: string; className?: string }) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`/icons/site.svg#${name}`} />
    </svg>
  );
}

/** An icon inside a picture of the app. */
export function AppIcon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <span className="ic" style={{ width: size, height: size }}>
      <svg aria-hidden="true">
        <use href={`/icons/app.svg#${name}`} />
      </svg>
    </span>
  );
}

export function Stars({ n, label }: { n: number; label?: string }) {
  return (
    <span className="stars" role={label ? "img" : undefined} aria-label={label}>
      {Array.from({ length: n }, (_, i) => (
        <Icon key={i} name="star-f" />
      ))}
    </span>
  );
}

/** Yes or no in a comparison table. The word is read out, the sign is seen. A quiet "no" has no color. */
export function Tick({ yes, quiet, label }: { yes: boolean; quiet?: boolean; label: string }) {
  return (
    <span className={yes ? "y" : quiet ? "n0" : "n"}>
      <Icon name={yes ? "check-b" : quiet ? "minus-b" : "x-b"} />
      <span className="sr">{label}</span>
    </span>
  );
}
