import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { WorkflowsScreen } from "@/screens/workflows";
import { InvoicesScreen } from "@/screens/invoices";
import { MonthlyReportScreen } from "@/screens/monthly-report";
import { TasksScreen } from "@/screens/tasks";
import { officeManager as c } from "@/content/pages/office-manager";
import { useScenes } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { RoleJobs } from "@/sections/RoleJobs";
import { RoleTeam } from "@/sections/RoleTeam";
import { RoleTrades } from "@/sections/RoleTrades";
import { clock, useHours } from "./office-manager.state";
import "@/styles/roles.css";
import "@/styles/pages/office-manager.css";

const screens: Record<string, ComponentType> = {
  workflows: WorkflowsScreen,
  invoices: InvoicesScreen,
  tasks: TasksScreen,
  "monthly-report": MonthlyReportScreen,
};

export function OfficeManagerPage() {
  return (
    <>
      <Hero />
      <Pile />
      <RoleJobs c={c.what} screens={screens} />
      <Try />
      <Why />
      <OwnerClip c={c.clip} />
      <RoleTrades c={c.trades} />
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
            <span className="chip mint">
              <Icon name="clipboard-text" />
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
                  <span className="chip mint">
                    <Icon name="clipboard-text" />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <time>{hero.time(i)}</time>
                </div>
                <div className="lines tall">
                  {item.tall.map((sub, j) => (
                    <p key={j} className={cx(hero.line(i, j), "tkl")}>
                      <Icon name="check-circle-f" />
                      <span>
                        <b>{sub.text[0]}</b>
                        <small>{sub.text[1]}</small>
                      </span>
                      <time>{sub.text[2]}</time>
                    </p>
                  ))}
                </div>
              </div>
              <div className={cx("bkd", hero.finished(i))}>
                <span className="chip mint">
                  <Icon name="coffee" />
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

function Pile() {
  return (
    <section className="sec" id="pile">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="files" />
            </span>
            {c.pile.tag}
          </span>
          <h2>{lines(c.pile.title)}</h2>
          <p className="lead">{c.pile.lead}</p>
        </div>
        <div className="pile">
          {c.pile.pile.map((item, i) => (
            <div key={i} className={item.tone}>
              <span className={cx("chip", item.tone2)}>
                <Icon name={item.icon} />
              </span>
              <h3>{item.title}</h3>
              <ul>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <Icon name="check-circle" />
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Try() {
  const hours = useHours();
  return (
    <section className="sec" id="try">
      <div className="wrap">
        <div className="callme tryb handt">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="hand-pointing" />
              </span>
              {c.try.tag}
            </span>
            <h2>{c.try.title}</h2>
            <p>{c.try.text}</p>
            <div className="hrs1">
              <b>{hours.big}</b>
              <span>{hours.line}</span>
            </div>
          </div>
          <div className="out">
            <div className="hand">
              {c.try.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={hours.on(i)} onClick={hours.flip(i)}>
                  <i>
                    <Icon name="check-b" />
                  </i>
                  <span>{item.text}</span>
                  <small>{item.note}</small>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <div className="two">
          <h2>{c.why.title}</h2>
          <p className="lead">{c.why.lead}</p>
        </div>
        <div className="miss">
          {c.why.miss.map((item, i) => (
            <figure key={i}>
              <Photo
                name={item.photo}
                alt={item.alt}
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 65vw, 660px"
                style={{ objectPosition: item.pos }}
              />
              <h3>{item.title}</h3>
              <figcaption className="mc">
                <span className="chip peach">
                  <Icon name={item.icon} />
                </span>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </figcaption>
            </figure>
          ))}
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
              <span className="chip mint">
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
              <span className="chip mint">
                <Icon name="clipboard-text" />
              </span>
              <span>
                <b>{c.plan.label}</b>
                <small>{c.plan.note}</small>
              </span>
              <span className="ok">{c.plan.status}</span>
            </header>
            <dl>
              {c.plan.items.map((item, i) => (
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
                  <Icon name="signature" />
                  {c.plan.term}
                </dt>
                <dd>
                  {c.plan.items2.map((item, i) => (
                    <i key={i} className="b">
                      {item}
                    </i>
                  ))}
                </dd>
              </div>
              <div>
                <dt>
                  <Icon name="user-focus" />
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
                  <Icon name="chart-bar" />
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
        <div className="rvp">
          <small>{c.phone.note}</small>
          <b>{c.phone.label}</b>
          <span>{c.phone.text}</span>
        </div>
        <div className="tr tkp">
          {c.phone.items.map((item, i) => (
            <p key={i} className="tkl">
              <Icon name="check-circle-f" />
              <span>
                <b>{item}</b>
              </span>
              <time />
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
