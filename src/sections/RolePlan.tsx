import { Icon } from "@/components/Icon";
import { rolePlan as s } from "@/content/shared";
import { cx } from "@/lib/ui";

type Content = {
  tone: string;
  title: string;
  lead: string;
  todo: { icon: string; text: string }[];
  tone2: string;
  label: string;
  icon: string;
  detail: string;
  items: { icon: string; term: string; items: { mark: string; kind?: string }[] }[];
  icon2: string;
  term2: string;
  detail2: string;
  icon3: string;
  items2: string[];
  path: { time: string; title: string; text: string }[];
};

export function RolePlan({ c }: { c: Content }) {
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
                <small>{s.note}</small>
              </span>
              <span className="ok">{s.status}</span>
            </header>
            <dl>
              <div>
                <dt>
                  <Icon name={c.icon} />
                  {s.term}
                </dt>
                <dd>{c.detail}</dd>
              </div>
              {c.items.map((item, i) => (
                <div key={i}>
                  <dt>
                    <Icon name={item.icon} />
                    {item.term}
                  </dt>
                  <dd>
                    {item.items.map((sub, j) => (
                      <i key={j} className={sub.kind}>
                        {sub.mark}
                      </i>
                    ))}
                  </dd>
                </div>
              ))}
              <div>
                <dt>
                  <Icon name={c.icon2} />
                  {c.term2}
                </dt>
                <dd>{c.detail2}</dd>
              </div>
              <div>
                <dt>
                  <Icon name={c.icon3} />
                  {s.term3}
                </dt>
                <dd>
                  {c.items2.map((item, i) => (
                    <i key={i} className="p">
                      {item}
                    </i>
                  ))}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="prohibit" />
                  {s.term4}
                </dt>
                <dd>{s.detail3}</dd>
              </div>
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
