import { type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { MailForm } from "@/components/Controls";
import { demoCta as s } from "@/content/shared";
import { lines } from "@/lib/ui";

type Content = { title: string; lead: string };

export function DemoCta({ c, children }: { c: Content; children: ReactNode }) {
  return (
    <section id="demo" style={{ padding: "20px 0 0" }}>
      <div className="wrap cta">
        <div className="skybg">
          <Photo
            name={s.photo}
            alt=""
            sizes="(max-width: 640px) 415vw, (max-width: 1100px) 175vw, 1200px"
          />
        </div>
        <div className="t">
          <h2>{lines(c.title)}</h2>
          <p className="lead">{c.lead}</p>
          <MailForm placeholder={s.placeholder} button={s.button} />
          <ul>
            {s.list.map((item, i) => (
              <li key={i} className="ck">
                <Icon name="check-circle" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        {children}
      </div>
    </section>
  );
}
