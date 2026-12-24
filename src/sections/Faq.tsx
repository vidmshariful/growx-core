import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { faq as s } from "@/content/shared";
import { lines } from "@/lib/ui";

type Content = {
  title: string;
  photo: string;
  pos: string;
  label: string;
  text: string;
  to: string;
  button: string;
  questions: { open?: boolean; icon: string; question: string; text: string }[];
};

export function Faq({ c, paddingTop }: { c: Content; paddingTop?: string }) {
  return (
    <section className="sec" id="faq" style={{ paddingTop: paddingTop }}>
      <div className="wrap faq">
        <div className="l">
          <span className="tag">
            <span className="chip sky">
              <Icon name="question" />
            </span>
            {s.tag}
          </span>
          <h2>{lines(c.title)}</h2>
          <div className="help">
            <Photo
              name={c.photo}
              alt=""
              sizes="99px"
              className="face"
              style={{ objectPosition: c.pos }}
            />
            <div>
              <b>{c.label}</b>
              <p>{c.text}</p>
              <SiteLink className="btn b3" to={c.to}>
                {c.button}
                <Icon name="arrow-right-b" />
              </SiteLink>
            </div>
          </div>
        </div>
        <div className="acc">
          {c.questions.map((item, i) => (
            <details key={i} open={item.open}>
              <summary>
                <Icon name={item.icon} />
                {item.question}
                <Icon name="plus-b" />
              </summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
