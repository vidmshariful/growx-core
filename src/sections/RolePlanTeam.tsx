import { Icon } from "@/components/Icon";
import { rolePlanTeam as s } from "@/content/shared";
import { cx } from "@/lib/ui";

type Content = {
  tone: string;
  title: string;
  lead: string;
  todo: { icon: string; text: string }[];
  tone2: string;
  label: string;
  note: string;
  status: string;
  icon: string;
  term: string;
  items: string[];
  items2: { icon: string; term: string; detail: string }[];
  path: { time: string; title: string; text: string }[];
};

export function RolePlanTeam({ c }: { c: Content }) {
  return (
    <section className="sec" id="plan">
      <div className="wrap">
        <div className="rules">
          <div className="l">
            <span className="tag">
              <span className={cx("chip", c.tone)}>
                <Icon name="sliders-horizontal" />
              </span>
              {s.tag}
            </span>
            <h2>{c.title}</h2>
            <p className="lead">{c.lead}</p>
            <ul className="todo">
              {c.todo.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="sheet">
            <header>
              <span className={cx("chip", c.tone2)}>
                <Icon name="clipboard-text" />
              </span>
              <span>
                <b>{c.label}</b>
                <small>{c.note}</small>
              </span>
              <span className="ok">{c.status}</span>
            </header>
            <dl>
              <div>
                <dt>
                  <Icon name={c.icon} />
                  {c.term}
                </dt>
                <dd>
                  {c.items.map((item, i) => (
                    <i key={i} className="b">
                      {item}
                    </i>
                  ))}
                </dd>
              </div>
              {c.items2.map((item, i) => (
                <div key={i}>
                  <dt>
                    <Icon name={item.icon} />
                    {item.term}
                  </dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ol className="path">
          {c.path.map((item, i) => (
            <li key={i}>
              <time>{item.time}</time>
              <h3>{item.title}</h3>
              <p className="mut">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
