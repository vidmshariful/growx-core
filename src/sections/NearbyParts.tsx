import { Icon } from "@/components/Icon";
import { SiteLink } from "@/components/SiteLink";
import { nearbyParts as s } from "@/content/shared";
import { cx, lines } from "@/lib/ui";

type Content = {
  title: string;
  /** Only when the usual line does not fit. */
  lead?: string;
  list: {
    to: string;
    tone: string;
    icon: string;
    label: string;
    note: string;
    link: string;
    kind?: string;
  }[];
};

export function NearbyParts({ c }: { c: Content }) {
  return (
    <section className="sec" id="near" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="two cx-nh">
          <h2>{lines(c.title)}</h2>
          <p className="lead">{c.lead ?? s.lead}</p>
        </div>
        <ul className="cx-near">
          {c.list.map((item, i) => (
            <li key={i}>
              <SiteLink to={item.to} className={item.kind}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <b>{item.label}</b>
                <small>{item.note}</small>
                <span className="go">
                  {item.link}
                  <Icon name="arrow-right-b" />
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
