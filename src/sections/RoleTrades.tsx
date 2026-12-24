import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { roleTrades as s } from "@/content/shared";
import { useRail } from "@/lib/behaviour";
import { cx, oneLine } from "@/lib/ui";

type Content = {
  tag: string;
  title: string;
  lead: string;
  rail: {
    photo: string;
    pos: string;
    title: string;
    text: string;
    kind2?: string;
    text2: string;
    kind?: string;
  }[];
};

export function RoleTrades({ c }: { c: Content }) {
  const rail = useRail<HTMLUListElement>();
  return (
    <section className="sec" id="trades" style={{ overflow: "hidden" }}>
      <div className="wrap">
        <div className="rowh">
          <div>
            <span className="tag">
              <span className="chip sky">
                <Icon name="storefront" />
              </span>
              {c.tag}
            </span>
            <h2>{c.title}</h2>
            <p className="lead" style={{ maxWidth: 600 }}>
              {c.lead}
            </p>
          </div>
          <div className="arrows">
            <button type="button" aria-label={s.aria} onClick={rail.back}>
              <Icon name="arrow-right-b" />
            </button>
            <button type="button" aria-label={s.aria2} onClick={rail.next}>
              <Icon name="arrow-right-b" />
            </button>
          </div>
        </div>
      </div>
      <ul className="rail" ref={rail.ref} aria-label={oneLine(c.title)} tabIndex={0}>
        {c.rail.map((item, i) => (
          <li key={i}>
            <Photo
              name={item.photo}
              alt=""
              sizes="(max-width: 640px) 215vw, (max-width: 1100px) 120vw, 960px"
              style={{ objectPosition: item.pos }}
            />
            <h3>{item.title}</h3>
            <p className={cx("bub", item.kind)}>{item.text}</p>
            <p className={cx("bub", item.kind2)}>{item.text2}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
