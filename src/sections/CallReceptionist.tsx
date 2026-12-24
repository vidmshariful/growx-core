import { Icon } from "@/components/Icon";
import { callReceptionist as s } from "@/content/shared";
import { site } from "@/content/site";
import { times } from "@/lib/ui";

type Content = { title: string };

export function CallReceptionist({ c }: { c: Content }) {
  return (
    <section className="sec" id="call" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="callme">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="phone-incoming" />
              </span>
              {s.tag}
            </span>
            <h2>{c.title}</h2>
            <p>{s.text}</p>
            <a className="btn b2 num" href={site.contact.phoneHref}>
              <Icon name="phone-call" />
              {s.button}
            </a>
          </div>
          <div className="ask">
            <span className="wave" aria-hidden="true">
              {times(44, (i) => (
                <i key={i} />
              ))}
            </span>
            <b>{s.label}</b>
            <ul>
              {s.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
