import { footer as c } from "@/content/nav";
import { site } from "@/content/site";
import { setMotion, useStill } from "@/lib/behaviour";
import { isOn } from "@/lib/modules";
import { BigName } from "./BigName";
import { Icon } from "./Icon";
import { Photo } from "./Photo";
import { SiteLink } from "./SiteLink";
import { Stars } from "./Stars";

/** Stops everything that moves by itself, everywhere on the site. */
function MotionSwitch() {
  const still = useStill();
  return (
    <button type="button" className="ft-mo" onClick={() => setMotion(still)}>
      <Icon name={still ? "play-f" : "pause"} />
      {still ? c.motion.play : c.motion.pause}
    </button>
  );
}

/** The app store buttons, and a small picture of the app. */
function GetTheApp() {
  const { title, stores, screen } = c.app;
  return (
    <div className="ft-get">
      <p>{title}</p>
      <div className="ft-apps">
        {stores.map((store) => (
          <a key={store.label} href={store.href || undefined}>
            <Icon name={store.icon} />
            <span>
              <small>{store.note}</small>
              {store.label}
            </span>
          </a>
        ))}
      </div>
      <div className="ft-dev" aria-hidden="true">
        <div>
          <i />
          <b>{screen.title}</b>
          {screen.rows.map((row) => (
            <p key={row.label}>
              <span className={row.tone}>
                <Icon name={row.icon} />
              </span>
              <span>
                {row.label}
                <small>{row.note}</small>
              </span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ft">
      <div className="ft-sky">
        <Photo name={c.photo} alt="" sizes="(max-width: 620px) 640px, 100vw" />
        {c.stars && <Stars className="ft-stars" />}
        <div className="ft-in">
          <BigName className="ft-name" />
          <div className="ft-card" data-ground>
            <div className="ft-main">
              <p className="ft-say">{site.brand.tagline}</p>
              <nav className="ft-links" aria-label={c.label}>
                {c.columns.map((column) => (
                  <div key={column.title}>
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
              </nav>
              <SiteLink to={c.call.to} hash={c.call.hash} className="ft-call">
                <Icon name={c.call.icon} />
                {c.call.label}
              </SiteLink>
              <div className="ft-soc">
                {c.social.map((item) => (
                  <a
                    key={item.name}
                    href={item.href || undefined}
                    aria-label={item.name}
                    role="link"
                  >
                    <Icon name={item.icon} />
                  </a>
                ))}
              </div>
            </div>
            <GetTheApp />
          </div>
          {site.maker.on && (
            <div className="ft-mk">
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
          <div className="ft-bt">
            {c.notes.map((note) => (
              <span key={note}>{note}</span>
            ))}
            <MotionSwitch />
          </div>
        </div>
      </div>
    </footer>
  );
}
