import { useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect } from "react";
import { errorPage as c } from "@/content/widgets/error";
import { reportVibeError } from "@/lib/vibe-error-reporting";
import { Photo } from "./Photo";
import { SiteLink } from "./SiteLink";

/** Shown when a page breaks. The visitor can try again or go home. */
export function ErrorPage({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    console.error(error);
    reportVibeError(error, { boundary: "site" });
  }, [error]);
  const again = () => {
    void router.invalidate();
    reset();
  };
  return (
    <section className="hero">
      <div className="skybg">
        <Photo name="sky-hero" alt="" eager />
      </div>
      <div className="wrap copy">
        <h1>{c.title}</h1>
        <p className="lead">{c.lead}</p>
        <button type="button" className="btn b1" onClick={again}>
          {c.again}
        </button>
        <SiteLink className="btn b2" to="home">
          {c.home}
        </SiteLink>
      </div>
    </section>
  );
}
