import { Link } from "@tanstack/react-router";
import type { CSSProperties, MouseEventHandler, ReactNode } from "react";
import { isOn, pagePath } from "@/lib/modules";

type Props = {
  /** The page's id, never its address. */
  to: string;
  /** A place on that page. */
  hash?: string | undefined;
  className?: string | undefined;
  style?: CSSProperties;
  onClick?: MouseEventHandler;
  "aria-label"?: string;
  "aria-current"?: "page" | undefined;
  children: ReactNode;
};

/** A link to a page by its id. If that page is switched off, the words stay and the link goes. */
export function SiteLink({ to, hash, children, ...rest }: Props) {
  if (!isOn(to))
    return (
      <a className={rest.className} style={rest.style}>
        {children}
      </a>
    );
  return (
    <Link
      to={pagePath(to)}
      {...(hash && { hash })}
      activeProps={{}}
      activeOptions={{ exact: true, includeHash: true }}
      {...rest}
    >
      {children}
    </Link>
  );
}
