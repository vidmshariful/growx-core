import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { CalendarWeekScreen } from "@/screens/calendar-week";
import { InboxMissedCallScreen } from "@/screens/inbox-missed-call";
import { ContactRecordScreen } from "@/screens/contact-record";
import { CallLogScreen } from "@/screens/call-log";
import { receptionist as c } from "@/content/pages/receptionist";
import { site } from "@/content/site";
import { useScenes } from "@/lib/behaviour";
import { cx, times } from "@/lib/ui";
import { CallReceptionist } from "@/sections/CallReceptionist";
import { CostCalculator } from "@/sections/CostCalculator";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { RoleJobs } from "@/sections/RoleJobs";
import { RolePlan } from "@/sections/RolePlan";
import { RoleTeam } from "@/sections/RoleTeam";
import { RoleTrades } from "@/sections/RoleTrades";
import { clock, useMissedCalls } from "./receptionist.state";
import "@/styles/roles.css";
import "@/styles/pages/receptionist.css";

const screens: Record<string, ComponentType> = {
  "call-log": CallLogScreen,
  "calendar-week": CalendarWeekScreen,
  "inbox-missed-call": InboxMissedCallScreen,
  "contact-record": ContactRecordScreen,
};

export function ReceptionistPage() {
  return (
    <>
      <Hero />
      <Why />
      <RoleJobs c={c.what} screens={screens} />
      <RoleTrades c={c.trades} />
      <OwnerClip c={c.clip} />
      <RolePlan c={c.plan} />
      <CallReceptionist c={c.call} />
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
            <span className="chip mint">
              <Icon name="phone-call" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href={site.contact.phoneHref}>
              <Icon name="phone-call" />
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
                <Icon name="hand-palm" />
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
                <span className="wave" aria-hidden="true">
                  {times(38, (j) => (
                    <i key={j} />
                  ))}
                </span>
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
  const calc = useMissedCalls();
  return <CostCalculator c={c.why} calc={calc} />;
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
        <span className="wave" aria-hidden="true">
          {times(12, (i) => (
            <i key={i} />
          ))}
        </span>
        <div className="tr">
          <p className="bub">{c.phone.text}</p>
          <p className="bub me">{c.phone.text2}</p>
        </div>
      </div>
    </div>
  );
}
