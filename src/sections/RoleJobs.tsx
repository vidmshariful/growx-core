import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Shown } from "@/components/Controls";
import { roleJobs as s } from "@/content/shared";
import { usePick } from "@/lib/behaviour";
import { cx } from "@/lib/ui";

type Content = {
  tone: string;
  title: string;
  lead: string;
  buttons: { tone: string; icon: string; label: string; note: string }[];
  screens: string[];
};

export function RoleJobs({ c, screens }: { c: Content; screens: Record<string, ComponentType> }) {
  const job = usePick();
  return (
    <section className="sec does" id="what">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className={cx("chip", c.tone)}>
              <Icon name="list-checks" />
            </span>
            {s.tag}
          </span>
          <h2>{c.title}</h2>
          <p className="lead">{c.lead}</p>
        </div>
        <div className="jobs">
          {c.buttons.map((item, i) => (
            <button key={i} type="button" aria-pressed={job.is(i)} onClick={job.pick(i)}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <b>{item.label}</b>
              <small>{item.note}</small>
            </button>
          ))}
        </div>
        <div className="bezel shots">
          {c.screens.map((item, i) => (
            <div key={i} className={job.show(i)}>
              <div className="scale">
                <Shown screen={screens[item]} />
              </div>
            </div>
          ))}
        </div>
        <p className="under">{s.caption}</p>
      </div>
    </section>
  );
}
