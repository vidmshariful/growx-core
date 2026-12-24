import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { QuotesBoardScreen } from "@/screens/quotes-board";
import { FollowUpPlanScreen } from "@/screens/follow-up-plan";
import { PastCustomersScreen } from "@/screens/past-customers";
import { InboxQuoteReplyScreen } from "@/screens/inbox-quote-reply";
import { followUpRep as c } from "@/content/pages/follow-up-rep";
import { usePick, useScenes } from "@/lib/behaviour";
import { cx } from "@/lib/ui";
import { CostCalculator } from "@/sections/CostCalculator";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { RoleJobs } from "@/sections/RoleJobs";
import { RoleTeam } from "@/sections/RoleTeam";
import { RoleTrades } from "@/sections/RoleTrades";
import { clock, useOpenQuotes } from "./follow-up-rep.state";
import "@/styles/roles.css";
import "@/styles/pages/follow-up-rep.css";

const screens: Record<string, ComponentType> = {
  "quotes-board": QuotesBoardScreen,
  "follow-up-plan": FollowUpPlanScreen,
  "inbox-quote-reply": InboxQuoteReplyScreen,
  "past-customers": PastCustomersScreen,
};

export function FollowUpRepPage() {
  return (
    <>
      <Hero />
      <Why />
      <Nine />
      <RoleJobs c={c.what} screens={screens} />
      <Try />
      <RoleTrades c={c.trades} />
      <OwnerClip c={c.clip} />
      <Plan />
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
            <span className="chip peach">
              <Icon name="arrows-clockwise" />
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
              <Icon name="list-checks" />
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
          <div className={cx("trade", hero.show(0))}>
            <Photo
              name={c.hero.photo2}
              alt={c.hero.alt}
              sizes="(max-width: 640px) 250vw, (max-width: 1100px) 105vw, 940px"
              className="ph0"
              style={{ objectPosition: "72% 50%" }}
              eager
              priority="high"
            />
            <span className="busy">
              <Icon name="hammer" />
              {c.hero.busy}
            </span>
            <div className="callc">
              <div className="who">
                <Photo name={c.hero.photo3} alt="" sizes="44px" className="face" />
                <span>
                  <b>{c.hero.label}</b>
                  <small>{c.hero.note}</small>
                </span>
                <time>{hero.time(0)}</time>
              </div>
              <div className="lines tall">
                {c.hero.tall.map((item, i) => (
                  <p key={i} className={cx(hero.line(0, i), "stp0")}>
                    <b>{item.text[0]}</b>
                    <span>
                      <Icon name={item.icon} />
                      {item.text[1]}
                    </span>
                  </p>
                ))}
                <p className={cx(hero.line(0, 3), "bub")}>{c.hero.text}</p>
              </div>
            </div>
            <div className={cx("bkd", hero.finished(0))}>
              <span className="chip peach">
                <Icon name="seal-check" />
              </span>
              <span>
                <b>{c.hero.label2}</b>
                <small>{c.hero.note2}</small>
              </span>
              <span className="ok">{c.hero.status}</span>
            </div>
          </div>
          <div className={cx("trade", hero.show(1))}>
            <Photo
              name={c.hero.photo4}
              alt={c.hero.alt2}
              sizes="(max-width: 640px) 315vw, (max-width: 1100px) 130vw, 1180px"
              className="ph0"
              style={{ objectPosition: "58% 50%" }}
              eager
              priority="low"
            />
            <span className="busy">
              <Icon name="wrench" />
              {c.hero.busy2}
            </span>
            <div className="callc">
              <div className="who">
                <Photo name={c.hero.photo5} alt="" sizes="44px" className="face" />
                <span>
                  <b>{c.hero.label3}</b>
                  <small>{c.hero.note3}</small>
                </span>
                <time>{hero.time(1)}</time>
              </div>
              <div className="lines tall">
                <p className={cx(hero.line(1, 0), "stp0")}>
                  <b>{c.hero.text2[0]}</b>
                  <span>
                    <Icon name="chat-text" />
                    {c.hero.text2[1]}
                  </span>
                </p>
                <p className={cx(hero.line(1, 1), "bub")}>{c.hero.text3}</p>
                <p className={cx(hero.line(1, 2), "stp0")}>
                  <b>{c.hero.text4[0]}</b>
                  <span>
                    <Icon name="chat-text" />
                    {c.hero.text4[1]}
                  </span>
                </p>
                <p className={cx(hero.line(1, 3), "bub")}>{c.hero.text5}</p>
              </div>
            </div>
            <div className={cx("bkd", hero.finished(1))}>
              <span className="chip peach">
                <Icon name="calendar-check" />
              </span>
              <span>
                <b>{c.hero.label4}</b>
                <small>{c.hero.note4}</small>
              </span>
              <span className="ok">{c.hero.status2}</span>
            </div>
          </div>
          <div className={cx("trade", hero.show(2))}>
            <Photo
              name={c.hero.photo6}
              alt={c.hero.alt3}
              sizes="(max-width: 640px) 205vw, (max-width: 1100px) 95vw, 760px"
              className="ph0"
              style={{ objectPosition: "45% 50%" }}
              eager
              priority="low"
            />
            <span className="busy">
              <Icon name="palette" />
              {c.hero.busy3}
            </span>
            <div className="callc">
              <div className="who">
                <Photo name={c.hero.photo7} alt="" sizes="44px" className="face" />
                <span>
                  <b>{c.hero.label5}</b>
                  <small>{c.hero.note5}</small>
                </span>
                <time>{hero.time(2)}</time>
              </div>
              <div className="lines tall">
                {c.hero.tall2.map((item, i) => (
                  <p key={i} className={cx(hero.line(2, i), "stp0")}>
                    <b>{item.text[0]}</b>
                    <span>
                      <Icon name={item.icon} />
                      {item.text[1]}
                    </span>
                  </p>
                ))}
                <p className={cx(hero.line(2, 2), "bub")}>{c.hero.text6}</p>
                <p className={cx(hero.line(2, 3), "stp0")}>
                  <b>{c.hero.text7[0]}</b>
                  <span>
                    <Icon name="chat-text" />
                    {c.hero.text7[1]}
                  </span>
                </p>
              </div>
            </div>
            <div className={cx("bkd", hero.finished(2))}>
              <span className="chip peach">
                <Icon name="calendar-check" />
              </span>
              <span>
                <b>{c.hero.label6}</b>
                <small>{c.hero.note6}</small>
              </span>
              <span className="ok">{c.hero.status3}</span>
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
  const calc = useOpenQuotes();
  return <CostCalculator c={c.why} calc={calc} />;
}

function Nine() {
  return (
    <section className="sec" id="nine">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip peach">
              <Icon name="calendar-check" />
            </span>
            {c.nine.tag}
          </span>
          <h2>{c.nine.title}</h2>
          <p className="lead">{c.nine.lead}</p>
        </div>
        <ol className="nine">
          {c.nine.nine.map((item, i) => (
            <li key={i} className={item.kind}>
              <div className="when">
                <b>{item.label}</b>
                <small>{item.note}</small>
              </div>
              <span className="dot">
                <Icon name={item.icon} />
              </span>
              <div className="crd">
                <h3>{item.title}</h3>
                <p className={item.kind2}>{item.text}</p>
              </div>
            </li>
          ))}
          <li className="ph">
            <div className="when">
              <b>{c.nine.label}</b>
              <small>{c.nine.note}</small>
            </div>
            <span className="dot">
              <Icon name="envelope-simple" />
            </span>
            <div className="crd">
              <h3>{c.nine.title2}</h3>
              <Photo
                name={c.nine.photo}
                alt={c.nine.alt}
                sizes="(max-width: 640px) 70vw, (max-width: 1100px) 50vw, 200px"
                style={{ objectPosition: "60% 50%" }}
              />
              <p>{c.nine.text}</p>
            </div>
          </li>
          <li className="me">
            <div className="when">
              <b>{c.nine.label2}</b>
              <small>{c.nine.note2}</small>
            </div>
            <span className="dot">
              <Icon name="chat-text" />
            </span>
            <div className="crd">
              <h3>{c.nine.title3}</h3>
              <p className="bub me">{c.nine.text2}</p>
            </div>
          </li>
          <li className="yes">
            <div className="when">
              <b>{c.nine.label3}</b>
              <small>{c.nine.note3}</small>
            </div>
            <span className="dot">
              <Icon name="seal-check" />
            </span>
            <div className="crd">
              <h3>{c.nine.title4}</h3>
              <p className="bub">{c.nine.text3}</p>
            </div>
          </li>
        </ol>
        <p className="stopn">
          <Icon name="hand-palm" />
          {c.nine.text4}
        </p>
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
            {c.try.items.map((item, i) => (
              <ol key={i} className={cx("fu", example.show(i))}>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <small>
                      <Icon name={sub.icon} />
                      {sub.note}
                    </small>
                    <p>{sub.text}</p>
                  </li>
                ))}
                <li className="end0">
                  <Icon name="hand-palm" />
                  {c.try.text2}
                </li>
              </ol>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Plan() {
  return (
    <section className="sec" id="plan">
      <div className="wrap">
        <div className="rules">
          <div className="l">
            <span className="tag">
              <span className="chip peach">
                <Icon name="sliders-horizontal" />
              </span>
              {c.plan.tag}
            </span>
            <h2>{c.plan.title}</h2>
            <p className="lead">{c.plan.lead}</p>
            <ul className="todo">
              {c.plan.todo.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="sheet">
            <header>
              <span className="chip peach">
                <Icon name="clipboard-text" />
              </span>
              <span>
                <b>{c.plan.label}</b>
                <small>{c.plan.note}</small>
              </span>
              <span className="ok">{c.plan.status}</span>
            </header>
            <dl>
              <div>
                <dt>
                  <Icon name="play-circle" />
                  {c.plan.term}
                </dt>
                <dd>
                  {c.plan.items.map((item, i) => (
                    <i key={i} className="b">
                      {item}
                    </i>
                  ))}
                </dd>
              </div>
              {c.plan.items2.map((item, i) => (
                <div key={i}>
                  <dt>
                    <Icon name={item.icon} />
                    {item.term}
                  </dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
              <div>
                <dt>
                  <Icon name="hand-palm" />
                  {c.plan.term2}
                </dt>
                <dd>
                  {c.plan.items3.map((item, i) => (
                    <i key={i} className="p">
                      {item}
                    </i>
                  ))}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="prohibit" />
                  {c.plan.term3}
                </dt>
                <dd>{c.plan.detail}</dd>
              </div>
            </dl>
          </div>
        </div>
        <ol className="path">
          {c.plan.path.map((item, i) => (
            <li key={i}>
              <time>{item.time}</time>
              <h3>{item.title}</h3>
              <p className="mut">{item.text}</p>
            </li>
          ))}
        </ol>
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
          <p className="bub me">{c.phone.text}</p>
          <p className="bub">{c.phone.text2}</p>
        </div>
      </div>
    </div>
  );
}
