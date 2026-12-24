import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { Range } from "@/components/Controls";
import { CalendarWeekScreen } from "@/screens/calendar-week";
import { BookingPageScreen } from "@/screens/booking-page";
import { BookingRulesScreen } from "@/screens/booking-rules";
import { CalendarTeamScreen } from "@/screens/calendar-team";
import { calendar as c } from "@/content/pages/calendar";
import { cx, lines, stop, times } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { PartJobs } from "@/sections/PartJobs";
import { useRules, useSlot } from "./calendar.state";
import "@/styles/platform.css";
import "@/styles/pages/calendar.css";

const screens: Record<string, ComponentType> = {
  "calendar-team": CalendarTeamScreen,
  "booking-page": BookingPageScreen,
  "booking-rules": BookingRulesScreen,
  "calendar-week": CalendarWeekScreen,
};

export function CalendarPage() {
  return (
    <div className="crm">
      <Hero />
      <Rules />
      <Reminders />
      <Ways />
      <PartJobs c={c.what} screens={screens} />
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
  const slot = useSlot();
  return (
    <section className="hero ca-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 440vw, (max-width: 1100px) 185vw, 1480px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="ca-top">
          <div>
            <span className="tag">
              <span className="chip sky">
                <Icon name="calendar-check" />
              </span>
              {c.hero.tag}
            </span>
            <h1>{lines(c.hero.title)}</h1>
          </div>
          <div>
            <p className="lead">{c.hero.lead}</p>
            <div className="acts">
              <SiteLink className="btn b1" to="demo">
                {c.hero.button}
              </SiteLink>
              <a className="btn b2" href="#rules">
                <Icon name="sliders-horizontal" />
                {c.hero.button2}
              </a>
            </div>
          </div>
        </div>
        <div className="ca-ph">
          <Photo
            name={c.hero.photo2}
            alt=""
            sizes="(max-width: 640px) 120vw, (max-width: 1100px) 115vw, 1200px"
            style={{ objectPosition: "50% 42%" }}
            eager
          />
          <div className={cx("ca-msg", slot.okClass)}>
            <small>{c.hero.note}</small>
            <p className="bub">
              {c.hero.text[0]}
              {slot.when}
              {c.hero.text[1]}
            </p>
            <p className="bub me">{c.hero.text2}</p>
          </div>
          <div className="ca-bk">
            <header>
              <span className="lg">{c.hero.text3}</span>
              <span>
                <b>{c.hero.label}</b>
                <small>{c.hero.note2}</small>
              </span>
            </header>
            <div className={cx("ca-p0", slot.panel(0))}>
              <p className="lb">{c.hero.text4}</p>
              <div className="ca-dy">
                {c.hero.buttons.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={slot.isDay(i)}
                    onClick={slot.pickDay(i)}
                  >
                    <small>{item.note}</small>
                    <b>{item.label}</b>
                  </button>
                ))}
              </div>
              <p className="lb">{c.hero.text5}</p>
              <div className="ca-ti">
                {c.hero.buttons2.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={slot.isTime(i)}
                    onClick={slot.pickTime(i)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <button type="button" className="btn b1" onClick={slot.book}>
                {slot.button}
              </button>
            </div>
            <div className={cx("ca-p1", slot.panel(1))}>
              <span className="ca-tick">
                <Icon name="check-b" />
              </span>
              <h3>{c.hero.title2}</h3>
              <p>
                {slot.when}
                {c.hero.text6[0]}
                <br />
                {c.hero.text6[1]}
              </p>
              <button type="button" className="btn b2" onClick={slot.reset}>
                {c.hero.button3}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Rules() {
  const rules = useRules();
  return (
    <section className="sec" id="rules">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.rules.title)}</h2>
          <p className="lead">{c.rules.lead}</p>
        </div>
        <div className="ca-ru">
          <form onSubmit={stop}>
            <Range label={c.rules.label} {...rules.row(0)} />
            <Range label={c.rules.label2} {...rules.row(1)} />
            <Range label={c.rules.label3} {...rules.row(2)} />
            <div className="ca-tg">
              <button type="button" aria-pressed={rules.lunch} onClick={rules.flipLunch}>
                <i className="cx-sw" />
                <span>
                  <b>{c.rules.label4}</b>
                  <small>{c.rules.note}</small>
                </span>
              </button>
              <button type="button" aria-pressed={rules.late} onClick={rules.flipLate}>
                <i className="cx-sw" />
                <span>
                  <b>{c.rules.label5}</b>
                  <small>{c.rules.note2}</small>
                </span>
              </button>
            </div>
          </form>
          <div className="ca-day">
            <header>
              <span>
                <b>{c.rules.label6}</b>
                <small>{c.rules.note3}</small>
              </span>
              <span className="n">
                <b>{rules.count}</b>
                {c.rules.text}
              </span>
            </header>
            <div className="ca-tl">
              <div className="hr">
                {c.rules.items.map((item, i) => (
                  <span key={i} style={{ top: item.top }}>
                    {item.text}
                  </span>
                ))}
              </div>
              <div className="cl">
                <div className="bz" style={{ top: "18.18%", height: "9.09%" }}>
                  <b>{c.rules.label7}</b>
                  <span>{c.rules.text2}</span>
                </div>
                <div className="bz" style={{ top: "63.64%", height: "9.09%" }}>
                  <b>{c.rules.label8}</b>
                  <span>{c.rules.text3}</span>
                </div>
                <div
                  className={cx("lu", rules.lunchClass)}
                  style={{ top: "36.36%", height: "9.09%" }}
                >
                  {c.rules.text4}
                </div>
                <div className="cz" style={rules.closedStyle}>
                  {c.rules.text5}
                </div>
                {times(18, (i) => (
                  <div key={i} className={cx("op", rules.slotClass(i))} style={rules.slotStyle(i)}>
                    {rules.slotTime(i)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reminders() {
  return (
    <section className="sec" id="reminders" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ca-rm">
          <div className="skybg">
            <Photo
              name={c.reminders.photo}
              alt=""
              sizes="(max-width: 640px) 610vw, (max-width: 1100px) 170vw, 1200px"
            />
          </div>
          <div className="head">
            <span className="tag">
              <span className="chip butter">
                <Icon name="bell-ringing" />
              </span>
              {c.reminders.tag}
            </span>
            <h2>{lines(c.reminders.title)}</h2>
          </div>
          <ol>
            {c.reminders.list.map((item, i) => (
              <li key={i}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <time>{item.time}</time>
                <div className="ms">
                  {item.items.map((sub, j) => (
                    <p key={j} className={cx("bub", sub.kind)}>
                      {sub.text}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Ways() {
  return (
    <section className="sec" id="ways">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.ways.title)}</h2>
          <p className="lead">{c.ways.lead}</p>
        </div>
        <div className="ca-wy">
          <article>
            <h3>{c.ways.title2}</h3>
            <p className="mut">{c.ways.text}</p>
            <ul className="w1">
              <li className="on">
                <Photo name={c.ways.photo} alt="" sizes="104px" className="face" />
                <b>{c.ways.label}</b>
                <small>{c.ways.note}</small>
              </li>
            </ul>
          </article>
          <article>
            <h3>{c.ways.title3}</h3>
            <p className="mut">{c.ways.text2}</p>
            <ul className="w3">
              {c.ways.list.map((item, i) => (
                <li key={i} className={item.kind}>
                  <Photo name={item.photo} alt="" sizes="66px" className="face" />
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </li>
              ))}
            </ul>
            <p className="nx">
              <Icon name="arrows-clockwise" />
              {c.ways.text3}
            </p>
          </article>
          <article>
            <h3>{c.ways.title4}</h3>
            <p className="mut">{c.ways.text4}</p>
            <ul className="w4">
              {c.ways.list2.map((item, i) => (
                <li key={i} className={item.kind}>
                  <Photo name={item.photo} alt="" sizes="66px" className="face" />
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </li>
              ))}
            </ul>
            <p className="nx">
              <Icon name="heart" />
              {c.ways.text5}
            </p>
          </article>
        </div>
        <div className="ca-wh">
          <p>
            <b>{c.ways.text6[0]}</b>
            {c.ways.text6[1]}
          </p>
          <ul>
            <li>
              <Icon name="browser" />
              {c.ways.text7}
            </li>
            <li>
              <Icon name="map-pin" />
              {c.ways.text8}
            </li>
            <li>
              <AppLogo name="instagram" alt="" />
              {c.ways.text9}
            </li>
            <li>
              <AppLogo name="facebook" alt="" />
              {c.ways.text10}
            </li>
            <li>
              <Icon name="chat-text" />
              {c.ways.text11}
            </li>
            <li>
              <Icon name="qr-code" />
              {c.ways.text12}
            </li>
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
          <h3>{c.phone.title}</h3>
          <small>{c.phone.note}</small>
        </div>
        <ul className="cx-pl cx-ag">
          {c.phone.list.map((item, i) => (
            <li key={i} className={item.kind}>
              <time>{item.time}</time>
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
