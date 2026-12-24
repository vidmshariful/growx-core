import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { contact as c } from "@/content/pages/contact";
import { site } from "@/content/site";
import { usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { useMessage } from "./contact.state";
import "@/styles/pages/contact.css";

export function ContactPage() {
  return (
    <>
      <Hero />
      <Ways />
      <Answers />
      <Texts />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  const form = useMessage();
  return (
    <section className="hero ct-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 220vw, 1520px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="ct-t">
          <span className="tag">
            <span className="chip sky">
              <Icon name="chat-circle-dots" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.lead}</p>
        </div>
        <div className="ct-c">
          <div className="ct-l">
            <form
              className={cx("ct-f", form.panel(0))}
              name="contact"
              noValidate
              onSubmit={form.send}
            >
              <input type="hidden" name="topic" value={form.topic} />
              <fieldset>
                <legend>{c.hero.legend}</legend>
                <div className="ct-tp">
                  {c.hero.buttons.map((item, i) => (
                    <button
                      key={i}
                      type="button"
                      className={item.tone}
                      aria-pressed={form.isTopic(i)}
                      onClick={form.pickTopic(i)}
                    >
                      <Icon name={item.icon} />
                      <b>{item.label}</b>
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="bd-f">
                <label className={cx("bd-in", form.bad("name"))}>
                  <span>{c.hero.text}</span>
                  <input
                    type="text"
                    name="name"
                    placeholder={c.hero.placeholder}
                    autoComplete="name"
                    value={form.value("name")}
                    onChange={form.type("name")}
                  />
                  <em>{c.hero.mark}</em>
                </label>
                <label className={cx("bd-in", form.bad("email"))}>
                  <span>{c.hero.text2}</span>
                  <input
                    type="email"
                    name="email"
                    placeholder={c.hero.placeholder2}
                    autoComplete="email"
                    value={form.value("email")}
                    onChange={form.type("email")}
                  />
                  <em>{c.hero.mark2}</em>
                </label>
              </div>
              <label className={cx("bd-in", form.bad("message"))}>
                <span>{c.hero.text3}</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder={form.hint}
                  onChange={form.type("message")}
                  value={form.value("message")}
                />
                <em>{c.hero.mark3}</em>
              </label>
              {form.problem && (
                <p className="bd-no" role="alert">
                  {form.problem}
                </p>
              )}
              <footer>
                <small>
                  {c.hero.note}
                  <SiteLink to="privacy">{c.hero.link}</SiteLink>.
                </small>
                <button className="btn b1" aria-disabled={form.sending}>
                  {form.button}
                </button>
              </footer>
            </form>
            <div className={cx("ct-ok", form.panel(1))} ref={form.done} tabIndex={-1}>
              <span className="bd-big">
                <Icon name="check-b" />
              </span>
              <h3>
                {c.hero.title2}
                {form.firstName}
              </h3>
              <p>{c.hero.text4}</p>
              <div className="acts">
                <button type="button" className="btn b2" onClick={form.again}>
                  <Icon name="pencil-simple" />
                  {c.hero.button2}
                </button>
              </div>
            </div>
          </div>
          <div className="ct-r">
            <p>
              <Icon name="arrow-right-b" />
              {c.hero.text5}
            </p>
            <div className="ct-in">
              <header>
                <Logo kind="logo" alt={site.brand.name} />
                <span>
                  <Icon name="tray" />
                  {c.hero.text6}
                </span>
              </header>
              <ul className="ct-ls">
                <li className="on">
                  <span className="ct-av mint">{form.initials}</span>
                  <span>
                    <b>{form.name}</b>
                    <small>{form.subject}</small>
                  </span>
                  <time>{c.hero.time}</time>
                </li>
                {c.hero.list.map((item, i) => (
                  <li key={i}>
                    <span className={cx("ct-av", item.tone)}>{item.text}</span>
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                    <time>{item.time}</time>
                  </li>
                ))}
              </ul>
              <div className="ct-th">
                <p className="ct-hd">
                  <span className="ct-av mint">{form.initials}</span>
                  <span>
                    <b>{form.name}</b>
                    <small>{form.email}</small>
                  </span>
                  <i className={form.tone}>{form.topic}</i>
                </p>
                <div className="ct-ms">
                  <p className="bub">
                    <b>{form.subject}</b>
                    {form.message}
                  </p>
                  <p className="ct-ev">
                    <Icon name="envelope-simple" />
                    {form.status}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ways() {
  return (
    <section className="sec does" id="ways">
      <div className="wrap">
        <div className="two mt">
          <h2>{c.ways.title}</h2>
          <p className="lead">{c.ways.lead}</p>
        </div>
        <div className="ct-w">
          <article className="ct-ph">
            <Photo
              name={c.ways.photo}
              alt=""
              sizes="(max-width: 640px) 130vw, (max-width: 1100px) 95vw, 720px"
              style={{ objectPosition: "50% 30%" }}
            />
            <div>
              <h3>{c.ways.title2}</h3>
              <p>{c.ways.text}</p>
              <a className="ct-no" href={site.contact.phoneHref}>
                <Icon name="phone-call" />
                {c.ways.link}
              </a>
            </div>
          </article>
          <article className="ct-dm">
            <div>
              <span className="chip butter">
                <Icon name="video-camera" />
              </span>
              <h3>{c.ways.title3}</h3>
              <p>{c.ways.text2}</p>
            </div>
            <ul className="ct-sl">
              {c.ways.list.map((item, i) => (
                <li key={i}>
                  <b>{item.label}</b>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <SiteLink className="btn b1" to="demo">
              {c.ways.button}
              <Icon name="arrow-right-b" />
            </SiteLink>
          </article>
          <article className="ct-em">
            <div>
              <span className="chip peach">
                <Icon name="envelope-simple" />
              </span>
              <h3>{c.ways.title4}</h3>
              <p>{c.ways.text3}</p>
            </div>
            <a href={site.contact.emailHref}>{c.ways.link2}</a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Answers() {
  const answer = usePick();
  return (
    <section className="sec" id="answers">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="question" />
            </span>
            {c.answers.tag}
          </span>
          <h2>{c.answers.title}</h2>
        </div>
        <div className="tq ct-tq">
          {c.answers.buttons.map((item, i) => (
            <button key={i} type="button" aria-pressed={answer.is(i)} onClick={answer.pick(i)}>
              {item}
            </button>
          ))}
        </div>
        {c.answers.items.map((item, i) => (
          <div key={i} className={cx("ct-q", answer.show(i))}>
            {item.cards.map((sub, j) => (
              <article key={j}>
                <h3>{sub.title}</h3>
                <p>{sub.text}</p>
                <SiteLink to={sub.to}>
                  {sub.link}
                  <Icon name="arrow-right-b" />
                </SiteLink>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Texts() {
  return (
    <section className="sec" id="texts" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ct-st">
          <div>
            <h2>{lines(c.texts.title)}</h2>
            <p>{c.texts.text}</p>
            <SiteLink className="btn b2" to="messagingPolicy">
              {c.texts.button}
            </SiteLink>
          </div>
          <ul>
            {c.texts.list.map((item, i) => (
              <li key={i}>
                <b className="bub me">{item.label}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** What the phone next to the last button shows. */
function Phone() {
  return (
    <div className="phone">
      <div className="sc">
        <span className="isl" />
        <div className="shft">
          <span className="chip butter">
            <Icon name="video-camera" />
          </span>
          <h3>{c.phone.title}</h3>
          <small>{c.phone.note}</small>
        </div>
        <ul className="agd">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <Icon name="check-circle-f" />
              {item}
            </li>
          ))}
        </ul>
        <p className="acc1">{c.phone.text}</p>
      </div>
    </div>
  );
}
