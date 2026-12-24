import { Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Clip, PlayToggle } from "@/components/Controls";
import { ownerClip as s } from "@/content/shared";
import { useClip } from "@/lib/behaviour";

type Content = {
  tone: string;
  photo: string;
  quote: string;
  photo2: string;
  label2: string;
  note: string;
};

export function OwnerClip({ c }: { c: Content }) {
  const clip = useClip();
  return (
    <section className={c.tone}>
      <div className="wrap">
        <div className="say1">
          <Clip name={c.photo} videoRef={clip.ref} />
          <PlayToggle className="pp" player={clip} pause={s.pause} play={s.play} />
          <figure>
            <Stars n={5} label={s.label} />
            <blockquote>{c.quote}</blockquote>
            <figcaption>
              <Photo name={c.photo2} alt="" sizes="52px" className="face" />
              <span>
                <b>{c.label2}</b>
                <small>{c.note}</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
