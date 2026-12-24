import { type ComponentType } from "react";
import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { ReputationScreen } from "@/screens/reputation";
import { ReviewRepliesScreen } from "@/screens/review-replies";
import { ReviewRequestsScreen } from "@/screens/review-requests";
import { ReviewWallScreen } from "@/screens/review-wall";
import { reviewManager as c } from "@/content/pages/review-manager";
import { usePick, useRail, useScenes } from "@/lib/behaviour";
import { cx, oneLine, times } from "@/lib/ui";
import { CostCalculator } from "@/sections/CostCalculator";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { RoleJobs } from "@/sections/RoleJobs";
import { RolePlanTeam } from "@/sections/RolePlanTeam";
import { RoleTeam } from "@/sections/RoleTeam";
import { clock, useRating } from "./review-manager.state";
import "@/styles/roles.css";
import "@/styles/pages/review-manager.css";

const screens: Record<string, ComponentType> = {
  "review-requests": ReviewRequestsScreen,
  "review-replies": ReviewRepliesScreen,
  reputation: ReputationScreen,
  "review-wall": ReviewWallScreen,
};

export function ReviewManagerPage() {
  return (
    <>
      <Hero />
      <Why />
      <Story />
      <RoleJobs c={c.what} screens={screens} />
      <Try />
      <Trades />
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
            <span className="chip butter">
              <Icon name="star" />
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
              <Icon name="chat-circle-text" />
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
                <Icon name="check-circle" />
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
                <div className="lines tall">
                  <p className={cx(hero.line(i, 0), "bub me")}>{item.text}</p>
                  <div className={cx(hero.line(i, 1), "rvc")}>
                    <Stars n={5} label={c.hero.label} />
                    <p>{item.text2}</p>
                  </div>
                  <p className={cx(hero.line(i, 2), "bub me")}>{item.text3}</p>
                </div>
              </div>
              <div className={cx("bkd", hero.finished(i))}>
                <span className="chip butter">
                  <Icon name="star" />
                </span>
                <span>
                  <b>{item.label2}</b>
                  <small>{item.note2}</small>
                </span>
                <span className="ok">{c.hero.status}</span>
              </div>
            </div>
          ))}
          <div className={cx("trade", hero.show(2))}>
            <Photo
              name={c.hero.photo2}
              alt={c.hero.alt}
              sizes="(max-width: 640px) 250vw, (max-width: 1100px) 105vw, 940px"
              className="ph0"
              style={{ objectPosition: "70% 50%" }}
              eager
              priority="low"
            />
            <span className="busy">
              <Icon name="check-circle" />
              {c.hero.busy}
            </span>
            <div className="callc">
              <div className="who">
                <Photo name={c.hero.photo3} alt="" sizes="44px" className="face" />
                <span>
                  <b>{c.hero.label2}</b>
                  <small>{c.hero.note}</small>
                </span>
                <time>{hero.time(2)}</time>
              </div>
              <div className="lines tall">
                <p className={cx(hero.line(2, 0), "bub me")}>{c.hero.text}</p>
                <div className={cx(hero.line(2, 1), "rvc")}>
                  <span className="stars" role="img" aria-label={c.hero.aria}>
                    {times(3, (i) => (
                      <Icon key={i} name="star-f" />
                    ))}
                    <span className="dim">
                      <Icon name="star-f" />
                      <Icon name="star-f" />
                    </span>
                  </span>
                  <p>{c.hero.text2}</p>
                </div>
                <p className={cx(hero.line(2, 2), "bub me")}>{c.hero.text3}</p>
              </div>
            </div>
            <div className={cx("bkd", hero.finished(2))}>
              <span className="chip butter">
                <Icon name="hand-waving" />
              </span>
              <span>
                <b>{c.hero.label3}</b>
                <small>{c.hero.note2}</small>
              </span>
              <span className="ok">{c.hero.status2}</span>
            </div>
          </div>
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
  const calc = useRating();
  return <CostCalculator c={c.why} calc={calc} />;
}

function Story() {
  return (
    <section className="sec" id="story">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="trend-up" />
            </span>
            {c.story.tag}
          </span>
          <h2>{c.story.title}</h2>
          <p className="lead">{c.story.lead}</p>
        </div>
        <div className="ba">
          <div className="lst2 old">
            <span className="mon">{c.story.text}</span>
            <div className="ltop">
              <Photo
                name={c.story.photo}
                alt=""
                sizes="(max-width: 640px) 85vw, (max-width: 1100px) 35vw, 420px"
                style={{ objectPosition: "50% 30%" }}
              />
              <div>
                <h3>{c.story.title2}</h3>
                <p>
                  <b>{c.story.label}</b>
                  <span className="stars" role="img" aria-label={c.story.aria}>
                    {times(4, (i) => (
                      <Icon key={i} name="star-f" />
                    ))}
                    <span className="dim">
                      <Icon name="star-f" />
                    </span>
                  </span>
                  <span>{c.story.text2}</span>
                </p>
                <small>{c.story.note}</small>
              </div>
            </div>
            <ul>
              <li>
                <Icon name="clock-counter-clockwise" />
                {c.story.text3}
              </li>
              <li>
                <Icon name="chat-circle-slash" />
                {c.story.text4}
              </li>
            </ul>
            <p className="lq">{c.story.text5}</p>
          </div>
          <span className="arw">
            <Icon name="arrow-right-b" />
          </span>
          <div className="lst2 new">
            <span className="mon">{c.story.text6}</span>
            <div className="ltop">
              <Photo
                name={c.story.photo2}
                alt=""
                sizes="(max-width: 640px) 85vw, (max-width: 1100px) 45vw, 460px"
                style={{ objectPosition: "50% 30%" }}
              />
              <div>
                <h3>{c.story.title3}</h3>
                <p>
                  <b>{c.story.label2}</b>
                  <Stars n={5} label={c.story.label3} />
                  <span>{c.story.text7}</span>
                </p>
                <small>{c.story.note2}</small>
              </div>
            </div>
            <ul>
              <li>
                <Icon name="clock" />
                {c.story.text8}
              </li>
              <li>
                <Icon name="chat-circle-text" />
                {c.story.text9}
              </li>
            </ul>
            <p className="lq">{c.story.text10}</p>
          </div>
        </div>
      </div>
    </section>
  );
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
            <div className="tabs3">
              <button type="button" aria-pressed={example.is(0)} onClick={example.pick(0)}>
                <Stars n={5} label={c.try.label} />
                <span className="sr">{c.try.label2}</span>
              </button>
              {c.try.buttons.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={example.is(i + 1)}
                  onClick={example.pick(i + 1)}
                >
                  <span className="stars" role="img" aria-label={item.aria}>
                    {times(item.count, (j) => (
                      <Icon key={j} name="star-f" />
                    ))}
                    <span className="dim">
                      {times(item.count2, (j) => (
                        <Icon key={j} name="star-f" />
                      ))}
                    </span>
                  </span>
                  <span className="sr">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="out">
            <div className={cx("rvt", example.show(0))}>
              <div className="rvc big">
                <Stars n={5} label={c.try.label3} />
                <p>{c.try.text2}</p>
                <small>{c.try.note}</small>
              </div>
              <div className="rp">
                <small>
                  <Icon name="chat-circle-text" />
                  {c.try.note2}
                </small>
                <p>{c.try.text3}</p>
              </div>
              <p className="wn">
                <Icon name="check-circle" />
                {c.try.text4}
              </p>
            </div>
            {c.try.items.map((item, i) => (
              <div key={i} className={cx("rvt", example.show(i + 1))}>
                <div className="rvc big">
                  <span className="stars" role="img" aria-label={item.aria}>
                    {times(item.count, (j) => (
                      <Icon key={j} name="star-f" />
                    ))}
                    <span className="dim">
                      {times(item.count2, (j) => (
                        <Icon key={j} name="star-f" />
                      ))}
                    </span>
                  </span>
                  <p>{item.text}</p>
                  <small>{item.note}</small>
                </div>
                <div className="rp">
                  <small>
                    <Icon name="chat-circle-text" />
                    {c.try.note3}
                  </small>
                  <p>{item.text2}</p>
                </div>
                <p className="wn w">
                  <Icon name="hand-waving" />
                  {item.text3}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Trades() {
  const rail = useRail<HTMLUListElement>();
  return (
    <section className="sec" id="trades" style={{ overflow: "hidden" }}>
      <div className="wrap">
        <div className="rowh">
          <div>
            <span className="tag">
              <span className="chip sky">
                <Icon name="storefront" />
              </span>
              {c.trades.tag}
            </span>
            <h2>{c.trades.title}</h2>
            <p className="lead" style={{ maxWidth: 600 }}>
              {c.trades.lead}
            </p>
          </div>
          <div className="arrows">
            <button type="button" aria-label={c.trades.aria} onClick={rail.back}>
              <Icon name="arrow-right-b" />
            </button>
            <button type="button" aria-label={c.trades.aria2} onClick={rail.next}>
              <Icon name="arrow-right-b" />
            </button>
          </div>
        </div>
      </div>
      <ul className="rail" ref={rail.ref} aria-label={oneLine(c.trades.title)} tabIndex={0}>
        {c.trades.rail.map((item, i) => (
          <li key={i}>
            <Photo
              name={item.photo}
              alt=""
              sizes="(max-width: 640px) 170vw, (max-width: 1100px) 95vw, 760px"
              style={{ objectPosition: item.pos }}
            />
            <h3>{item.title}</h3>
            <div className="rvc">
              <Stars n={5} label={c.trades.label} />
              <p>{item.text}</p>
            </div>
            <p className="bub me">{item.text2}</p>
          </li>
        ))}
        <li>
          <Photo
            name={c.trades.photo}
            alt=""
            sizes="(max-width: 640px) 170vw, (max-width: 1100px) 95vw, 760px"
            style={{ objectPosition: "50% 50%" }}
          />
          <h3>{c.trades.title2}</h3>
          <div className="rvc">
            <span className="stars" role="img" aria-label={c.trades.aria3}>
              {times(4, (i) => (
                <Icon key={i} name="star-f" />
              ))}
              <span className="dim">
                <Icon name="star-f" />
              </span>
            </span>
            <p>{c.trades.text}</p>
          </div>
          <p className="bub me">{c.trades.text2}</p>
        </li>
        <li>
          <Photo
            name={c.trades.photo2}
            alt=""
            sizes="(max-width: 640px) 170vw, (max-width: 1100px) 95vw, 760px"
            style={{ objectPosition: "40% 30%" }}
          />
          <h3>{c.trades.title3}</h3>
          <div className="rvc">
            <Stars n={5} label={c.trades.label2} />
            <p>{c.trades.text3}</p>
          </div>
          <p className="bub me">{c.trades.text4}</p>
        </li>
      </ul>
    </section>
  );
}

/** What the phone next to the last button shows. */
function Phone() {
  return (
    <div className="phone">
      <div className="sc">
        <span className="isl" />
        <div className="rvp">
          <small>{c.phone.note}</small>
          <b>{c.phone.label}</b>
          <Stars n={5} label={c.phone.label2} />
          <span>{c.phone.text}</span>
        </div>
        <div className="tr">
          <p className="bub">{c.phone.text2}</p>
          <p className="bub me">{c.phone.text3}</p>
        </div>
      </div>
    </div>
  );
}
