import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { AppLogo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { InboxHandoverScreen } from "@/screens/inbox-handover";
import { InboxEmailScreen } from "@/screens/inbox-email";
import { InboxTextScreen } from "@/screens/inbox-text";
import { WebChatScreen } from "@/screens/web-chat";
import { messenger as c } from "@/content/pages/messenger";
import { usePick, useScenes } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { CostCalculator } from "@/sections/CostCalculator";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { RoleJobs } from "@/sections/RoleJobs";
import { RolePlan } from "@/sections/RolePlan";
import { RoleTeam } from "@/sections/RoleTeam";
import { RoleTrades } from "@/sections/RoleTrades";
import { clock, useReplyTime } from "./messenger.state";
import "@/styles/roles.css";
import "@/styles/social.css";
import "@/styles/pages/messenger.css";

const screens: Record<string, ComponentType> = {
  "inbox-text": InboxTextScreen,
  "web-chat": WebChatScreen,
  "inbox-email": InboxEmailScreen,
  "inbox-handover": InboxHandoverScreen,
};

export function MessengerPage() {
  return (
    <>
      <Hero />
      <Why />
      <RoleJobs c={c.what} screens={screens} />
      <Day />
      <Social />
      <Try />
      <RoleTrades c={c.trades} />
      <OwnerClip c={c.clip} />
      <RolePlan c={c.plan} />
      <RoleTeam c={c.team} />
      <Faq c={c.faq} paddingTop="20px" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  const hero = useScenes(clock);
  return (
    <section className="hero rhero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 385vw, (max-width: 1100px) 185vw, 1440px"
          eager
        />
      </div>
      <div className="wrap rh">
        <div className="copy">
          <span className="tag">
            <span className="chip sky">
              <Icon name="chat-circle-dots" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#try">
              <Icon name="chat-circle-dots" />
              {c.hero.button2}
            </a>
          </div>
          <ul className="facts">
            {c.hero.facts.map((item, i) => (
              <li key={i} className="ck">
                <Icon name="check-circle" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={cx("live", hero.still)} ref={hero.box}>
          {c.hero.live.map((item, i) => (
            <div key={i} className={cx("trade", hero.show(i))}>
              <Photo
                name={item.photo}
                alt={item.alt}
                sizes="(max-width: 640px) 250vw, (max-width: 1100px) 105vw, 940px"
                className="ph0"
                style={{ objectPosition: item.pos }}
                eager
                priority={i ? "low" : "high"}
              />
              <span className="busy">
                <Icon name={item.icon} />
                {item.busy}
              </span>
              <div className="callc">
                <div className="who">
                  <Photo name={item.photo2} alt="" sizes="44px" className="face" />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <time>{hero.time(i)}</time>
                </div>
                <div className="chs">
                  {item.items.map((sub, j) => (
                    <span key={j} className={sub.kind}>
                      <Icon name={sub.icon} />
                      {sub.text}
                    </span>
                  ))}
                </div>
                <div className="lines">
                  {item.lines.map((sub, j) => (
                    <p key={j} className={cx("bub", sub.kind, hero.line(i, j))}>
                      {sub.text}
                    </p>
                  ))}
                </div>
              </div>
              <div className={cx("bkd", hero.finished(i))}>
                <span className="chip mint">
                  <Icon name="calendar-check" />
                </span>
                <span>
                  <b>{item.label2}</b>
                  <small>{item.note2}</small>
                </span>
                <span className="ok">{c.hero.status}</span>
              </div>
            </div>
          ))}
          <div className="picks">
            {c.hero.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={hero.is(i)} onClick={hero.pick(i)}>
                {item}
              </button>
            ))}
            <PlayToggle className="pz" player={hero} pause={c.hero.pause} play={c.hero.play} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const calc = useReplyTime();
  return <CostCalculator c={c.why} calc={calc} />;
}

function Day() {
  return (
    <section className="sec" id="day">
      <div className="wrap">
        <div className="dayw">
          <div className="dh1">
            <div>
              <span className="tag">
                <span className="chip sky">
                  <Icon name="clock" />
                </span>
                {c.day.tag}
              </span>
              <h2>{c.day.title}</h2>
            </div>
            <p className="lead">{c.day.lead}</p>
          </div>
          <div className="dayc">
            <div className="lgd">
              <span>
                <i className="o" />
                {c.day.text}
              </span>
              <span>
                <i className="c" />
                {c.day.text2}
              </span>
            </div>
            <ol className="bars">
              {c.day.bars.map((item, i) => (
                <li key={i} className={item.kind}>
                  <b>{item.label}</b>
                  <i style={{ height: item.height }} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="stat3">
            {c.day.list.map((item, i) => (
              <li key={i}>
                <b>{item.label}</b>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Late in the evening: the messages on one side, what is left for the owner in the morning on the other. */
function Social() {
  const { is, show, pick } = usePick();
  return (
    <section className="sec" id="social">
      <div className="wrap">
        <div className="so-dm">
          <div className="ph">
            <Photo
              name={c.social.photo}
              alt={c.social.alt}
              sizes="(max-width: 960px) 100vw, 830px"
              style={{ objectPosition: "0 24%" }}
            />
            <div className="t">
              <span className="tag">
                <span className="chip sky">
                  <Icon name="chat-circle-dots" />
                </span>
                {c.social.tag}
              </span>
              <h2>{lines(c.social.title)}</h2>
              <p>{c.social.text}</p>
            </div>
            <div className="am">
              <header>
                <Icon name="coffee" />
                <b>{c.social.label}</b>
              </header>
              <ul>
                {c.social.list.map((item, i) => (
                  <li key={i} className={item.kind}>
                    <Icon name={item.icon} />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="dm">
            <div className="picks so-nt" role="group" aria-label={c.social.aria}>
              {c.social.threads.map((item, i) => (
                <button key={i} type="button" aria-pressed={is(i)} onClick={pick(i)}>
                  <AppLogo name={item.logo} alt="" />
                  {item.button}
                </button>
              ))}
            </div>
            {c.social.threads.map((item, i) => (
              <div key={i} className={cx("sk", `k${i}`, show(i))}>
                <header>
                  <Photo name={item.photo} alt="" sizes="46px" className="face" />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </header>
                <div className="th">
                  {item.list.map((line, k) => (
                    <p key={k} className={cx("bub", line.kind)}>
                      {line.text}
                    </p>
                  ))}
                </div>
                <p className="rs">
                  <span className="chip mint">
                    <Icon name="calendar-check" />
                  </span>
                  <span>
                    <b>{item.title}</b>
                    <small>{item.text}</small>
                  </span>
                  <span className="ok">{c.social.status}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Try() {
  const example = usePick();
  return (
    <section className="sec" id="try" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="callme tryb">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="hand-pointing" />
              </span>
              {c.try.tag}
            </span>
            <h2>{c.try.title}</h2>
            <p>{c.try.text}</p>
            <div className="tabs3">
              {c.try.buttons.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={example.is(i)}
                  onClick={example.pick(i)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="out">
            <div className="chatw">
              <header>
                <Photo name={c.try.photo} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.try.label}</b>
                  <small>{c.try.note}</small>
                </span>
              </header>
              <div className="chatb">
                <p className="bub">{c.try.text2}</p>
                {c.try.chatb.map((item, i) => (
                  <div key={i} className={cx("ex", example.show(i))}>
                    <p className="bub me">{item.text}</p>
                    <p className="bub">{item.text2}</p>
                  </div>
                ))}
              </div>
              <footer>
                <Icon name="chat-text" />
                {c.try.text3}
              </footer>
            </div>
          </div>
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
        <Photo name={c.phone.photo} alt="" sizes="86px" className="big" />
        <div>
          <h3>{c.phone.title}</h3>
          <small>{c.phone.note}</small>
        </div>
        <div className="tr">
          {c.phone.items.map((item, i) => (
            <p key={i} className={cx("bub", item.kind)}>
              {item.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
