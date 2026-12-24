import { type ComponentType } from "react";
import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { DashboardScreen } from "@/screens/dashboard";
import { MonthlyReportScreen } from "@/screens/monthly-report";
import { CallReportScreen } from "@/screens/call-report";
import { LeadSourcesScreen } from "@/screens/lead-sources";
import { reports as c } from "@/content/pages/reports";
import { usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { PartJobs } from "@/sections/PartJobs";
import { readout, rowStyle, rowValue } from "./reports.state";
import "@/styles/platform.css";
import "@/styles/pages/reports.css";

const screens: Record<string, ComponentType> = {
  dashboard: DashboardScreen,
  "lead-sources": LeadSourcesScreen,
  "call-report": CallReportScreen,
  "monthly-report": MonthlyReportScreen,
};

export function ReportsPage() {
  return (
    <div className="crm">
      <Hero />
      <From />
      <When />
      <Ask />
      <Month />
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
  return (
    <section className="hero rp-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 220vw, 1440px"
          eager
        />
      </div>
      <div className="wrap rp-b">
        <div className="hd copy">
          <span className="tag">
            <span className="chip sky">
              <Icon name="chart-line-up" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#from">
              <Icon name="arrows-clockwise" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <article className="t1">
          <small>{c.hero.note}</small>
          <b>{c.hero.label}</b>
          <em>{c.hero.mark}</em>
          <svg viewBox="0 0 220 60" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="ar"
              d="M0 50 20 46 40 48 60 38 80 41 100 30 120 33 140 24 160 27 180 16 200 14 220 6V60H0Z"
            />
            <path
              className="ln"
              d="M0 50 20 46 40 48 60 38 80 41 100 30 120 33 140 24 160 27 180 16 200 14 220 6"
            />
          </svg>
        </article>
        <article className="t2 gn">
          <small>{c.hero.note2}</small>
          <b>{c.hero.label2}</b>
          <em>{c.hero.mark2}</em>
        </article>
        <article className="t3">
          <small>{c.hero.note3}</small>
          <b>{c.hero.label3}</b>
          <Stars n={5} label={c.hero.label4} />
          <em>{c.hero.mark3}</em>
        </article>
        <article className="t4">
          <small>{c.hero.note4}</small>
          <b>{c.hero.label5}</b>
          <div className="tn">
            {c.hero.items.map((item, i) => (
              <i key={i} className={item.kind} />
            ))}
          </div>
        </article>
        <article className="t5">
          <small>{c.hero.note5}</small>
          <div className="dbr">
            {c.hero.items2.map((item, i) => (
              <span key={i}>
                <i style={{ height: item.height }} />
                <u>{item.mark}</u>
              </span>
            ))}
          </div>
          <em>{c.hero.mark4}</em>
        </article>
        <article className="t6 pc1">
          <small>{c.hero.note6}</small>
          <b>{c.hero.label6}</b>
          <em>{c.hero.mark5}</em>
        </article>
        <article className="t7">
          <small>{c.hero.note7}</small>
          <ul>
            {c.hero.list.map((item, i) => (
              <li key={i}>
                <Photo name={item.photo} alt="" sizes="36px" className="face" />
                <span>{item.text}</span>
                <b>{item.label}</b>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

function From() {
  const by = usePick(2);
  return (
    <section className="sec does" id="from">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="magnifying-glass" />
            </span>
            {c.from.tag}
          </span>
          <h2>{lines(c.from.title)}</h2>
          <p className="lead">{c.from.lead}</p>
        </div>
        <div className="rp-f">
          <div className="sw">
            {c.from.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={by.is(i)} onClick={by.pick(i)}>
                {item}
              </button>
            ))}
          </div>
          <ol>
            {c.from.list.map((item, i) => (
              <li key={i} style={rowStyle(by.on, i)}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <b>{item.label}</b>
                <i>
                  <u />
                </i>
                <em>{rowValue(by.on, i)}</em>
              </li>
            ))}
          </ol>
          <p className="sy">
            <Icon name="lightning" />
            <span>{readout(by.on)}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function When() {
  return (
    <section className="sec" id="when">
      <div className="wrap">
        <div className="rp-h">
          <div className="t">
            <span className="tag">
              <span className="chip butter">
                <Icon name="phone-incoming" />
              </span>
              {c.when.tag}
            </span>
            <h2>{lines(c.when.title)}</h2>
            <p>{c.when.text}</p>
            <ul>
              {c.when.list.map((item, i) => (
                <li key={i}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hm1" role="img" aria-label={c.when.aria}>
            <div className="h0">
              <span />
              {c.when.items.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
            <div className="hr1">
              <b>{c.when.label}</b>
              <i className="q4 mx" title={c.when.title2}>
                {c.when.mark}
              </i>
              <i className="q4" title={c.when.title3} />
              {c.when.items2.map((item, i) => (
                <i key={i} className="q3" title={item} />
              ))}
              {c.when.items3.map((item, i) => (
                <i key={i} className="q2" title={item} />
              ))}
              <i className="q3" title={c.when.title4} />
              <i className="q3" title={c.when.title5} />
              <i className="q2" title={c.when.title6} />
              <i className="q1" title={c.when.title7} />
            </div>
            <div className="hr1">
              <b>{c.when.label2}</b>
              {c.when.items4.map((item, i) => (
                <i key={i} className="q3" title={item} />
              ))}
              <i className="q2" title={c.when.title8} />
              <i className="q3" title={c.when.title9} />
              {c.when.items5.map((item, i) => (
                <i key={i} className="q2" title={item} />
              ))}
              <i className="q3" title={c.when.title10} />
              <i className="q1" title={c.when.title11} />
              <i className="q1" title={c.when.title12} />
            </div>
            <div className="hr1">
              <b>{c.when.label3}</b>
              <i className="q3" title={c.when.title13} />
              <i className="q3" title={c.when.title14} />
              <i className="q2" title={c.when.title15} />
              <i className="q2" title={c.when.title16} />
              <i className="q3" title={c.when.title17} />
              <i className="q2" title={c.when.title18} />
              <i className="q1" title={c.when.title19} />
              {c.when.items6.map((item, i) => (
                <i key={i} className="q2" title={item} />
              ))}
              <i className="q1" title={c.when.title20} />
              <i className="q1" title={c.when.title21} />
            </div>
            <div className="hr1">
              <b>{c.when.label4}</b>
              <i className="q3" title={c.when.title22} />
              <i className="q3" title={c.when.title23} />
              <i className="q2" title={c.when.title24} />
              <i className="q2" title={c.when.title25} />
              <i className="q3" title={c.when.title26} />
              {c.when.items7.map((item, i) => (
                <i key={i} className="q2" title={item} />
              ))}
              <i className="q3" title={c.when.title27} />
              <i className="q1" title={c.when.title28} />
              <i className="q1" title={c.when.title29} />
            </div>
            <div className="hr1">
              <b>{c.when.label5}</b>
              <i className="q4" title={c.when.title30} />
              {c.when.items8.map((item, i) => (
                <i key={i} className="q3" title={item} />
              ))}
              {c.when.items9.map((item, i) => (
                <i key={i} className="q2" title={item} />
              ))}
              <i className="q3" title={c.when.title31} />
              <i className="q4" title={c.when.title32}>
                {c.when.mark2}
              </i>
              <i className="q1" title={c.when.title33} />
              <i className="q0" title={c.when.title34} />
            </div>
            <div className="hr1">
              <b>{c.when.label6}</b>
              <i className="q2" title={c.when.title35} />
              <i className="q3" title={c.when.title36} />
              <i className="q3" title={c.when.title37} />
              <i className="q2" title={c.when.title38} />
              <i className="q2" title={c.when.title39} />
              {c.when.items10.map((item, i) => (
                <i key={i} className="q1" title={item} />
              ))}
              {c.when.items11.map((item, i) => (
                <i key={i} className="q0" title={item} />
              ))}
            </div>
            <div className="hr1">
              <b>{c.when.label7}</b>
              <i className="q0" title={c.when.title40} />
              <i className="q0" title={c.when.title41} />
              <i className="q1" title={c.when.title42} />
              <i className="q1" title={c.when.title43} />
              {c.when.items12.map((item, i) => (
                <i key={i} className="q0" title={item} />
              ))}
              <i className="q1" title={c.when.title44} />
              <i className="q1" title={c.when.title45} />
              <i className="q1" title={c.when.title46}>
                {c.when.mark3}
              </i>
              <i className="q1" title={c.when.title47} />
            </div>
            <p className="lg0">
              <span>{c.when.text2[0]}</span>
              <i className="q0" />
              <i className="q1" />
              <i className="q2" />
              <i className="q3" />
              <i className="q4" />
              <span>{c.when.text2[1]}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ask() {
  return (
    <section className="sec" id="ask" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.ask.title)}</h2>
          <p className="lead">{c.ask.lead}</p>
        </div>
        <div className="rp-q">
          <article>
            <h3>{c.ask.title2}</h3>
            <div className="vz">
              <div className="sb">
                {c.ask.items.map((item, i) => (
                  <p key={i}>
                    <span>{item.text[0]}</span>
                    <i>
                      <u style={{ width: item.width }} />
                    </i>
                    <b>{item.text[1]}</b>
                  </p>
                ))}
              </div>
            </div>
            <p>{c.ask.text}</p>
          </article>
          <article>
            <h3>{c.ask.title3}</h3>
            <div className="vz">
              <div className="bg">
                <b>{c.ask.label}</b>
                <span>{c.ask.text2}</span>
              </div>
            </div>
            <p>{c.ask.text3}</p>
          </article>
          <article>
            <h3>{c.ask.title4}</h3>
            <div className="vz">
              <div className="sb">
                {c.ask.items2.map((item, i) => (
                  <p key={i}>
                    <span>{item.text[0]}</span>
                    <i>
                      <u style={{ width: item.width }} />
                    </i>
                    <b>{item.text[1]}</b>
                  </p>
                ))}
              </div>
            </div>
            <p>{c.ask.text4}</p>
          </article>
          <article>
            <h3>{c.ask.title5}</h3>
            <div className="vz">
              <div className="fc">
                {c.ask.items3.map((item, i) => (
                  <Photo key={i} name={item} alt="" sizes="46px" className="face" />
                ))}
                <span>{c.ask.text5}</span>
              </div>
            </div>
            <p>{c.ask.text6}</p>
          </article>
          <article>
            <h3>{c.ask.title6}</h3>
            <div className="vz">
              <div className="sb">
                {c.ask.items4.map((item, i) => (
                  <p key={i}>
                    <span>{item.text[0]}</span>
                    <i>
                      <u style={{ width: item.width }} />
                    </i>
                    <b>{item.text[1]}</b>
                  </p>
                ))}
              </div>
            </div>
            <p>{c.ask.text7}</p>
          </article>
          <article>
            <h3>{c.ask.title7}</h3>
            <div className="vz">
              <div className="mb">
                {c.ask.items5.map((item, i) => (
                  <span key={i}>
                    <i style={{ height: item.height }} />
                    <u>{item.mark}</u>
                  </span>
                ))}
              </div>
            </div>
            <p>{c.ask.text8}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Month() {
  return (
    <section className="sec" id="month" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="rp-m">
          <Photo
            name={c.month.photo}
            alt=""
            sizes="(max-width: 640px) 95vw, (max-width: 1100px) 120vw, 1200px"
            style={{ objectPosition: "60% 40%" }}
          />
          <article>
            <header>
              <span>
                <small>{c.month.note}</small>
                <b>{c.month.label}</b>
              </span>
              <time>{c.month.time}</time>
            </header>
            <p>{c.month.text}</p>
            <p>
              {c.month.text2[0]}
              <b>{c.month.text2[1]}</b>
              {c.month.text2[2]}
              <b>{c.month.text2[3]}</b>
              {c.month.text2[4]}
            </p>
            <ul>
              {c.month.list.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  <span>
                    <b>{item.label}</b>
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </article>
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
        <ul className="cx-pl">
          {c.phone.list.map((item, i) => (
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
    </div>
  );
}
