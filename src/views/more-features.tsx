import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo, Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { moreFeatures as c } from "@/content/pages/more-features";
import { site } from "@/content/site";
import { cx, lines, times } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { useLesson, usePerson, useQuiz } from "./more-features.state";
import "@/styles/platform.css";
import "@/styles/pages/more-features.css";

export function MoreFeaturesPage() {
  return (
    <div className="crm">
      <Hero />
      <Learn />
      <Portal />
      <Day />
      <Quiz />
      <Who />
      <Mobile />
      <Extra />
      <OwnerClip c={c.clip} />
      <NearbyParts c={c.near} />
      <Faq c={c.faq} paddingTop="clamp(64px,7vw,100px)" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero mf-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 190vw, 1440px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip butter">
              <Icon name="squares-four" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
        </div>
        <nav className="mf-i" aria-label={c.hero.aria}>
          {c.hero.items.map((item, i) => (
            <section key={i} className={item.tone}>
              <h2>{item.title}</h2>
              <ul>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <a href={sub.href}>
                      <span className={cx("chip", sub.tone)}>
                        <Icon name={sub.icon} />
                      </span>
                      <span>{sub.text}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className="peach">
            <h2>{c.hero.title2}</h2>
            <ul>
              {c.hero.list.map((item, i) => (
                <li key={i}>
                  <a href="#day">
                    <span className="chip peach">
                      <Icon name={item.icon} />
                    </span>
                    <span>{item.text}</span>
                  </a>
                </li>
              ))}
              <li>
                <SiteLink to="websites">
                  <span className="chip peach">
                    <Icon name="chat-circle-dots" />
                  </span>
                  <span>{c.hero.text}</span>
                </SiteLink>
              </li>
              {c.hero.list2.map((item, i) => (
                <li key={i}>
                  <a href={item.href}>
                    <span className="chip peach">
                      <Icon name={item.icon} />
                    </span>
                    <span>{item.text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </nav>
      </div>
    </section>
  );
}

function Learn() {
  const lesson = useLesson();
  return (
    <section className="sec" id="learn">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.learn.title)}</h2>
          <p className="lead">{c.learn.lead}</p>
        </div>
        <div className="mf-c">
          <div className="pl1">
            <div className="vd">
              <Photo
                name={c.learn.photo}
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 95vw, 860px"
                style={{ objectPosition: "55% 45%" }}
              />
              <span className="pb">
                <Icon name="play-f" />
              </span>
              <p>{lesson.say}</p>
            </div>
            <div className="mt">
              <span>
                <b>{lesson.title}</b>
                <small>{c.learn.note}</small>
              </span>
              <em>{lesson.place}</em>
            </div>
            <div className="pr">
              <i style={lesson.barStyle} />
            </div>
          </div>
          <ol>
            {c.learn.list.map((item, i) => (
              <li key={i}>
                <button type="button" aria-pressed={lesson.is(i)} onClick={lesson.pick(i)}>
                  <i>{item.mark}</i>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <Icon name="play-f" />
                </button>
              </li>
            ))}
          </ol>
          <div className="cm">
            <header>
              <Icon name="users-three" />
              <b>{c.learn.label}</b>
              <small>{c.learn.note2}</small>
            </header>
            <ul>
              {c.learn.list2.map((item, i) => (
                <li key={i}>
                  <Photo name={item.photo} alt="" sizes="40px" className="face" />
                  <p>
                    <b>{item.text[0]}</b>
                    {item.text[1]}
                    <small>
                      <Icon name="heart" />
                      {item.text[2]}
                    </small>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Portal() {
  return (
    <section className="sec" id="portal" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="mf-p">
          <Photo
            name={c.portal.photo}
            alt=""
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 95vw, 1200px"
            style={{ objectPosition: "40% 30%" }}
          />
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="identification-card" />
              </span>
              {c.portal.tag}
            </span>
            <h2>{lines(c.portal.title)}</h2>
            <p>{c.portal.text}</p>
          </div>
          <div className="po">
            <header>
              <b>{c.portal.label}</b>
              <span>
                <Photo name={c.portal.photo2} alt="" sizes="36px" className="face" />
                {c.portal.text2}
              </span>
            </header>
            <div className="gr">
              <article className="wdn">
                <small>{c.portal.note}</small>
                <b>{c.portal.label2}</b>
                <div className="st5">
                  {c.portal.items.map((item, i) => (
                    <i key={i} className={item.kind} />
                  ))}
                </div>
                <p>{c.portal.text3}</p>
              </article>
              {c.portal.cards.map((item, i) => (
                <article key={i}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Day() {
  return (
    <section className="sec does" id="day">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="squares-four" />
            </span>
            {c.day.tag}
          </span>
          <h2>{lines(c.day.title)}</h2>
          <p className="lead">{c.day.lead}</p>
        </div>
        <div className="mf-b">
          <article className="mint w2">
            <div className="vz">
              <ul className="tk2">
                {c.day.list.map((item, i) => (
                  <li key={i} className="dn">
                    <Icon name="check-b" />
                    <span>
                      {item.text}
                      <small>{item.note}</small>
                    </span>
                  </li>
                ))}
                <li>
                  <i />
                  <span>
                    {c.day.text}
                    <small>{c.day.note}</small>
                  </span>
                </li>
              </ul>
              <div className="nt2">
                <small>{c.day.note2}</small>
                {c.day.text2}
              </div>
            </div>
            <h3>{c.day.title2}</h3>
            <p>{c.day.text3}</p>
          </article>
          <article className="mint w2">
            <div className="vz">
              <div className="mf-rf">
                <div className="me">
                  <Photo name={c.day.friends.photo} alt="" sizes="74px" className="face" />
                  <span>
                    <Icon name="link-simple" />
                    {c.day.friends.link}
                  </span>
                </div>
                <svg viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 60C55 60 45 20 100 20M0 60H100M0 60C55 60 45 100 100 100" />
                </svg>
                <ul>
                  {c.day.friends.list.map((item, i) => (
                    <li key={i}>
                      <Photo name={item.photo} alt="" sizes="32px" className="face" />
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h3>{c.day.friends.title}</h3>
            <p>{c.day.friends.text}</p>
          </article>
          <article className="butter">
            <div className="vz">
              <div className="fl2">
                <span>{c.day.text4}</span>
                <span>{c.day.text5}</span>
                <b>
                  {c.day.label}
                  <small>{c.day.note3}</small>
                </b>
              </div>
            </div>
            <h3>{c.day.title3}</h3>
            <p>{c.day.text6}</p>
          </article>
          <article className="peach w2">
            <div className="vz">
              <div className="sg2">
                <small>{c.day.note4}</small>
                <svg viewBox="0 0 220 70" aria-hidden="true">
                  <path d="M8 48c14-34 26-40 28-28s-14 34-10 36 18-24 24-22-4 18 4 18 12-16 18-14-2 14 6 14 14-22 26-40c4-6 8-2 4 8s-10 30-4 32 14-18 22-16 0 14 8 14 10-10 22-12 20 4 44-4" />
                </svg>
                <p>{c.day.text7}</p>
              </div>
            </div>
            <h3>{c.day.title4}</h3>
            <p>{c.day.text8}</p>
          </article>
          <article className="mint">
            <div className="vz">
              <div className="al2">
                {c.day.items.map((item, i) => (
                  <p key={i}>
                    <Icon name={item.icon} />
                    <span>
                      <b>{item.text[0]}</b>
                      {item.text[1]}
                    </span>
                  </p>
                ))}
              </div>
            </div>
            <h3>{c.day.title7}</h3>
            <p>{c.day.text13}</p>
          </article>
          <article className="sky w2">
            <div className="vz">
              <div className="bl2">
                <Photo
                  name={c.day.photo}
                  alt=""
                  sizes="(max-width: 640px) 75vw, (max-width: 1100px) 40vw, 240px"
                  style={{ objectPosition: "50% 30%" }}
                />
                <span>
                  <small>{c.day.note5}</small>
                  <b>{c.day.label2}</b>
                  <p>{c.day.text11}</p>
                </span>
              </div>
            </div>
            <h3>{c.day.title6}</h3>
            <p>{c.day.text12}</p>
          </article>
          <article className="sky w2">
            <div className="vz">
              <div className="vm2">
                <Icon name="voicemail" />
                <span className="wave" aria-hidden="true">
                  {times(22, (i) => (
                    <i key={i} />
                  ))}
                </span>
                <p>{c.day.text9}</p>
              </div>
            </div>
            <h3>{c.day.title5}</h3>
            <p>{c.day.text10}</p>
          </article>
          <article className="butter">
            <div className="vz">
              <div className="ln2">
                {c.day.items2.map((item, i) => (
                  <p key={i}>
                    <Icon name={item.icon} />
                    <b>{item.text[0]}</b>
                    <span>{item.text[1]}</span>
                  </p>
                ))}
              </div>
            </div>
            <h3>{c.day.title8}</h3>
            <p>{c.day.text14}</p>
          </article>
          <article className="peach w2">
            <div className="vz">
              <div className="rr2">
                <span>
                  <span className="cx-av butter">{c.day.text15}</span>
                </span>
                <svg viewBox="0 0 120 120" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 60C60 60 60 18 120 18M0 60H120M0 60C60 60 60 102 120 102" />
                </svg>
                <ul>
                  {c.day.list2.map((item, i) => (
                    <li key={i} className={item.kind}>
                      <Photo name={item.photo} alt="" sizes="36px" className="face" />
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h3>{c.day.title9}</h3>
            <p>{c.day.text16}</p>
          </article>
          <article className="sky">
            <div className="vz">
              <div className="ln2">
                {c.day.items3.map((item, i) => (
                  <p key={i}>
                    <Icon name="phone-list" />
                    <b>{item.text[0]}</b>
                    <span>{item.text[1]}</span>
                  </p>
                ))}
              </div>
            </div>
            <h3>{c.day.title10}</h3>
            <p>{c.day.text17}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Quiz() {
  const quiz = useQuiz();
  return (
    <section className="sec" id="quiz">
      <div className="wrap">
        <div className="mf-q">
          <div className="t">
            <span className="tag">
              <span className="chip peach">
                <Icon name="question" />
              </span>
              {c.quiz.tag}
            </span>
            <h2>{lines(c.quiz.title)}</h2>
            <p>{c.quiz.text}</p>
          </div>
          <div className="qz">
            <header>
              <b>{c.quiz.label}</b>
              <small>{c.quiz.note}</small>
            </header>
            <h3>{c.quiz.title2}</h3>
            <div className="op3">
              {c.quiz.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={quiz.is(i)} onClick={quiz.pick(i)}>
                  {item}
                </button>
              ))}
            </div>
            <div className="an">
              <small>{c.quiz.note2}</small>
              <b>{quiz.title}</b>
              <p>{quiz.text}</p>
              <span className="bn">{c.quiz.text2}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Who() {
  const person = usePerson();
  return (
    <section className="sec does" id="who">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="key" />
            </span>
            {c.who.tag}
          </span>
          <h2>{lines(c.who.title)}</h2>
          <p className="lead">{c.who.lead}</p>
        </div>
        <div className="mf-w">
          <div className="mf-pp">
            {c.who.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={person.is(i)} onClick={person.pick(i)}>
                <Photo name={item.photo} alt="" sizes="50px" className="face" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="mn">
            <header>
              <Logo kind="logo" alt={site.brand.name} />
              <span>{person.name}</span>
            </header>
            <ul>
              {c.who.list.map((item, i) => (
                <li key={i} className={person.sees(i)}>
                  <Icon name={item.icon} />
                  <b>{item.label}</b>
                  <Icon name="lock-key" />
                  <Icon name="check-b" />
                </li>
              ))}
            </ul>
          </div>
          <p className="sy">{person.text}</p>
        </div>
      </div>
    </section>
  );
}

function Mobile() {
  return (
    <section className="sec" id="mobile">
      <div className="wrap">
        <div className="mf-m">
          <Photo
            name={c.mobile.photo}
            alt=""
            sizes="(max-width: 640px) 95vw, (max-width: 1100px) 95vw, 560px"
            style={{ objectPosition: "50% 30%" }}
          />
          <div className="t">
            <span className="tag">
              <span className="chip sky">
                <Icon name="device-mobile" />
              </span>
              {c.mobile.tag}
            </span>
            <h2>{lines(c.mobile.title)}</h2>
            <p>{c.mobile.text}</p>
            <div className="ss">
              {c.mobile.items.map((item, i) => (
                <a key={i} href="#mobile" className="sto">
                  <Icon name={item.icon} />
                  <span>
                    <small>{item.note}</small>
                    {item.text}
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="ph3">
            <div className="sc">
              <i className="isl" />
              <h3>{c.mobile.title2}</h3>
              <small>{c.mobile.note}</small>
              <ul>
                <li className="now">
                  <time>{c.mobile.time}</time>
                  <span>
                    <b>{c.mobile.label}</b>
                    {c.mobile.text2}
                    <em>
                      <Icon name="map-pin" />
                      {c.mobile.mark}
                    </em>
                  </span>
                </li>
                {c.mobile.list.map((item, i) => (
                  <li key={i}>
                    <time>{item.time}</time>
                    <span>
                      <b>{item.label}</b>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="bt3">
                {c.mobile.items2.map((item, i) => (
                  <span key={i}>
                    <Icon name={item.icon} />
                    {item.text}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Extra() {
  return (
    <section className="sec" id="extra" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.extra.title)}</h2>
          <p className="lead">{c.extra.lead}</p>
        </div>
        <div className="mf-x">
          <article>
            <div className="vz">
              <p>
                <AppLogo name="google-maps" alt="" />
                {c.extra.text}
                <Icon name="check-b" />
              </p>
              <p>
                <AppLogo name="facebook" alt="" />
                {c.extra.text2}
                <Icon name="check-b" />
              </p>
              <p>
                <Icon name="car-profile-f" />
                {c.extra.text3}
                <Icon name="check-b" />
              </p>
              <p className="o">
                <Icon name="magnifying-glass" />
                {c.extra.text4[0]}
                <em>{c.extra.text4[1]}</em>
              </p>
            </div>
            <div>
              <span className="ex">{c.extra.text5}</span>
              <h3>{c.extra.title2}</h3>
              <p>{c.extra.text6}</p>
            </div>
          </article>
          <article className="wa">
            <div className="vz">
              {c.extra.items.map((item, i) => (
                <p key={i} className={cx("bub", item.kind)}>
                  {item.text}
                </p>
              ))}
            </div>
            <div>
              <span className="ex">{c.extra.text7}</span>
              <h3>{c.extra.title3}</h3>
              <p>{c.extra.text8}</p>
            </div>
          </article>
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
          <h3>{c.phone.title}</h3>
          <small>{c.phone.note}</small>
        </div>
        <ul className="cx-pl">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
              <Icon name="check-b" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
