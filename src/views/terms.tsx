import { Icon } from "@/components/Icon";
import { SiteLink } from "@/components/SiteLink";
import { terms as c } from "@/content/pages/terms";
import { site } from "@/content/site";
import { LegalAsk } from "@/sections/LegalAsk";
import { LegalHero } from "@/sections/LegalHero";
import "@/styles/legal.css";
import "@/styles/pages/terms.css";

export function TermsPage() {
  return (
    <>
      <LegalHero c={c.hero} />
      <Text />
      <LegalAsk />
    </>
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
                <mark className="lg-x">{c.text.text4[1]}</mark>
                {c.text.text4[2]}
                <a href={site.contact.emailHref}>{c.text.text4[3]}</a>.
              </p>
              <p>{c.text.text5}</p>
            </div>
          </section>
          <section id="s2">
            <div className="l">
              <h2>{c.text.title2}</h2>
              <p>{c.text.text6}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text7[0]}
                <SiteLink to="pricing">{c.text.text7[1]}</SiteLink>
                {c.text.text7[2]}
              </p>
              <p>{c.text.text8}</p>
            </div>
          </section>
          <section id="s3">
            <div className="l">
              <h2>{c.text.title3}</h2>
              <p>{c.text.text9}</p>
            </div>
            <div className="lgr">
              <ul>
                <li>
                  <b>{c.text.label}</b>
                  {c.text.text10}
                </li>
                <li>
                  <b>{c.text.label2}</b>
                  {c.text.text11}
                  <mark className="lg-x">{c.text.mark}</mark>.
                </li>
                <li>
                  <b>{c.text.label3}</b>
                  {c.text.text12}
                </li>
                <li>
                  <b>{c.text.label4}</b>
                  {c.text.text13}
                </li>
              </ul>
              <p>
                {c.text.text14[0]}
                <mark className="lg-x">{c.text.text14[1]}</mark>
                {c.text.text14[2]}
              </p>
            </div>
          </section>
          <section id="s4">
            <div className="l">
              <h2>{c.text.title4}</h2>
              <p>{c.text.text15}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text16[0]}
                <a href={site.contact.emailHref}>{c.text.text16[1]}</a>
                {c.text.text16[2]}
              </p>
              <ul>
                <li>
                  {c.text.text17}
                  <mark className="lg-x">{c.text.mark2}</mark>
                  {c.text.text18}
                </li>
                <li>{c.text.text19}</li>
                <li>{c.text.text20}</li>
              </ul>
            </div>
          </section>
          <section id="s5">
            <div className="l">
              <h2>{c.text.title5}</h2>
              <p>{c.text.text21}</p>
            </div>
            <div className="lgr">
              <ul>
                {c.text.list2.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
          <section id="s6">
            <div className="l">
              <h2>{c.text.title6}</h2>
              <p>{c.text.text22}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text23}</p>
              <ul>
                {c.text.list3.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p>
                {c.text.text24[0]}
                <SiteLink to="messagingPolicy">{c.text.text24[1]}</SiteLink>
                {c.text.text24[2]}
              </p>
            </div>
          </section>
          <section id="s7">
            <div className="l">
              <h2>{c.text.title7}</h2>
              <p>{c.text.text25}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text26}</p>
              <p>{c.text.text27}</p>
            </div>
          </section>
          <section id="s8">
            <div className="l">
              <h2>{c.text.title8}</h2>
              <p>{c.text.text28}</p>
            </div>
            <div className="lgr">
              <ul>
                {c.text.list4.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
          <section id="s9">
            <div className="l">
              <h2>{c.text.title9}</h2>
              <p>{c.text.text29}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text30[0]}
                <mark className="lg-x">{c.text.text30[1]}</mark>
                {c.text.text30[2]}
              </p>
              <p>{c.text.text31}</p>
            </div>
          </section>
          {c.text.items.map((item, i) => (
            <section key={i} id={item.id}>
              <div className="l">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
              <div className="lgr">
                {item.items.map((sub, j) => (
                  <p key={j}>{sub}</p>
                ))}
              </div>
            </section>
          ))}
          <section id="s13">
            <div className="l">
              <h2>{c.text.title10}</h2>
              <p>{c.text.text32}</p>
            </div>
            <div className="lgr">
              <p>
                {c.text.text33[0]}
                <mark className="lg-x">{c.text.text33[1]}</mark>
                {c.text.text33[2]}
              </p>
            </div>
          </section>
          <section id="s14">
            <div className="l">
              <h2>{c.text.title11}</h2>
              <p>{c.text.text34}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text35}</p>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
