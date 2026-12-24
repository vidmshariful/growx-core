import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { roleTeam as s } from "@/content/shared";
import { cx } from "@/lib/ui";

type Content = {
  title: string;
  text: string;
  note: string;
  text3: string;
  text4: string;
  list: { to: string; tone: string; icon: string; label: string; note: string }[];
};

export function RoleTeam({ c }: { c: Content }) {
  return (
    <section className="sec" id="team" style={{ paddingTop: 0 }}>
      <div className="wrap duo">
        <div className="inpl">
          <Photo
            name={s.photo}
            alt=""
            sizes="(max-width: 640px) 165vw, (max-width: 1100px) 95vw, 620px"
          />
          <h3>{c.title}</h3>
          <div>
            <div className="pr">
              {c.text}
              <small>{c.note}</small>
            </div>
            <p>{s.text2}</p>
            <p>{c.text3}</p>
          </div>
          <SiteLink className="btn b2" to="home">
            {s.button}
            <Icon name="arrow-right-b" />
          </SiteLink>
        </div>
        <div className="mates">
          <div>
            <h3>{s.title2}</h3>
            <p className="mut">{c.text4}</p>
          </div>
          <ul>
            {c.list.map((item, i) => (
              <li key={i}>
                <SiteLink to={item.to}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
