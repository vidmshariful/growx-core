import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { InboxTextScreen } from "@/screens/inbox-text";
import { bookADemo as c } from "@/content/pages/book-a-demo";
import { booking as words } from "@/content/widgets/book-a-demo";
import { usePick } from "@/lib/behaviour";
import { cx, lines, times } from "@/lib/ui";
import { Faq } from "@/sections/Faq";
import { OwnerReviews } from "@/sections/OwnerReviews";
import { useBooking } from "./book-a-demo.state";
import "@/styles/pages/book-a-demo.css";

export function BookADemoPage() {
  return (
    <>
      <Hero />
      <Minutes />
      <Fit />
      <After />
      <OwnerReviews c={c.reviews} />
      <Faq c={c.faq} paddingTop="clamp(64px,7vw,100px)" />
      <Pick />
    </>
  );
}

function Hero() {
  const booking = useBooking();
  return (
    <section className="hero bd-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 215vw, 1440px"
          eager
        />
      </div>
      <div className="wrap bd-h">
        <div className="copy">
          <span className="tag">
            <span className="chip butter">
              <Icon name="video-camera" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <ul className="bd-see">
            {c.hero.list.map((item, i) => (
              <li key={i}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="bd-card" ref={booking.card}>
          <header>
            <span className="hub">
              <Logo kind="mark" alt="" />
            </span>
            <span>
              <b>{c.hero.label}</b>
              <small>{c.hero.note}</small>
            </span>
            <ol className="bd-st">
              {c.hero.list2.map((item, i) => (
                <li key={i} className={booking.step(i)}>
                  {item}
                </li>
              ))}
            </ol>
          </header>
          <div className={cx("bd-s1", booking.panel(0))} data-step={0} tabIndex={-1}>
            <div>
              <p className="bd-mo">
                <b>{booking.month}</b>
                <span>
                  <button
                    type="button"
                    aria-label={c.hero.aria}
                    disabled={!booking.earlier}
                    onClick={booking.earlier}
                  >
                    <Icon name="arrow-right-b" />
                  </button>
                  <button
                    type="button"
                    aria-label={c.hero.aria2}
                    disabled={!booking.later}
                    onClick={booking.later}
                  >
                    <Icon name="arrow-right-b" />
                  </button>
                </span>
              </p>
              <div className="bd-cal">
                <div className="bd-wk">
                  {c.hero.items.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </div>
                <div className="bd-gr">
                  {times(booking.blanks, (i) => (
                    <i key={i} />
                  ))}
                  {booking.days.map((day) =>
                    day.open ? (
                      <button
                        key={day.id}
                        type="button"
                        className="bd-d"
                        aria-pressed={day.on}
                        aria-label={day.name}
                        onClick={day.pick}
                      >
                        {day.number}
                      </button>
                    ) : (
                      <span key={day.id} className="bd-d no">
                        {day.number}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
            <div className="bd-tm">
              <p>
                <b>{booking.dayLabel}</b>
              </p>
              <div className={cx("bd-sl", booking.state === "loading" && "wait")}>
                {booking.state === "loading" && times(12, (i) => <i key={i} />)}
                {booking.slots.map((slot) => (
                  <button key={slot.at} type="button" aria-pressed={slot.on} onClick={slot.pick}>
                    {slot.time}
                  </button>
                ))}
                {booking.state === "none" && (
                  <p>
                    {booking.noTimes} {booking.later && words.full}
                  </p>
                )}
                {booking.state === "failed" && (
                  <p>
                    {words.failed}
                    <button type="button" onClick={booking.retry}>
                      {words.retry}
                    </button>
                  </p>
                )}
              </div>
              <label className="bd-tz">
                <span className="sr">{c.hero.label3}</span>
                <Icon name="clock" />
                <select value={booking.zone} onChange={booking.setZone}>
                  {words.zones.map((item) => (
                    <option key={item.zone} value={item.zone}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <footer>
              <span role="status">
                <Icon name="calendar-check" />
                <b>
                  {booking.problem ||
                    booking.when ||
                    (booking.state === "loading" ? words.loading : words.pickTime)}
                </b>
              </span>
              <button
                type="button"
                className="btn b1"
                disabled={!booking.when}
                onClick={booking.next}
              >
                {c.hero.button8}
                <Icon name="arrow-right-b" />
              </button>
            </footer>
          </div>
          <form
            className={cx("bd-s2", booking.panel(1))}
            data-step={1}
            tabIndex={-1}
            noValidate
            onSubmit={booking.submit}
          >
            <p className="bd-pk">
              <Icon name="calendar-check" />
              <b>{booking.when}</b>
              <button type="button" onClick={booking.back}>
                {c.hero.button9}
              </button>
            </p>
            <div className="bd-f">
              <label className={cx("bd-in", booking.bad("name"))}>
                <span>{c.hero.text9}</span>
                <input
                  type="text"
                  placeholder={c.hero.placeholder}
                  autoComplete="given-name"
                  value={booking.value("name")}
                  onChange={booking.type("name")}
                />
                <em>{c.hero.mark}</em>
              </label>
              <label className={cx("bd-in", booking.bad("business"))}>
                <span>{c.hero.text10}</span>
                <input
                  type="text"
                  placeholder={c.hero.placeholder2}
                  autoComplete="organization"
                  value={booking.value("business")}
                  onChange={booking.type("business")}
                />
              </label>
              <label className={cx("bd-in", booking.bad("email"))}>
                <span>{c.hero.text11}</span>
                <input
                  type="email"
                  placeholder={c.hero.placeholder3}
                  autoComplete="email"
                  value={booking.value("email")}
                  onChange={booking.type("email")}
                />
                <em>{c.hero.mark2}</em>
              </label>
              <label className={cx("bd-in", booking.bad("phone"))}>
                <span>{c.hero.text12}</span>
                <input
                  type="tel"
                  placeholder={c.hero.placeholder4}
                  autoComplete="tel"
                  value={booking.value("phone")}
                  onChange={booking.type("phone")}
                />
                <em>{c.hero.mark3}</em>
              </label>
            </div>
            <fieldset>
              <legend>{c.hero.legend}</legend>
              <div className="bd-ch">
                {c.hero.buttons3.map((item, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={booking.hasJob(i)}
                    onClick={booking.flipJob(i)}
                  >
                    <Icon name={item.icon} />
                    {item.button}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="bd-ok">
              <input type="checkbox" checked={booking.texts} onChange={booking.flipTexts} />
              <span>
                {c.hero.text13}
                <SiteLink to="messagingPolicy">{c.hero.link}</SiteLink>.
              </span>
            </label>
            {booking.problem && (
              <p className="bd-no" role="alert">
                {booking.problem}
              </p>
            )}
            <footer>
              <small>
                {c.hero.note2}
                <SiteLink to="privacy">{c.hero.link2}</SiteLink>.
              </small>
              <button className="btn b1" aria-disabled={booking.sending}>
                {booking.sending ? words.booking : words.book}
              </button>
            </footer>
          </form>
          <div className={cx("bd-s3", booking.panel(2))} data-step={2} tabIndex={-1}>
            <span className="bd-big">
              <Icon name="check-b" />
            </span>
            <h3>
              {c.hero.title2}
              {booking.who}
            </h3>
            <p>
              {booking.when}
              {c.hero.text14}
            </p>
            <ul>
              <li>
                <span className="chip mint">
                  <Icon name="phone" />
                </span>
                <span>
                  <b>{c.hero.label4}</b>
                  <small>{c.hero.note3}</small>
                </span>
              </li>
              <li>
                <span className="chip butter">
                  <Icon name="list-checks" />
                </span>
                <span>
                  <b>{booking.agendaTitle}</b>
                  <small>{booking.agendaText}</small>
                </span>
              </li>
            </ul>
            <div className="acts">
              <button type="button" className="btn b2" onClick={booking.save}>
                <Icon name="calendar-plus" />
                {c.hero.button11}
              </button>
              <SiteLink className="btn b2" to="contact">
                {c.hero.button12}
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap">
        <ul className="bd-fa">
          {c.hero.list3.map((item, i) => (
            <li key={i} className="ck">
              <Icon name="check-circle" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Minutes() {
  const minute = usePick(1);
  return (
    <section className="sec does" id="minutes">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="clock" />
            </span>
            {c.minutes.tag}
          </span>
          <h2>{lines(c.minutes.title)}</h2>
        </div>
        <div className="bd-ru">
          {c.minutes.buttons.map((item, i) => (
            <button
              key={i}
              type="button"
              className={item.tone}
              aria-pressed={minute.is(i)}
              onClick={minute.pick(i)}
            >
              <time>{item.time}</time>
              <i />
              <b>{item.label}</b>
              <small>{item.note}</small>
            </button>
          ))}
        </div>
        <div className={cx("bd-pn", minute.show(0))}>
          <div className="bd-tx">
            <span className="chip butter">
              <Icon name="clock" />
            </span>
            <h3>{c.minutes.title2}</h3>
            <p>{c.minutes.text}</p>
            <ul className="mini">
              {c.minutes.mini.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle-f" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bd-pi">
            <Photo
              name={c.minutes.photo}
              alt=""
              sizes="(max-width: 640px) 160vw, (max-width: 1100px) 95vw, 780px"
              style={{ objectPosition: "40% 30%" }}
            />
            <div className="ov1">
              <p className="kd">
                <Icon name="note-pencil" />
                {c.minutes.text2}
              </p>
              {c.minutes.items.map((item, i) => (
                <p key={i} className="bd-nt">
                  <span>{item.text[0]}</span>
                  <b>{item.text[1]}</b>
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className={cx("bd-pn", minute.show(1))}>
          <div className="bd-tx">
            <span className="chip mint">
              <Icon name="phone-call" />
            </span>
            <h3>{c.minutes.title3}</h3>
            <p>{c.minutes.text3}</p>
            <ul className="mini">
              {c.minutes.mini2.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle-f" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bd-pi">
            <Photo
              name={c.minutes.photo2}
              alt=""
              sizes="(max-width: 640px) 160vw, (max-width: 1100px) 95vw, 780px"
              style={{ objectPosition: "62% 30%" }}
            />
            <div className="ov1">
              <p className="r">
                <span className="chip mint">
                  <Icon name="phone-call" />
                </span>
                <span>
                  <b>{c.minutes.text4[0]}</b>
                  <small>{c.minutes.text4[1]}</small>
                </span>
              </p>
              <span className="wave" aria-hidden="true">
                {times(26, (i) => (
                  <i key={i} />
                ))}
              </span>
              <div className="bd-tr">
                <p className="bub">{c.minutes.text5}</p>
                <p className="bub me">{c.minutes.text6}</p>
              </div>
            </div>
          </div>
        </div>
        <div className={cx("bd-pn", minute.show(2))}>
          <div className="bd-tx">
            <span className="chip sky">
              <Icon name="chat-circle-dots" />
            </span>
            <h3>{c.minutes.title4}</h3>
            <p>{c.minutes.text7}</p>
            <ul className="mini">
              {c.minutes.mini3.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle-f" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bd-pi">
            <div className="bd-ap">
              <div className="crop" style={{ height: 520 }}>
                <div style={{ width: "180%", left: "-40.0%", top: -70 }}>
                  <div className="scale">
                    <InboxTextScreen />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={cx("bd-pn", minute.show(3))}>
          <div className="bd-tx">
            <span className="chip peach">
              <Icon name="currency-dollar" />
            </span>
            <h3>{c.minutes.title5}</h3>
            <p>{c.minutes.text8}</p>
            <ul className="mini">
              {c.minutes.mini4.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle-f" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bd-pi">
            <Photo
              name={c.minutes.photo3}
              alt=""
              sizes="(max-width: 640px) 140vw, (max-width: 1100px) 95vw, 740px"
              style={{ objectPosition: "55% 25%" }}
            />
            <div className="ov1">
              <p className="r">
                <span>
                  <b>{c.minutes.text9[0]}</b>
                  <small>{c.minutes.text9[1]}</small>
                </span>
                <b className="bd-pr">
                  {c.minutes.text9[2]} <small>{c.minutes.text9[3]}</small>
                </b>
              </p>
              <ul className="mini">
                {c.minutes.mini5.map((item, i) => (
                  <li key={i}>
                    <Icon name="check-circle-f" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fit() {
  return (
    <section className="sec" id="fit">
      <div className="wrap">
        <div className="two mt">
          <h2>{lines(c.fit.title)}</h2>
          <p className="lead">{c.fit.lead}</p>
        </div>
        <div className="bd-ft">
          <div className="bd-y">
            <h3>{c.fit.title2}</h3>
            <ul>
              {c.fit.list.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bd-n">
            <h3>{c.fit.title3}</h3>
            <ul>
              {c.fit.list2.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function After() {
  return (
    <section className="sec" id="after" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="rules">
          <div className="l">
            <span className="tag">
              <span className="chip peach">
                <Icon name="file-text" />
              </span>
              {c.after.tag}
            </span>
            <h2>{lines(c.after.title)}</h2>
            <p className="lead">{c.after.lead}</p>
            <ul className="todo">
              {c.after.todo.map((item, i) => (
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
                <Icon name="file-text" />
              </span>
              <span>
                <b>{c.after.label}</b>
                <small>{c.after.note}</small>
              </span>
              <span className="ok">{c.after.status}</span>
            </header>
            <dl>
              {c.after.items.map((item, i) => (
                <div key={i}>
                  <dt>
                    <Icon name={item.icon} />
                    {item.term}
                  </dt>
                  <dd>
                    {item.items.map((sub, j) => (
                      <i key={j} className={sub.kind}>
                        {sub.mark}
                      </i>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pick() {
  return (
    <section id="pick" style={{ padding: "20px 0 0" }}>
      <div className="wrap">
        <div className="bd-end">
          <Photo
            name={c.pick.photo}
            alt=""
            sizes="(max-width: 640px) 220vw, (max-width: 1100px) 95vw, 1200px"
            style={{ objectPosition: "40% 40%" }}
          />
          <div>
            <h3>{lines(c.pick.title)}</h3>
            <p>{c.pick.text}</p>
            <a className="btn b2" href="#top">
              {c.pick.button}
              <Icon name="arrow-right-b" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
