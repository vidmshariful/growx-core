import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { ownerReviews as s } from "@/content/shared";
import { cx, lines } from "@/lib/ui";

type Content = {
  title: string;
  items: { text: string; photo: string; label: string; note: string; kind?: string }[];
  photo: string;
  pos: string;
  text: string;
  label3: string;
  note: string;
};

export function OwnerReviews({ c, paddingTop }: { c: Content; paddingTop?: string }) {
  return (
    <section className="sec" id="reviews" style={{ paddingTop: paddingTop }}>
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="star" />
            </span>
            {s.tag}
          </span>
          <h2>{lines(c.title)}</h2>
        </div>
        <div className="q3">
          {c.items.map((item, i) => (
            <figure key={i} className={cx("q", item.kind)}>
              <Stars n={5} label={s.label} />
              <blockquote>
                <p>{item.text}</p>
              </blockquote>
              <footer>
                <Photo name={item.photo} alt="" sizes="46px" className="face" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </footer>
            </figure>
          ))}
          <figure className="q im">
            <Photo
              name={c.photo}
              alt=""
              sizes="(max-width: 640px) 150vw, (max-width: 1100px) 95vw, 580px"
              style={{ objectPosition: c.pos }}
            />
            <div>
              <Stars n={5} label={s.label2} />
              <blockquote>
                <p>{c.text}</p>
              </blockquote>
              <footer>
                <span>
                  <b>{c.label3}</b>
                  <small>{c.note}</small>
                </span>
              </footer>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
