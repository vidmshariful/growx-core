import { Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { ownerStory as s } from "@/content/shared";
import { cx } from "@/lib/ui";

type Content = {
  photo: string;
  pos: string;
  quote: string;
  text: string[];
  items: { term: string; detail: string }[];
  kind?: string;
};

export function OwnerStory({ c, paddingTop }: { c: Content; paddingTop?: string }) {
  return (
    <section className="sec" id="story" style={{ paddingTop: paddingTop }}>
      <div className="wrap">
        <div className={cx("cx-case", c.kind)}>
          <Photo
            name={c.photo}
            alt=""
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 95vw, 900px"
            style={{ objectPosition: c.pos }}
          />
          <div>
            <Stars n={5} label={s.label} />
            <blockquote>{c.quote}</blockquote>
            <p className="by">
              <b>{c.text[0]}</b>
              {c.text[1]}
            </p>
            <dl>
              {c.items.map((item, i) => (
                <div key={i}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
