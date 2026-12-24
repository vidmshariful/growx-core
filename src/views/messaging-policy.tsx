import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { messagingPolicy as c } from "@/content/pages/messaging-policy";
import { site } from "@/content/site";
import { cx } from "@/lib/ui";
import { LegalAsk } from "@/sections/LegalAsk";
import { LegalHero } from "@/sections/LegalHero";
import "@/styles/legal.css";
import "@/styles/pages/messaging-policy.css";

export function MessagingPolicyPage() {
  return (
    <>
      <LegalHero c={c.hero} />
      <Look />
      <Text />
      <LegalAsk />
    </>
  );
}

function Look() {
  return (
    <section id="look" className="sec lg-look">
      <div className="wrap">
        <div className="t">
          <h2>{c.look.title}</h2>
          <p className="lead">{c.look.lead}</p>
          <ul>
            {c.look.list.map((item, i) => (
              <li key={i}>
                <b>{item.label}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg-ph">
          <header>
            <Icon name="caret-down" />
            <span className="hub">
              <Logo kind="mark" alt="" />
            </span>
            <b>{c.look.label}</b>
          </header>
          <div>
            {c.look.items.map((item, i) => (
              <p key={i} className={cx("bub", item.kind)}>
                {item.text}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Text() {
  return (
    <section className="sec lg-s" id="text" style={{ paddingTop: "clamp(40px,4vw,60px)" }}>
      <div className="wrap">
        <nav className="lg-t" aria-label={c.text.aria}>
          <p>{c.text.text}</p>
          <ol>
            {c.text.list.map((item, i) => (
              <li key={i}>
                <a href={item.href}>{item.link}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="lg-b">
          <p className="lg-k">
            <span>
              <Icon name="chat-circle-text" />
              {c.text.text2[0]}
            </span>
            <span>
              <Icon name="file-text" />
              {c.text.text2[1]}
            </span>
          </p>
          <section id="s1">
            <div className="l">
              <h2>{c.text.title}</h2>
              <p>{c.text.text3}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text4[0]}
                <b>{c.text.text4[1]}</b>
                {c.text.text4[2]}
              </p>
              <ul>
                {c.text.list2.map((item, i) => (
                  <li key={i}>
                    <b>{item.label}</b>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section id="s2">
            <div className="l">
              <h2>{c.text.title2}</h2>
              <p>{c.text.text5}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text6}</p>
            </div>
          </section>
          <section id="s3">
            <div className="l">
              <h2>{c.text.title3}</h2>
              <p>{c.text.text7}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text8[0]}
                <mark className="lg-x">{c.text.text8[1]}</mark>
                {c.text.text8[2]}
              </p>
            </div>
          </section>
          <section id="s4">
            <div className="l">
              <h2>{c.text.title4}</h2>
              <p>{c.text.text9}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text10}</p>
            </div>
          </section>
          <section id="s5">
            <div className="l">
              <h2>{c.text.title5}</h2>
              <p>{c.text.text11}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text12[0]}
                <b>{c.text.text12[1]}</b>
                {c.text.text12[2]}
                <a href={site.contact.emailHref}>{c.text.text12[3]}</a>
                {c.text.text12[4]}
                <b>{c.text.text12[5]}</b>
                {c.text.text12[6]}
              </p>
              <p>{c.text.text13}</p>
            </div>
          </section>
          <section id="s6">
            <div className="l">
              <h2>{c.text.title6}</h2>
              <p>{c.text.text14}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text15[0]}
                <b>{c.text.text15[1]}</b>
                {c.text.text15[2]}
                <a href={site.contact.emailHref}>{c.text.text15[3]}</a>.
              </p>
            </div>
          </section>
          <section id="s7">
            <div className="l">
              <h2>{c.text.title7}</h2>
              <p>{c.text.text16}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text17}</p>
            </div>
          </section>
          <section id="s8">
            <div className="l">
              <h2>{c.text.title8}</h2>
              <p>{c.text.text18}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text19[0]}
                <SiteLink to="privacy">{c.text.text19[1]}</SiteLink>.
              </p>
            </div>
          </section>
          <section id="s9">
            <div className="l">
              <h2>{c.text.title9}</h2>
              <p>{c.text.text20}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text21}</p>
              <ul>
                {c.text.list3.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p>{c.text.text22}</p>
            </div>
          </section>
          <section id="s10">
            <div className="l">
              <h2>{c.text.title10}</h2>
              <p>{c.text.text23}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text24}</p>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
