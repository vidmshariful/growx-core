import { type ComponentType } from "react";
import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { ReputationScreen } from "@/screens/reputation";
import { ReviewRepliesScreen } from "@/screens/review-replies";
import { ReviewRequestsScreen } from "@/screens/review-requests";
import { ReviewWallScreen } from "@/screens/review-wall";
import { reviews as c } from "@/content/pages/reviews";
import { friends } from "@/content/widgets/reviews";
import { usePick } from "@/lib/behaviour";
import { css, cx, lines, times } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerStory } from "@/sections/OwnerStory";
import { PartJobs } from "@/sections/PartJobs";
import { branch, useFriends, useLook, useReviewFilter } from "./reviews.state";
import "@/styles/platform.css";
import "@/styles/pages/reviews.css";

const screens: Record<string, ComponentType> = {
  reputation: ReputationScreen,
  "review-requests": ReviewRequestsScreen,
  "review-replies": ReviewRepliesScreen,
  "review-wall": ReviewWallScreen,
};

export function ReviewsPage() {
  return (
    <div className="crm">
      <Hero />
      <All />
      <Bad />
      <Small />
      <Site />
      <PartJobs c={c.what} screens={screens} />
      <Friends />
      <OwnerStory c={c.story} />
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
    <section className="hero rv-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 200vw, 1440px"
          eager
        />
      </div>
      <div className="wrap rv-h">
        <div className="col a">
          <figure>
            <header>
              <Stars n={5} label={c.hero.label} />
              <AppLogo name="google-icon" alt={c.hero.alt} className="gg" />
            </header>
            <p>{c.hero.text}</p>
            <figcaption>{c.hero.caption}</figcaption>
          </figure>
          <div className="im">
            <Photo
              name={c.hero.photo2}
              alt=""
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 50vw, 360px"
              style={{ objectPosition: "50% 55%" }}
              eager
            />
            <p>
              <Stars n={5} label={c.hero.label2} />
              {c.hero.text2}
            </p>
          </div>
          <figure className="bt1">
            <header>
              <Stars n={5} label={c.hero.label3} />
              <AppLogo name="facebook" alt={c.hero.alt2} className="gg" />
            </header>
            <p>{c.hero.text3}</p>
            <figcaption>{c.hero.caption2}</figcaption>
          </figure>
        </div>
        <div className="copy">
          <span className="tag">
            <span className="chip butter">
              <Icon name="star" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#all">
              <Icon name="chats-circle" />
              {c.hero.button2}
            </a>
          </div>
          <div className="rt">
            <b>{c.hero.label4}</b>
            <span>
              <Stars n={5} label={c.hero.label5} />
              <small>{c.hero.note}</small>
            </span>
          </div>
        </div>
        <div className="col b">
          <div className="im">
            <Photo
              name={c.hero.photo3}
              alt=""
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 50vw, 360px"
              style={{ objectPosition: "50% 40%" }}
              eager
            />
            <p>
              <Stars n={5} label={c.hero.label6} />
              {c.hero.text4}
            </p>
          </div>
          <figure className="mt1">
            <header>
              <Stars n={5} label={c.hero.label7} />
              <span className="gg">
                <Icon name="browser" />
              </span>
            </header>
            <p>{c.hero.text5}</p>
            <figcaption>{c.hero.caption3}</figcaption>
          </figure>
          <figure>
            <header>
              <Stars n={5} label={c.hero.label8} />
              <AppLogo name="google-icon" alt={c.hero.alt3} className="gg" />
            </header>
            <p>{c.hero.text6}</p>
            <figcaption>{c.hero.caption4}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function All() {
  const filter = useReviewFilter();
  return (
    <section className="sec" id="all">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.all.title)}</h2>
          <p className="lead">{c.all.lead}</p>
        </div>
        <div className="rv-l">
          <div className="fl">
            {c.all.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={filter.is(i)} onClick={filter.pick(i)}>
                <Icon name={item.icon} />
                <b>{item.label}</b>
                <span>{item.text}</span>
              </button>
            ))}
          </div>
          <ul>
            <li className={filter.show(0)}>
              <header>
                <Photo name={c.all.photo} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.all.label}</b>
                  <small>{c.all.note}</small>
                </span>
                <AppLogo name="google-icon" alt={c.all.alt} className="gg" />
              </header>
              <Stars n={5} label={c.all.label2} />
              <p>{c.all.text}</p>
              <span className="tg">
                <Icon name="check-b" />
                {c.all.text2}
              </span>
            </li>
            <li className={filter.show(1)}>
              <header>
                <Photo name={c.all.photo2} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.all.label3}</b>
                  <small>{c.all.note2}</small>
                </span>
                <AppLogo name="facebook" alt={c.all.alt2} className="gg" />
              </header>
              <span className="stars" role="img" aria-label={c.all.aria}>
                {times(4, (i) => (
                  <Icon key={i} name="star-f" />
                ))}
                <span className="dim">
                  <Icon name="star-f" />
                </span>
              </span>
              <p>{c.all.text3}</p>
              <span className="tg o">
                <Icon name="chat-circle-text" />
                {c.all.text4}
              </span>
            </li>
            <li className={filter.show(2)}>
              <header>
                <Photo name={c.all.photo3} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.all.label4}</b>
                  <small>{c.all.note3}</small>
                </span>
                <AppLogo name="google-icon" alt={c.all.alt3} className="gg" />
              </header>
              <Stars n={5} label={c.all.label5} />
              <p>{c.all.text5}</p>
              <span className="tg">
                <Icon name="check-b" />
                {c.all.text6}
              </span>
            </li>
            <li className={filter.show(3)}>
              <header>
                <Photo name={c.all.photo4} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.all.label6}</b>
                  <small>{c.all.note4}</small>
                </span>
                <span className="gg">
                  <Icon name="browser" />
                </span>
              </header>
              <Stars n={5} label={c.all.label7} />
              <p>{c.all.text7}</p>
              <span className="tg">
                <Icon name="check-b" />
                {c.all.text8}
              </span>
            </li>
            <li className={filter.show(4)}>
              <header>
                <Photo name={c.all.photo5} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.all.label8}</b>
                  <small>{c.all.note5}</small>
                </span>
                <AppLogo name="google-icon" alt={c.all.alt4} className="gg" />
              </header>
              <span className="stars" role="img" aria-label={c.all.aria2}>
                <Icon name="star-f" />
                <Icon name="star-f" />
                <span className="dim">
                  {times(3, (i) => (
                    <Icon key={i} name="star-f" />
                  ))}
                </span>
              </span>
              <p>{c.all.text9}</p>
              <span className="tg o">
                <Icon name="chat-circle-text" />
                {c.all.text10}
              </span>
            </li>
            <li className={filter.show(5)}>
              <header>
                <Photo name={c.all.photo6} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.all.label9}</b>
                  <small>{c.all.note6}</small>
                </span>
                <AppLogo name="facebook" alt={c.all.alt5} className="gg" />
              </header>
              <Stars n={5} label={c.all.label10} />
              <p>{c.all.text11}</p>
              <span className="tg">
                <Icon name="check-b" />
                {c.all.text12}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Bad() {
  return (
    <section className="sec" id="bad" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="rv-b">
          <div className="hd">
            <div>
              <span className="tag">
                <span className="chip peach">
                  <Icon name="chat-circle-text" />
                </span>
                {c.bad.tag}
              </span>
              <h2>{lines(c.bad.title)}</h2>
            </div>
            <figure>
              <header>
                <Photo name={c.bad.photo} alt="" sizes="41px" className="face" />
                <span>
                  <b>{c.bad.label}</b>
                  <small>{c.bad.note}</small>
                </span>
                <span className="stars" role="img" aria-label={c.bad.aria}>
                  <Icon name="star-f" />
                  <Icon name="star-f" />
                  <span className="dim">
                    {times(3, (i) => (
                      <Icon key={i} name="star-f" />
                    ))}
                  </span>
                </span>
              </header>
              <p>{c.bad.text}</p>
            </figure>
          </div>
          <ol>
            <li>
              <div className="ln">
                <span className="chip peach">
                  <Icon name="bell-ringing" />
                </span>
              </div>
              <time>{c.bad.time}</time>
              <h3>{c.bad.title2}</h3>
              <p>{c.bad.text2}</p>
              <div className="mu">
                <p className="op on">
                  <span>
                    <Icon name="star" />
                    {c.bad.text3}
                  </span>
                </p>
              </div>
            </li>
            <li>
              <div className="ln">
                <span className="chip butter">
                  <Icon name="note-pencil" />
                </span>
              </div>
              <time>{c.bad.time2}</time>
              <h3>{c.bad.title3}</h3>
              <p>{c.bad.text4}</p>
              <div className="mu">
                <p className="op">{c.bad.text5}</p>
                <p className="op on">{c.bad.text6}</p>
              </div>
            </li>
            <li>
              <div className="ln">
                <span className="chip sky">
                  <Icon name="chat-circle-text" />
                </span>
              </div>
              <time>{c.bad.time3}</time>
              <h3>{c.bad.title4}</h3>
              <p>{c.bad.text7}</p>
              <div className="mu">
                <p className="bub">{c.bad.text8}</p>
              </div>
            </li>
            <li>
              <div className="ln">
                <span className="chip mint">
                  <Icon name="smiley" />
                </span>
              </div>
              <time>{c.bad.time4}</time>
              <h3>{c.bad.title5}</h3>
              <p>{c.bad.text9}</p>
              <div className="mu">
                <p className="op on">
                  <span className="stars" role="img" aria-label={c.bad.aria2}>
                    {times(4, (i) => (
                      <Icon key={i} name="star-f" />
                    ))}
                    <span className="dim">
                      <Icon name="star-f" />
                    </span>
                  </span>
                  <em>{c.bad.mark}</em>
                </p>
                <p className="tp">{c.bad.text10}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Small() {
  return (
    <section className="sec" id="small">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="paper-plane-tilt" />
            </span>
            {c.small.tag}
          </span>
          <h2>{lines(c.small.title)}</h2>
          <p className="lead">{c.small.lead}</p>
        </div>
        <div className="cx-3">
          <article>
            <div className="pc mint">
              <div className="mu">
                <p className="tp">
                  <Icon name="chat-text" />
                  {c.small.text}
                </p>
                <p className="bub">{c.small.text2}</p>
                <p className="op on">
                  <Stars n={5} label={c.small.label} />
                  <em>{c.small.mark}</em>
                </p>
              </div>
            </div>
            <h3>{c.small.title2}</h3>
            <p className="mut">{c.small.text3}</p>
          </article>
          <article>
            <div className="pc butter">
              <div className="mu rv-cd">
                <b>{c.small.label2}</b>
                <svg className="cx-qr" viewBox="0 0 31 31" role="img" aria-label={c.small.aria}>
                  <path d="M1 1h7v1h-7zM10 1h3v1h-3zM16 1h2v1h-2zM20 1h2v1h-2zM23 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM10 2h1v1h-1zM13 2h1v1h-1zM19 2h1v1h-1zM21 2h1v1h-1zM23 2h1v1h-1zM29 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM9 3h1v1h-1zM11 3h3v1h-3zM15 3h1v1h-1zM17 3h1v1h-1zM19 3h1v1h-1zM21 3h1v1h-1zM23 3h1v1h-1zM25 3h3v1h-3zM29 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM9 4h1v1h-1zM13 4h1v1h-1zM17 4h2v1h-2zM20 4h1v1h-1zM23 4h1v1h-1zM25 4h3v1h-3zM29 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM9 5h2v1h-2zM12 5h1v1h-1zM14 5h3v1h-3zM18 5h4v1h-4zM23 5h1v1h-1zM25 5h3v1h-3zM29 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h2v1h-2zM12 6h6v1h-6zM21 6h1v1h-1zM23 6h1v1h-1zM29 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h7v1h-7zM9 8h2v1h-2zM14 8h1v1h-1zM16 8h1v1h-1zM19 8h1v1h-1zM1 9h1v1h-1zM3 9h5v1h-5zM10 9h2v1h-2zM15 9h2v1h-2zM18 9h1v1h-1zM23 9h5v1h-5zM1 10h1v1h-1zM3 10h1v1h-1zM5 10h2v1h-2zM8 10h2v1h-2zM11 10h2v1h-2zM16 10h2v1h-2zM19 10h7v1h-7zM29 10h1v1h-1zM1 11h1v1h-1zM4 11h2v1h-2zM7 11h2v1h-2zM13 11h1v1h-1zM22 11h2v1h-2zM25 11h1v1h-1zM2 12h1v1h-1zM6 12h1v1h-1zM8 12h2v1h-2zM15 12h1v1h-1zM17 12h1v1h-1zM22 12h1v1h-1zM24 12h3v1h-3zM28 12h1v1h-1zM4 13h4v1h-4zM11 13h1v1h-1zM17 13h5v1h-5zM24 13h1v1h-1zM26 13h2v1h-2zM1 14h5v1h-5zM9 14h2v1h-2zM13 14h4v1h-4zM18 14h8v1h-8zM29 14h1v1h-1zM1 15h1v1h-1zM4 15h2v1h-2zM7 15h4v1h-4zM12 15h7v1h-7zM21 15h1v1h-1zM23 15h1v1h-1zM26 15h2v1h-2zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM12 16h3v1h-3zM16 16h1v1h-1zM21 16h2v1h-2zM25 16h1v1h-1zM28 16h1v1h-1zM1 17h2v1h-2zM4 17h1v1h-1zM6 17h2v1h-2zM11 17h1v1h-1zM15 17h2v1h-2zM18 17h1v1h-1zM24 17h1v1h-1zM26 17h2v1h-2zM1 18h2v1h-2zM4 18h1v1h-1zM9 18h2v1h-2zM13 18h1v1h-1zM16 18h2v1h-2zM20 18h6v1h-6zM27 18h1v1h-1zM29 18h1v1h-1zM1 19h1v1h-1zM3 19h1v1h-1zM6 19h3v1h-3zM10 19h1v1h-1zM19 19h1v1h-1zM22 19h3v1h-3zM27 19h1v1h-1zM1 20h1v1h-1zM5 20h1v1h-1zM10 20h1v1h-1zM12 20h2v1h-2zM15 20h1v1h-1zM17 20h1v1h-1zM19 20h3v1h-3zM24 20h1v1h-1zM28 20h1v1h-1zM1 21h1v1h-1zM4 21h1v1h-1zM6 21h6v1h-6zM13 21h1v1h-1zM17 21h2v1h-2zM20 21h6v1h-6zM27 21h3v1h-3zM9 22h1v1h-1zM11 22h6v1h-6zM19 22h1v1h-1zM21 22h1v1h-1zM25 22h5v1h-5zM1 23h7v1h-7zM10 23h2v1h-2zM13 23h5v1h-5zM19 23h3v1h-3zM23 23h1v1h-1zM25 23h3v1h-3zM1 24h1v1h-1zM7 24h1v1h-1zM9 24h1v1h-1zM11 24h1v1h-1zM14 24h1v1h-1zM16 24h1v1h-1zM21 24h1v1h-1zM25 24h1v1h-1zM1 25h1v1h-1zM3 25h3v1h-3zM7 25h1v1h-1zM9 25h2v1h-2zM12 25h1v1h-1zM15 25h2v1h-2zM18 25h1v1h-1zM21 25h5v1h-5zM27 25h1v1h-1zM29 25h1v1h-1zM1 26h1v1h-1zM3 26h3v1h-3zM7 26h1v1h-1zM9 26h1v1h-1zM16 26h3v1h-3zM20 26h1v1h-1zM26 26h2v1h-2zM1 27h1v1h-1zM3 27h3v1h-3zM7 27h1v1h-1zM9 27h1v1h-1zM12 27h2v1h-2zM19 27h2v1h-2zM22 27h7v1h-7zM1 28h1v1h-1zM7 28h1v1h-1zM10 28h2v1h-2zM15 28h1v1h-1zM17 28h1v1h-1zM21 28h1v1h-1zM23 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1zM1 29h7v1h-7zM9 29h1v1h-1zM12 29h1v1h-1zM15 29h1v1h-1zM19 29h2v1h-2zM22 29h3v1h-3zM27 29h1v1h-1z" />
                </svg>
                <small>{c.small.note}</small>
              </div>
            </div>
            <h3>{c.small.title3}</h3>
            <p className="mut">{c.small.text4}</p>
          </article>
          <article>
            <div className="pc sky">
              <div className="mu">
                <p className="tp">
                  <Icon name="receipt" />
                  {c.small.text5}
                </p>
                <p className="op">
                  {c.small.text6[0]}
                  <em>{c.small.text6[1]}</em>
                </p>
                <p className="op on">
                  {c.small.text7}
                  <Icon name="check-b" />
                </p>
                <p className="op">
                  <span>
                    <Icon name="star" />
                    {c.small.text8}
                  </span>
                </p>
              </div>
            </div>
            <h3>{c.small.title4}</h3>
            <p className="mut">{c.small.text9}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Site() {
  const look = useLook();
  const widget = usePick();
  return (
    <section className="sec does" id="site">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip peach">
              <Icon name="browser" />
            </span>
            {c.site.tag}
          </span>
          <h2>{lines(c.site.title)}</h2>
          <p className="lead">{c.site.lead}</p>
        </div>
        <div className="rv-w">
          <div className="ct">
            <div className="sh">
              {c.site.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={widget.is(i)} onClick={widget.pick(i)}>
                  <Icon name={item.icon} />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </button>
              ))}
            </div>
            <p>{c.site.text}</p>
            <div className="cl">
              <button type="button" aria-pressed={look.is(0)} onClick={look.pick(0)}>
                <i className="s0" />
                <span className="sr">{c.site.label}</span>
              </button>
              <button type="button" aria-pressed={look.is(1)} onClick={look.pick(1)}>
                <i className="s1" />
                <span className="sr">{c.site.label2}</span>
              </button>
              <button type="button" aria-pressed={look.is(2)} onClick={look.pick(2)}>
                <i className="s2" />
                <span className="sr">{c.site.label3}</span>
              </button>
            </div>
          </div>
          <div className="pv">
            <div className="wb1">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>
                <Icon name="lock-key" />
                {c.site.text2}
              </span>
            </div>
            <div className={cx("pg", look.className)}>
              <div className="tp0">
                <b>{c.site.label4}</b>
                {c.site.items.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>
              <div className={widget.show(0)}>
                <div className="v0">
                  <h3>{c.site.title2}</h3>
                  <div>
                    {c.site.items2.map((item, i) => (
                      <figure key={i}>
                        <Stars n={5} label={c.site.label5} />
                        <p>{item.text}</p>
                        <span className="w">
                          <Photo name={item.photo} alt="" sizes="40px" className="face" />
                          {item.text2}
                        </span>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
              <div className={widget.show(1)}>
                <div className="v1">
                  <Stars n={5} label={c.site.label6} />
                  <p>{c.site.text3}</p>
                  <span className="w">
                    <Photo name={c.site.photo} alt="" sizes="40px" className="face" />
                    {c.site.text4}
                  </span>
                  <div className="ds">
                    {times(3, (i) => (
                      <i key={i} />
                    ))}
                  </div>
                </div>
              </div>
              <div className={widget.show(2)}>
                <div className="v2">
                  <Photo
                    name={c.site.photo2}
                    alt=""
                    sizes="(max-width: 640px) 80vw, (max-width: 1100px) 70vw, 540px"
                    style={{ objectPosition: "50% 40%" }}
                  />
                  <div>
                    <h3>{c.site.title3}</h3>
                    <span className="bk">{c.site.text5}</span>
                    <span className="bd">
                      <b>{c.site.label7}</b>
                      <Stars n={5} label={c.site.label8} />
                      <small>{c.site.note}</small>
                    </span>
                  </div>
                </div>
              </div>
              <div className={widget.show(3)}>
                <div className="v3">
                  <h3>{c.site.title4}</h3>
                  <div>
                    {c.site.items3.map((item, i) => (
                      <figure key={i}>
                        <Stars n={5} label={c.site.label9} />
                        <p>{item.text}</p>
                        <small>{item.note}</small>
                      </figure>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** What the phone next to the last button shows. */
/** Who sent whom. Pick a face to see what came through them. */
function Friends() {
  const { chosen, reward, isBelow, person, count, spent, earned } = useFriends();
  return (
    <section className="sec" id="friends">
      <div className="wrap">
        <div className="two">
          <div className="cx-hd">
            <span className="tag">
              <span className="chip mint">
                <Icon name="handshake" />
              </span>
              {c.friends.tag}
            </span>
            <h2>{lines(c.friends.title)}</h2>
          </div>
          <p className="lead">{c.friends.lead}</p>
        </div>
        <div className="rf-w">
          <div className="ph">
            <Photo
              name={c.friends.photo}
              alt={c.friends.alt}
              sizes="(max-width: 1180px) 130vw, 990px"
              style={{ objectPosition: "30% 50%" }}
            />
            <div className="lk">
              <p className="bub">{c.friends.text}</p>
              <span>
                <Icon name="link-simple" />
                {c.friends.link}
              </span>
            </div>
          </div>
          <div className="tr">
            <svg viewBox="0 0 700 540" preserveAspectRatio="none" aria-hidden="true">
              {friends.map(
                (friend, i) =>
                  friend.from !== undefined && (
                    <path
                      key={i}
                      className={cx(isBelow(i) && !chosen.is(i) && "on")}
                      pathLength="1"
                      style={css({ "--k": i })}
                      d={branch(i)}
                    />
                  ),
              )}
            </svg>
            {friends.map((friend, i) => (
              <button
                key={i}
                type="button"
                className={cx(!i && "big", !isBelow(i) && "dim")}
                style={{ left: `${friend.x}%`, top: `${friend.y}%` }}
                aria-pressed={chosen.is(i)}
                onClick={chosen.pick(i)}
              >
                <Photo name={friend.photo} alt="" sizes={i ? "66px" : "94px"} className="face" />
                <b>{friend.first}</b>
              </button>
            ))}
          </div>
          <div className="pn2" aria-live="polite">
            <div className="who">
              <h3>{person.name}</h3>
              <p>{person.note}</p>
            </div>
            <dl>
              <div>
                <dt>{c.friends.term}</dt>
                <dd>{count}</dd>
              </div>
              <div>
                <dt>{c.friends.term2}</dt>
                <dd>{spent}</dd>
              </div>
              <div className="g">
                <dt>{c.friends.term3}</dt>
                <dd>{earned}</dd>
              </div>
            </dl>
            <div className="rw2">
              <small>{c.friends.aria}</small>
              <div className="tg" role="group" aria-label={c.friends.aria}>
                {c.friends.buttons.map((text, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={reward.is(i)}
                    onClick={reward.pick(i)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
              <Photo name={item.photo} alt="" sizes="38px" className="face" />
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
