import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo, Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { Shown } from "@/components/Controls";
import { CalendarWeekScreen } from "@/screens/calendar-week";
import { QuotesBoardScreen } from "@/screens/quotes-board";
import { FollowUpPlanScreen } from "@/screens/follow-up-plan";
import { OfferPageScreen } from "@/screens/offer-page";
import { InboxTextScreen } from "@/screens/inbox-text";
import { WorkflowsScreen } from "@/screens/workflows";
import { InvoicesScreen } from "@/screens/invoices";
import { MonthlyReportScreen } from "@/screens/monthly-report";
import { ReviewRepliesScreen } from "@/screens/review-replies";
import { platform as c } from "@/content/pages/platform";
import { usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { canSee } from "./platform.state";
import "@/styles/platform.css";
import "@/styles/pages/platform.css";

const screens: Record<string, ComponentType> = {
  "inbox-text": InboxTextScreen,
  "calendar-week": CalendarWeekScreen,
  "quotes-board": QuotesBoardScreen,
  workflows: WorkflowsScreen,
  invoices: InvoicesScreen,
  "monthly-report": MonthlyReportScreen,
  "offer-page": OfferPageScreen,
  "follow-up-plan": FollowUpPlanScreen,
  "review-replies": ReviewRepliesScreen,
};

export function PlatformPage() {
  return (
    <>
      <Hero />
      <Swap />
      <Parts />
      <Three />
      <All />
      <Who />
      <Works />
      <OwnerClip c={c.clip} />
      <Faq c={c.faq} paddingTop="clamp(64px,7vw,100px)" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  const part = usePick();
  return (
    <section className="hero phero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 215vw, 1780px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip sky">
              <Icon name="app-window" />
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
              <Icon name="list-checks" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <div className="rooms">
          <div className="rtabs">
            {c.hero.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={part.is(i)} onClick={part.pick(i)}>
                <Icon name={item.icon} />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="bezel">
            {c.hero.screens.map((item, i) => (
              <div key={i} className={part.show(i)}>
                <div className="scale">
                  <Shown screen={screens[item]} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Swap() {
  return (
    <section className="sec" id="swap">
      <div className="wrap">
        <div className="two mt">
          <h2>{lines(c.swap.title)}</h2>
          <p className="lead">{c.swap.lead}</p>
        </div>
        <div className="sw9">
          <div className="oldp">
            <p>{c.swap.text}</p>
            <ul>
              {c.swap.list.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  {item.text}
                </li>
              ))}
            </ul>
            <footer>
              <Icon name="key" />
              {c.swap.text2}
            </footer>
          </div>
          <span className="arw">
            <Icon name="arrow-right-b" />
          </span>
          <div className="newp">
            <p>{c.swap.text3}</p>
            <div className="hub">
              <Logo kind="mark" alt="" />
            </div>
            <div className="onec">
              <Photo name={c.swap.photo} alt="" sizes="44px" className="face" />
              <span>
                <b>{c.swap.label}</b>
                <small>{c.swap.note}</small>
              </span>
            </div>
            <ul>
              {c.swap.list2.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  <span className="sr">{item.label}</span>
                </li>
              ))}
            </ul>
            <footer>
              <Icon name="check-circle-f" />
              {c.swap.text4}
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function Parts() {
  return (
    <section className="sec does" id="parts">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="squares-four" />
            </span>
            {c.parts.tag}
          </span>
          <h2>{lines(c.parts.title)}</h2>
          <p className="lead">{c.parts.lead}</p>
        </div>
        <div className="bento pbento">
          {c.parts.cards.map((item, i) => (
            <article key={i} className={cx("gc", item.kind)}>
              <div className="in">
                <div className="tx">
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <h3>{item.title}</h3>
                  <p className="mut">{item.text}</p>
                  <ul className="pts">
                    {item.list.map((sub, j) => (
                      <li key={j} className="ck">
                        <Icon name="check-circle" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                  <p className="plk">
                    {item.items.map((sub, j) => (
                      <SiteLink key={j} to={sub.to}>
                        {sub.link}
                        <Icon name="arrow-right-b" />
                      </SiteLink>
                    ))}
                  </p>
                </div>
                <div className="cwx">
                  <div className="crop" style={{ height: 340 }}>
                    <div style={{ width: item.width, left: item.left, top: item.top }}>
                      <div className="scale">
                        <Shown screen={screens[item.screen]} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Three() {
  return (
    <section className="sec" id="three">
      <div className="wrap">
        <div className="t3x">
          <div className="skybg">
            <Photo
              name={c.three.photo}
              alt=""
              sizes="(max-width: 640px) 520vw, (max-width: 1100px) 265vw, 1300px"
            />
          </div>
          <div className="tl3">
            <span className="tag">
              <span className="chip peach">
                <Icon name="device-mobile" />
              </span>
              {c.three.tag}
            </span>
            <h2>{lines(c.three.title)}</h2>
            <p className="lead">{c.three.lead}</p>
            <ul className="b3l">
              {c.three.list.map((item, i) => (
                <li key={i}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="apps">
              <b>{c.three.label}</b>
              {c.three.apps.map((item, i) => (
                <a key={i} href="#three">
                  <Icon name={item.icon} />
                  <span>
                    <small>{item.note}</small>
                    {item.text}
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="ph3s">
            <div className="ph3">
              <div className="s3">
                <span className="isl" />
                <header>
                  <b>{c.three.label2}</b>
                  <small>{c.three.note}</small>
                </header>
                <div className="wd">
                  {c.three.items.map((item, i) => (
                    <span key={i} className={item.kind}>
                      {item.text}
                      <b>{item.label}</b>
                    </span>
                  ))}
                </div>
                <ul className="ag">
                  {c.three.list2.map((item, i) => (
                    <li key={i} className={item.kind}>
                      <time>{item.time}</time>
                      <span>
                        <b>{item.label}</b>
                        <small>{item.note}</small>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="tabb">
                  {c.three.tabb.map((item, i) => (
                    <span key={i} className={item.kind}>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="ph3">
              <div className="s3">
                <span className="isl" />
                <header>
                  <b>{c.three.label3}</b>
                  <small>{c.three.note2}</small>
                </header>
                <ul className="mlx">
                  <li className="new">
                    <Photo name={c.three.photo2} alt="" sizes="38px" className="face" />
                    <span>
                      <b>{c.three.label4}</b>
                      <small>{c.three.note3}</small>
                    </span>
                    <time>{c.three.time}</time>
                  </li>
                  {c.three.list3.map((item, i) => (
                    <li key={i} className={item.kind}>
                      <Photo name={item.photo} alt="" sizes="38px" className="face" />
                      <span>
                        <b>{item.label}</b>
                        <small>{item.note}</small>
                      </span>
                      <time>{item.time}</time>
                    </li>
                  ))}
                </ul>
                <div className="tabb">
                  {c.three.tabb2.map((item, i) => (
                    <span key={i} className={item.kind}>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="ph3">
              <div className="s3">
                <span className="isl" />
                <header>
                  <b>{c.three.label5}</b>
                  <small>{c.three.note4}</small>
                </header>
                <div className="rp3">
                  <div className="bn">
                    <small>{c.three.note5}</small>
                    <b>{c.three.label6}</b>
                    <em>{c.three.mark}</em>
                  </div>
                  <div className="br3">
                    {c.three.items2.map((item, i) => (
                      <i key={i} style={{ height: item }} />
                    ))}
                  </div>
                  <ul>
                    {c.three.list4.map((item, i) => (
                      <li key={i}>
                        <span>{item.text}</span>
                        <b>{item.label}</b>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="tabb">
                  {c.three.tabb3.map((item, i) => (
                    <span key={i} className={item.kind}>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function All() {
  return (
    <section className="sec" id="all" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="list-checks" />
            </span>
            {c.all.tag}
          </span>
          <h2>{c.all.title}</h2>
        </div>
        <div className="fx">
          {c.all.items.map((item, i) => (
            <div key={i}>
              <h3>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                {item.title}
              </h3>
              <ul>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <SiteLink to={sub.to}>
                      <Icon name={sub.icon} />
                      <span>{sub.text}</span>
                    </SiteLink>
                  </li>
                ))}
                <li>
                  <SiteLink to="moreFeatures">
                    <Icon name={item.icon2} />
                    <span>{item.text}</span>
                  </SiteLink>
                  <em>{c.all.mark}</em>
                </li>
              </ul>
            </div>
          ))}
          {c.all.items2.map((item, i) => (
            <div key={i}>
              <h3>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                {item.title}
              </h3>
              <ul>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <SiteLink to={sub.to}>
                      <Icon name={sub.icon} />
                      <span>{sub.text}</span>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="fine">
          {c.all.text[0]}
          <SiteLink to="pricing">{c.all.text[1]}</SiteLink>
        </p>
      </div>
    </section>
  );
}

function Who() {
  const person = usePick(1);
  return (
    <section className="sec" id="who" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="callme tryb prmb">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="lock-key" />
              </span>
              {c.who.tag}
            </span>
            <h2>{lines(c.who.title)}</h2>
            <p>{c.who.text}</p>
            <div className="pp4">
              {c.who.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={person.is(i)} onClick={person.pick(i)}>
                  <Photo name={item.photo} alt="" sizes="46px" className="face" />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="out">
            <div className="perm">
              <header>
                {c.who.items.map((item, i) => (
                  <div key={i} className={cx("who", person.show(i))}>
                    <Photo name={item.photo} alt="" sizes="46px" className="face" />
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                  </div>
                ))}
              </header>
              <ul>
                {c.who.list.map((item, i) => (
                  <li key={i} className={canSee(person.on, i)}>
                    <Icon name={item.icon} />
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                    <i className="sw1" />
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

function Works() {
  return (
    <section className="sec" id="works" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="wk2">
          <div className="l">
            <span className="tag">
              <span className="chip sky">
                <Icon name="plugs-connected" />
              </span>
              {c.works.tag}
            </span>
            <h2>{lines(c.works.title)}</h2>
            <p className="lead">{c.works.lead}</p>
            <SiteLink className="btn b2" to="integrations">
              {c.works.button}
            </SiteLink>
          </div>
          <ul className="lg12">
            {c.works.list.map((item, i) => (
              <li key={i}>
                <span>
                  <AppLogo name={item.logo} alt="" />
                </span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </li>
            ))}
          </ul>
        </div>
        <div className="mv">
          <div>
            <h3>{c.works.title2}</h3>
            <p>{c.works.text}</p>
          </div>
          <ul>
            {c.works.list2.map((item, i) => (
              <li key={i}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </li>
            ))}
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
        <ul className="ap9">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
