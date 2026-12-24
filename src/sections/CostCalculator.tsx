import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Range } from "@/components/Controls";
import { type Calc } from "@/lib/behaviour";
import { stop } from "@/lib/ui";

type Content = {
  title: string;
  lead: string;
  miss: {
    photo: string;
    alt: string;
    pos: string;
    title: string;
    icon: string;
    label: string;
    note: string;
  }[];
  title2: string;
  label: string;
  label2: string;
  label3: string;
  text: string;
  text2: string;
  note: string;
};

export function CostCalculator({ c, calc }: { c: Content; calc: Calc }) {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <div className="two">
          <h2>{c.title}</h2>
          <p className="lead">{c.lead}</p>
        </div>
        <div className="miss">
          {c.miss.map((item, i) => (
            <figure key={i}>
              <Photo
                name={item.photo}
                alt={item.alt}
                sizes="(max-width: 640px) 120vw, (max-width: 1100px) 70vw, 740px"
                style={{ objectPosition: item.pos }}
              />
              <h3>{item.title}</h3>
              <figcaption className="mc">
                <span className="chip peach">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="calc">
          <form onSubmit={stop}>
            <h3>{c.title2}</h3>
            <Range label={c.label} {...calc.row(0)} />
            <Range label={c.label2} {...calc.row(1)} />
            <Range label={c.label3} {...calc.row(2)} />
          </form>
          <div className="res">
            <p>{c.text}</p>
            <div className="big1">{calc.big}</div>
            <p>
              {c.text2}
              <span>{calc.line}</span>
            </p>
            <small>{c.note}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
