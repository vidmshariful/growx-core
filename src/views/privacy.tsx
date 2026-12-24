import { Icon } from "@/components/Icon";
import { SiteLink } from "@/components/SiteLink";
import { privacy as c } from "@/content/pages/privacy";
import { site } from "@/content/site";
import { LegalAsk } from "@/sections/LegalAsk";
import { LegalHero } from "@/sections/LegalHero";
import "@/styles/legal.css";
import "@/styles/pages/privacy.css";

export function PrivacyPage() {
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
              <ul>
                <li>
                  <b>{c.text.label}</b>
                  {c.text.text6}
                </li>
                <li>
                  <b>{c.text.label2}</b>
                  {c.text.text7}
                </li>
              </ul>
            </div>
          </section>
          <section id="s2">
            <div className="l">
              <h2>{c.text.title2}</h2>
              <p>{c.text.text8}</p>
            </div>
            <div className="lgr">
              <table>
                <thead>
                  <tr>
                    {c.text.cells.map((item, i) => (
                      <th key={i}>{item}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.text.rows.map((item, i) => (
                    <tr key={i}>
                      {item.cells.map((sub, j) => (
                        <td key={j}>{sub}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section id="s3">
            <div className="l">
              <h2>{c.text.title3}</h2>
              <p>{c.text.text9}</p>
            </div>
            <div className="lgr">
              <ul>
                {c.text.list2.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p>{c.text.text10}</p>
            </div>
          </section>
          <section id="s4">
            <div className="l">
              <h2>{c.text.title4}</h2>
              <p>{c.text.text11}</p>
            </div>
            <div className="lgr">
              {c.text.items.map((item, i) => (
                <p key={i}>{item}</p>
              ))}
            </div>
          </section>
          <section id="s5">
            <div className="l">
              <h2>{c.text.title5}</h2>
              <p>{c.text.text12}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text13}</p>
              <ul>
                {c.text.list3.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p>{c.text.text14}</p>
            </div>
          </section>
          <section id="s6">
            <div className="l">
              <h2>{c.text.title6}</h2>
              <p>{c.text.text15}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text16}</p>
              <p>
                {c.text.text17[0]}
                <SiteLink to="messagingPolicy">{c.text.text17[1]}</SiteLink>.
              </p>
            </div>
          </section>
          <section id="s7">
            <div className="l">
              <h2>{c.text.title7}</h2>
              <p>{c.text.text18}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text19}</p>
              <ul>
                {c.text.list4.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
          <section id="s8">
            <div className="l">
              <h2>{c.text.title8}</h2>
              <p>{c.text.text20}</p>
            </div>
            <div className="lgr">
              <ul>
                <li>
                  <b>{c.text.label3}</b>
                  {c.text.text21}
                  <mark className="lg-x">{c.text.mark}</mark>
                  {c.text.text22}
                </li>
                <li>
                  <b>{c.text.label4}</b> <mark className="lg-x">{c.text.mark2}</mark>
                  {c.text.text23}
                </li>
                <li>
                  <b>{c.text.label5}</b>
                  {c.text.text24}
                </li>
              </ul>
              <p>{c.text.text25}</p>
            </div>
          </section>
          <section id="s9">
            <div className="l">
              <h2>{c.text.title9}</h2>
              <p>{c.text.text26}</p>
            </div>
            <div className="lgr">
              <p>{c.text.text27}</p>
              <ul>
                {c.text.list5.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p>
                {c.text.text28[0]}
                <a href={site.contact.emailHref}>{c.text.text28[1]}</a>
                {c.text.text28[2]}
              </p>
            </div>
          </section>
          {c.text.items2.map((item, i) => (
            <section key={i} id={item.id}>
              <div className="l">
                <h2>{item.title}</h2>
                <p>{item.text}</p>
              </div>
              <div className="lgr">
                <p>{item.text2}</p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
