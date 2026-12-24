import { Icon } from "@/components/Icon";
import { SiteLink } from "@/components/SiteLink";
import { legalAsk as s } from "@/content/shared";

export function LegalAsk() {
  return (
    <section id="ask" className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="lg-a">
          <span className="chip sky">
            <Icon name="chat-circle-dots" />
          </span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
          <SiteLink className="btn b1" to="contact">
            {s.button}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}
