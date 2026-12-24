import { footer as c } from "@/content/nav";
import { site } from "@/content/site";
import { setMotion, useStill } from "@/lib/behaviour";
import { isOn } from "@/lib/modules";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SiteLink } from "./SiteLink";

/** Stops everything that moves by itself, everywhere on the site. */
function MotionSwitch() {
  const still = useStill();
  return (
    <button type="button" className="mo0" onClick={() => setMotion(still)}>
      <Icon name={still ? "play-f" : "pause"} />
      {still ? c.motion.play : c.motion.pause}
    </button>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="cols">
          <div>
            <Logo alt={site.brand.name} />
            <p className="mut">{site.brand.tagline}</p>
            <div className="soc">
              {c.social.map((item) => (
                <a key={item.name} href={item.href || undefined} aria-label={item.name} role="link">
                  <Icon name={item.icon} />
                </a>
              ))}
            </div>
            <div className="apps">
              <b>{c.app.title}</b>
              {c.app.stores.map((store) => (
                <a key={store.label} href={store.href || undefined}>
                  <Icon name={store.icon} />
                  <span>
                    <small>{store.note}</small>
                    {store.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
          {c.columns.map((column) => (
            <div key={column.title} className={column.wide ? "pf" : undefined}>
              <h2>{column.title}</h2>
              <ul>
                {column.links
                  .filter((link) => isOn(link.to))
                  .map((link) => (
                    <li key={link.label}>
                      <SiteLink to={link.to} hash={link.hash}>
                        {link.label}
                      </SiteLink>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        {site.maker.on && (
          <div className="mk">
            <p>
              <b>{c.maker.title}</b> {c.maker.text}
            </p>
            {c.maker.links.map((link) => (
              <a key={link.label} href={link.href} aria-label={`${link.name} ${link.label}`}>
                <Icon name={link.icon} />
                {link.label}
              </a>
            ))}
          </div>
        )}
        <div className="bt">
          {c.notes.map((note) => (
            <span key={note}>{note}</span>
          ))}
          <MotionSwitch />
        </div>
      </div>
    </footer>
  );
}
