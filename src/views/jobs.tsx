import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { jobs as c } from "@/content/pages/jobs";
import { day, drive } from "@/content/widgets/jobs";
import { focusHere, useOnce, usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerStory } from "@/sections/OwnerStory";
import { RouteMap } from "@/sections/RouteMap";
import { useBoard, useDrive, useVisit } from "./jobs.state";
import "@/styles/platform.css";
import "@/styles/pages/jobs.css";

export function JobsPage() {
  return (
    <div className="crm">
      <Hero />
      <Ticket />
      <Route />
      <Crew />
      <Trades />
      <Small />
      <OwnerStory c={c.story} paddingTop="0" />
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
    <section className="hero jc-top" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 440vw, (max-width: 1100px) 195vw, 1780px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip butter">
              <Icon name="van" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#ticket">
              <Icon name="ticket" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <Board />
      </div>
    </section>
  );
}

/** A day you can really plan: pick a job that waits, then a free time. */
function Board() {
  const board = useBoard();
  return (
    <div className="jc-b">
      <div className="in">
        <aside>
          <header>
            <b>{day.waitingTitle}</b>
            <small>{board.waiting}</small>
          </header>
          <ul ref={board.list}>
            {day.waiting.map((item, i) => {
              const job = board.job(i);
              return (
                <li key={i} className={cx(job.done && "dn")}>
                  <button type="button" aria-pressed={job.picked} onClick={job.pick}>
                    <span className="t">
                      <b>{item.label}</b>
                      <span className="tick">
                        <Icon name="check-b" />
                      </span>
                    </span>
                    <small>
                      {item.who}, {item.street}
                    </small>
                    <span className="f">
                      <span className={item.tone}>{item.time}</span>
                      <em>{job.note}</em>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="say" aria-live="polite">
            {board.say}
          </p>
          <button
            type="button"
            className={cx("again", !board.started && "off0")}
            onClick={board.reset}
          >
            <Icon name="arrow-counter-clockwise" />
            {day.again}
          </button>
        </aside>
        <div className="bd">
          <header>
            <b>{day.title}</b>
            <small>{board.total}</small>
          </header>
          <div className="gr">
            <div className="hr" aria-hidden="true">
              {board.hours.map((hour, i) => (
                <span key={i} style={hour.style}>
                  {hour.label}
                  <i>{hour.half}</i>
                </span>
              ))}
            </div>
            {day.crew.map((person, crew) => (
              <div key={crew} className="rw">
                <div className="who">
                  <Photo name={person.photo} alt="" sizes="44px" className="face" />
                  <span>
                    <b>{person.name}</b>
                    <small>{person.note}</small>
                  </span>
                </div>
                <div className="ln">
                  {day.booked
                    .filter((item) => item.crew === crew)
                    .map((item, i) => (
                      <div
                        key={i}
                        className={cx("b", item.tone)}
                        style={board.place(item.from, item.to)}
                      >
                        <b>{item.label}</b>
                        <small>{item.note}</small>
                      </div>
                    ))}
                  {day.waiting.map((item, job) =>
                    item.slots.map((at, i) => {
                      if (at.crew !== crew) return null;
                      const slot = board.slot(job, i);
                      return (
                        <button
                          key={job}
                          type="button"
                          className={cx("b sl", item.tone, slot.className)}
                          style={slot.style}
                          aria-label={slot.label}
                          onClick={slot.press}
                        >
                          <span className="jc-f">
                            <Icon name="plus-b" />
                            {slot.time}
                          </span>
                          <span className="tk">
                            <b>{item.label}</b>
                            <small>{item.street}</small>
                          </span>
                        </button>
                      );
                    }),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The ticket fills itself in once, the first time you see it. A click on a step takes over. */
function Ticket() {
  const { ref, step, is, pick } = useOnce(c.ticket.steps.length - 1, 1500);
  const line = (i: number) => cx("r", i <= step && "on");
  const { request, quote, visits, work, invoice } = c.ticket;
  return (
    <section className="sec does" id="ticket">
      <div className="wrap jc-t" ref={ref}>
        <div className="l">
          <h2>{lines(c.ticket.title)}</h2>
          <p className="lead">{c.ticket.lead}</p>
          <ol>
            {c.ticket.steps.map((item, i) => (
              <li key={i}>
                <button type="button" aria-pressed={is(i)} onClick={pick(i)}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="pap">
          <div className="sh">
            <i className="cl" aria-hidden="true" />
            <header>
              <span>
                <b>{c.ticket.from}</b>
                <small>{c.ticket.kind}</small>
              </span>
              <strong>{c.ticket.number}</strong>
            </header>
            <div className={line(0)}>
              <small>{request.label}</small>
              <div>
                <p>{request.text}</p>
                <p>
                  {request.who}
                  <em>{request.when}</em>
                </p>
              </div>
            </div>
            <div className={line(1)}>
              <small>{quote.label}</small>
              <div>
                {quote.list.map((item, i) => (
                  <p key={i} className={item.kind}>
                    {item.text}
                    <em>{item.mark}</em>
                  </p>
                ))}
              </div>
            </div>
            <div className={line(2)}>
              <small>{visits.label}</small>
              <div>
                {visits.list.map((item, i) => (
                  <p key={i}>
                    <Photo name={item.photo} alt="" sizes="26px" className="face" />
                    {item.text}
                    <em>{item.mark}</em>
                  </p>
                ))}
              </div>
            </div>
            <div className={line(3)}>
              <small>{work.label}</small>
              <div>
                <p className="ch">
                  {work.list.map((item) => (
                    <span key={item}>
                      <Icon name="check-b" />
                      {item}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <div className={line(4)}>
              <small>{invoice.label}</small>
              <div>
                <p className="tt">
                  {invoice.text}
                  <em>{invoice.mark}</em>
                </p>
              </div>
            </div>
            <span className={cx("st", step === 4 && "on")} aria-hidden="true">
              {c.ticket.stamp}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Route() {
  const { is, pick, way, number } = useDrive();
  return (
    <section className="sec" id="route">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.route.title)}</h2>
          <p className="lead">{c.route.lead}</p>
        </div>
        <div className="jc-r">
          <RouteMap way={drive.ways.indexOf(way)} number={number} />
          <div className="pa">
            <div className="tg" role="group" aria-label={c.route.aria}>
              {drive.ways.map((item, i) => (
                <button key={i} type="button" aria-pressed={is(i)} onClick={pick(i)}>
                  {item.button}
                </button>
              ))}
            </div>
            <p className="n" aria-live="polite">
              <b>{way.time}</b>
              {way.text}
            </p>
            <ol>
              {way.order.map((stop, i) => (
                <li key={stop}>
                  <i>{i + 1}</i>
                  <span>
                    <b>{drive.stops[stop].label}</b>
                    <small>{drive.stops[stop].note}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Crew() {
  const visit = useVisit();
  return (
    <section className="sec" id="crew" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="jc-c">
          <Photo
            name={c.crew.photo}
            alt={c.crew.alt}
            sizes="(max-width: 1000px) 100vw, 760px"
            style={{ objectPosition: "50% 30%" }}
          />
          <div className="tx">
            <h2>{lines(c.crew.title)}</h2>
            <p>{c.crew.text}</p>
            <ul>
              {c.crew.list.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="fn">
            <div className="sc">
              <span className="isl" />
              <header>
                <small>{c.crew.when}</small>
                <b>{c.crew.job}</b>
                <span>{c.crew.where}</span>
              </header>
              <p className="nt">
                <Icon name="note-pencil" />
                {c.crew.note}
              </p>
              {visit.sent ? (
                <div className="ok2" tabIndex={-1} ref={focusHere}>
                  <span className="ck2">
                    <Icon name="check-b" />
                  </span>
                  <b>{c.crew.done}</b>
                  <p>{c.crew.next}</p>
                  <button type="button" className="btn b2 bs" onClick={visit.again}>
                    {c.crew.again}
                  </button>
                </div>
              ) : (
                <div>
                  <ul>
                    {c.crew.checks.map((item, i) => (
                      <li key={i}>
                        <button type="button" aria-pressed={visit.on(i)} onClick={visit.flip(i)}>
                          <i>
                            <Icon name="check-b" />
                          </i>
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={cx("btn b1", visit.waits && "wait")}
                    aria-disabled={visit.waits}
                    onClick={visit.finish}
                  >
                    {visit.button}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trades() {
  const { is, pick } = usePick();
  return (
    <section className="sec" id="trades" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.trades.title)}</h2>
          <p className="lead">{c.trades.lead}</p>
        </div>
        <div className="jc-w">
          {c.trades.list.map((item, i) => (
            <button
              key={i}
              type="button"
              className={cx(is(i) && "on")}
              aria-pressed={is(i)}
              onClick={pick(i)}
            >
              <Photo
                name={item.photo}
                alt=""
                sizes="(max-width: 1000px) 100vw, 800px"
                style={{ objectPosition: item.pos }}
              />
              <span className="nm">
                <Icon name={item.icon} />
                <b>{item.label}</b>
              </span>
              <span className="tx">
                {item.list.map((line) => (
                  <span key={line}>
                    <Icon name="check-b" />
                    {line}
                  </span>
                ))}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Small() {
  const { zip, change, visits } = c.small;
  return (
    <section className="sec" id="small">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="house-line" />
            </span>
            {c.small.tag}
          </span>
          <h2>{lines(c.small.title)}</h2>
        </div>
        <div className="cx-3">
          <article>
            <div className="pc sky">
              <div className="jc-z">
                <small>{zip.note}</small>
                <p>
                  {zip.text}
                  <Icon name="check-circle-f" />
                </p>
                <b>{zip.label}</b>
                <ul>
                  {zip.times.map((item, i) => (
                    <li key={i} className={item.kind}>
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h3>{zip.title}</h3>
            <p className="mut">{zip.line}</p>
          </article>
          <article>
            <div className="pc butter">
              <div className="jc-m">
                {change.list.map((item, i) => (
                  <p key={i} className={cx("bub", item.kind)}>
                    {item.text}
                  </p>
                ))}
              </div>
            </div>
            <h3>{change.title}</h3>
            <p className="mut">{change.line}</p>
          </article>
          <article>
            <div className="pc mint">
              <div className="jc-v">
                <p>
                  <b>{visits.label}</b>
                  <small>{visits.note}</small>
                </p>
                <ol>
                  {visits.list.map((item, i) => (
                    <li key={i} className={item.kind}>
                      <i />
                      {item.text}
                      <em>{item.mark}</em>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <h3>{visits.title}</h3>
            <p className="mut">{visits.line}</p>
          </article>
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
