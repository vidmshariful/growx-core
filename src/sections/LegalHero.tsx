import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { legalHero as s } from "@/content/shared";
import { cx, lines } from "@/lib/ui";

type Content = {
  items: { to: string; ariacurrent?: string; icon: string; link: string }[];
  title: string;
  lead: string;
  text2: string;
  list: { tone: string; icon: string; label: string; text: string }[];
};

export function LegalHero({ c }: { c: Content }) {
  return (
    <section className="hero mhero lg-h" id="top">
      <div className="skybg">
        <Photo
          name={s.photo}
          alt=""
          sizes="(max-width: 640px) 380vw, (max-width: 1100px) 135vw, 1440px"
          eager
        />
      </div>
      <div className="wrap">
        <nav className="lg-n" aria-label={s.aria}>
          {c.items.map((item, i) => (
            <SiteLink key={i} to={item.to} aria-current={item.ariacurrent ? "page" : undefined}>
              <Icon name={item.icon} />
              {item.link}
            </SiteLink>
          ))}
        </nav>
        <div className="mh">
          <div>
            <h1>{lines(c.title)}</h1>
          </div>
          <div className="mh2">
            <p className="lead">{c.lead}</p>
            <p className="lg-m">
              <span>
                <Icon name="calendar-blank" />
                {s.text}
              </span>
              <span>
                <Icon name="clock" />
                {c.text2}
              </span>
            </p>
          </div>
        </div>
        <ul className="lg-c">
          {c.list.map((item, i) => (
            <li key={i}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <b>{item.label}</b>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
