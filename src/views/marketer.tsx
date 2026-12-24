import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { EmailResultsScreen } from "@/screens/email-results";
import { OfferPageScreen } from "@/screens/offer-page";
import { SocialPlannerScreen } from "@/screens/social-planner";
import { NewPostScreen } from "@/screens/new-post";
import { marketer as c } from "@/content/pages/marketer";
import { usePick, useScenes } from "@/lib/behaviour";
import { cx, times } from "@/lib/ui";
import { CostCalculator } from "@/sections/CostCalculator";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { RoleJobs } from "@/sections/RoleJobs";
import { RolePlanTeam } from "@/sections/RolePlanTeam";
import { RoleTeam } from "@/sections/RoleTeam";
import { RoleTrades } from "@/sections/RoleTrades";
import { clock, usePostTime } from "./marketer.state";
import "@/styles/roles.css";
import "@/styles/pages/marketer.css";

const screens: Record<string, ComponentType> = {
  "social-planner": SocialPlannerScreen,
  "new-post": NewPostScreen,
  "email-results": EmailResultsScreen,
  "offer-page": OfferPageScreen,
};

export function MarketerPage() {
  return (
    <>
      <Hero />
      <One />
      <Why />
      <RoleJobs c={c.what} screens={screens} />
      <Try />
      <RoleTrades c={c.trades} />
      <OwnerClip c={c.clip} />
      <RolePlanTeam c={c.plan} />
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
              <Icon name="megaphone-simple" />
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
              <Icon name="image" />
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
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon2} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <time>{hero.time(i)}</time>
                </div>
                <div className="lines tall">
                  <p className={cx(hero.line(i, 0), "bub")}>{item.text}</p>
                  <div className={cx(hero.line(i, 1), "pmini")}>
                    <Photo
                      name={item.photo2}
                      alt=""
                      sizes="99px"
                      style={{ objectPosition: "50% 40%" }}
                    />
                    <span>
                      <b>
                        <AppLogo name="facebook" alt="" className="lgi" />
                        <AppLogo name="instagram" alt="" className="lgi" />
                        {c.hero.label}
                      </b>
                      {item.text2}
                    </span>
                  </div>
                  <p className={cx(hero.line(i, 2), "stp0")}>
                    <b>{item.text3[0]}</b>
                    <span>
                      <Icon name={item.icon3} />
                      {item.text3[1]}
                    </span>
                  </p>
                  <p className={cx(hero.line(i, 3), "bub")}>{item.text4}</p>
                </div>
              </div>
              <div className={cx("bkd", hero.finished(i))}>
                <span className="chip mint">
                  <Icon name={item.icon4} />
                </span>
                <span>
                  <b>{item.label2}</b>
                  <small>{item.note2}</small>
                </span>
                <span className="ok">{item.status}</span>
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

function One() {
  return (
    <section className="sec" id="one">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="image" />
            </span>
            {c.one.tag}
          </span>
          <h2>{c.one.title}</h2>
          <p className="lead">{c.one.lead}</p>
        </div>
        <div className="onep">
          <figure className="src">
            <Photo
              name={c.one.photo}
              alt={c.one.alt}
              sizes="(max-width: 640px) 130vw, (max-width: 1100px) 95vw, 880px"
              style={{ objectPosition: "68% 50%" }}
            />
            <figcaption>
              <Icon name="device-mobile-camera" />
              <span>
                <b>{c.one.label}</b>
                <small>{c.one.note}</small>
              </span>
            </figcaption>
          </figure>
          <ul className="outs">
            <li className="po">
              <span className="kd">
                <AppLogo name="facebook" alt="" className="lgi" />
                <AppLogo name="instagram" alt="" className="lgi" />
                {c.one.text}
              </span>
              <Photo
                name={c.one.photo2}
                alt=""
                sizes="(max-width: 640px) 85vw, (max-width: 1100px) 45vw, 300px"
                style={{ objectPosition: "40% 60%" }}
              />
              <p>{c.one.text2}</p>
            </li>
            <li className="em">
              <span className="kd">
                <Icon name="envelope-simple" />
                {c.one.text3}
              </span>
              <small className="frm">{c.one.note2}</small>
              <h3>{c.one.title2}</h3>
              <p>{c.one.text4}</p>
              <span className="btn b1 bs">{c.one.text5}</span>
            </li>
            <li className="tx1">
              <span className="kd">
                <Icon name="chat-text" />
                {c.one.text6}
              </span>
              {c.one.items.map((item, i) => (
                <p key={i} className={cx("bub", item.kind)}>
                  {item.text}
                </p>
              ))}
            </li>
            <li className="pg1">
              <span className="kd">
                <Icon name="layout" />
                {c.one.text7}
              </span>
              <div className="mw">
                {times(3, (i) => (
                  <i key={i} />
                ))}
              </div>
              <h3>{c.one.title3}</h3>
              <small>{c.one.note3}</small>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const calc = usePostTime();
  return <CostCalculator c={c.why} calc={calc} />;
}

function Try() {
  const example = usePick();
  return (
    <section className="sec" id="try">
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
            <div className="phs">
              {c.try.buttons.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={example.is(i)}
                  onClick={example.pick(i)}
                >
                  <Photo
                    name={item.photo}
                    alt=""
                    sizes="(max-width: 640px) 35vw, (max-width: 1100px) 30vw, 180px"
                    style={{ objectPosition: item.pos }}
                  />
                  <span>{item.text}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="out">
            {c.try.items.map((item, i) => (
              <div key={i} className={cx("wkp", example.show(i))}>
                <div className="wp">
                  <small>
                    <AppLogo name="facebook" alt="" className="lgi" />
                    <AppLogo name="instagram" alt="" className="lgi" />
                    {c.try.note}
                  </small>
                  <Photo
                    name={item.photo}
                    alt=""
                    sizes="(max-width: 640px) 85vw, (max-width: 1100px) 40vw, 340px"
                    style={{ objectPosition: item.pos }}
                  />
                  <p>{item.text}</p>
                </div>
                <div className="we">
                  <small>
                    <Icon name="envelope-simple" />
                    {c.try.note2}
                  </small>
                  <b>{item.label}</b>
                  <p>{item.text2}</p>
                </div>
                <div className="we">
                  <small>
                    <Icon name="chat-text" />
                    {c.try.note3}
                  </small>
                  <p>{item.text3}</p>
                </div>
              </div>
            ))}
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
        <div className="pph">
          <Photo
            name={c.phone.photo}
            alt=""
            sizes="(max-width: 640px) 65vw, (max-width: 1100px) 35vw, 260px"
            style={{ objectPosition: "45% 50%" }}
          />
          <p>
            <b>{c.phone.text[0]}</b>
            {c.phone.text[1]}
          </p>
        </div>
        <div className="tr">
          <p className="bub me">{c.phone.text2}</p>
        </div>
      </div>
    </div>
  );
}
