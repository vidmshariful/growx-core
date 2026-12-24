import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from "react";
import { header as c, menus, topLinks } from "@/content/nav";
import { site } from "@/content/site";
import { isOn } from "@/lib/modules";
import { cx } from "@/lib/ui";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { Photo } from "./Photo";
import { SiteLink } from "./SiteLink";

const CLOSED = -1;

/**
 * The menu. Panels open on hover, on click and with the keyboard; Escape, a click elsewhere or a chosen
 * link closes them.
 */
export function Header() {
  const box = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState(CLOSED);
  /** After a link is chosen the panel stays shut, even though the pointer is still over it. */
  const [chosen, setChosen] = useState(false);

  const close = () => {
    setOpen(false);
    setPanel(CLOSED);
  };

  useEffect(() => {
    if (!open && panel === CLOSED) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open, panel]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") close();
  };
  const onBlur = (event: FocusEvent) => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  };
  const choose = () => {
    close();
    setChosen(true);
  };

  return (
    <header
      ref={box}
      className={cx("nav", open && "open", chosen && "chosen")}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onPointerLeave={() => setChosen(false)}
    >
      <SiteLink className="logo" to="home" aria-label={c.home} onClick={choose}>
        <Logo alt="" />
      </SiteLink>
      <nav aria-label={c.nav} id="menu">
        <ul>
          {menus.map((menu, i) => (
            <li key={menu.label}>
              <button
                type="button"
                className="top"
                aria-expanded={panel === i}
                aria-controls={`menu-${i}`}
                onClick={() => {
                  setChosen(false);
                  setPanel(panel === i ? CLOSED : i);
                }}
              >
                {menu.label} <Icon name="caret-down-b" />
              </button>
              <div className={cx("mega", menu.wide && "big")} id={`menu-${i}`}>
                <div className="in">
                  {menu.first && isOn(menu.first.to) && (
                    <SiteLink className="ak-m" to={menu.first.to} onClick={choose}>
                      <span className={cx("chip", menu.first.tone)}>
                        <Icon name={menu.first.icon} />
                      </span>
                      <span>
                        {menu.first.label}
                        <small>{menu.first.note}</small>
                      </span>
                      <span className="ex" aria-hidden="true">
                        <Icon name="sparkle-f" />
                        {menu.first.example}
                      </span>
                    </SiteLink>
                  )}
                  <div className="grid">
                    {menu.links
                      .filter((link) => isOn(link.to))
                      .map((link) => (
                        <SiteLink key={link.label} to={link.to} hash={link.hash} onClick={choose}>
                          <span className={cx("chip", link.tone)}>
                            <Icon name={link.icon} />
                          </span>
                          <span>
                            {link.label}
                            <small>{link.note}</small>
                          </span>
                        </SiteLink>
                      ))}
                  </div>
                  <SiteLink className="side" to={menu.side.to} onClick={choose}>
                    <Photo
                      name={menu.side.photo}
                      alt=""
                      sizes="350px"
                      style={{ objectPosition: menu.side.pos }}
                    />
                    <span>{menu.side.text}</span>
                  </SiteLink>
                  {menu.last && (
                    <SiteLink
                      className="cp-m"
                      to={menu.last.to}
                      hash={menu.last.hash}
                      onClick={choose}
                    >
                      <Icon name={menu.last.icon} />
                      <span>
                        {menu.last.text} <b>{menu.last.label}</b>
                      </span>
                      <Icon name="arrow-right-b" />
                    </SiteLink>
                  )}
                </div>
              </div>
            </li>
          ))}
          {topLinks.map((link) => (
            <li key={link.label}>
              <SiteLink className="top" to={link.to} hash={link.hash} onClick={choose}>
                {link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </nav>
      <a className="login" href={site.urls.app}>
        {c.login}
      </a>
      <SiteLink className="btn b1 bs" to="demo" onClick={choose}>
        {c.button}
      </SiteLink>
      <button
        className="burger"
        type="button"
        aria-label={c.menu}
        aria-expanded={open}
        aria-controls="menu"
        onClick={() => {
          setOpen(!open);
          setPanel(CLOSED);
        }}
      >
        <Icon name="list-b" />
      </button>
    </header>
  );
}
