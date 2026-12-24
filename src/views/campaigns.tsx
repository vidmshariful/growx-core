import { type ComponentType, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { EmailResultsScreen } from "@/screens/email-results";
import { SocialPlannerScreen } from "@/screens/social-planner";
import { EmailBuilderScreen } from "@/screens/email-builder";
import { TextCampaignScreen } from "@/screens/text-campaign";
import { campaigns as c } from "@/content/pages/campaigns";
import { css, cx, lines, usd } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { PartJobs } from "@/sections/PartJobs";
import { useCrowd, usePaid } from "./campaigns.state";
import "@/styles/platform.css";
import "@/styles/pages/campaigns.css";

const screens: Record<string, ComponentType> = {
  "email-builder": EmailBuilderScreen,
  "text-campaign": TextCampaignScreen,
  "social-planner": SocialPlannerScreen,
  "email-results": EmailResultsScreen,
};

export function CampaignsPage() {
  return (
    <div className="crm">
      <Hero />
      <Who />
      <Results />
      <Month />
      <Small />
      <Paid />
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
    <section className="hero cg-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 220vw, 1640px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip sky">
              <Icon name="envelope-open" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#who">
              <Icon name="users-three" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <div className="cg-3">
          <figure className="em">
            <header>
              <Icon name="envelope-simple" />
              <span>
                <b>{c.hero.label}</b>
                <small>{c.hero.note}</small>
              </span>
            </header>
            <Photo
              name={c.hero.photo2}
              alt=""
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 50vw, 440px"
              style={{ objectPosition: "50% 40%" }}
              eager
            />
            <div>
              <p className="h">{c.hero.text}</p>
              <p>{c.hero.text2}</p>
              <span className="bn">{c.hero.text3}</span>
            </div>
            <figcaption>{c.hero.caption}</figcaption>
          </figure>
          <figure className="tx">
            <div className="sc">
              <span className="isl" />
              <small>{c.hero.note2}</small>
              {c.hero.items.map((item, i) => (
                <p key={i} className={cx("bub", item.kind)}>
                  {item.text}
                </p>
              ))}
            </div>
            <figcaption>{c.hero.caption2}</figcaption>
          </figure>
          <figure className="so">
            <header>
              <AppLogo name="instagram" alt="" className="lg" />
              <b>{c.hero.label2}</b>
            </header>
            <Photo
              name={c.hero.photo3}
              alt=""
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 95vw, 400px"
              style={{ objectPosition: "50% 40%" }}
              eager
            />
            <p>{c.hero.text4}</p>
            <footer>
              {c.hero.icons.map((item, i) => (
                <Icon key={i} name={item} />
              ))}
            </footer>
            <figcaption>{c.hero.caption3}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Who() {
  const crowd = useCrowd();
  return (
    <section className="sec" id="who">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.who.title)}</h2>
          <p className="lead">{c.who.lead}</p>
        </div>
        <div className="cg-w">
          <div className="l">
            <h3>{c.who.title2}</h3>
            <ul>
              {c.who.list.map((item, i) => (
                <li key={i}>
                  <button type="button" aria-pressed={crowd.on(i)} onClick={crowd.flip(i)}>
                    <Icon name={item.icon} />
                    <b>{item.label}</b>
                    <Icon name="check-b" />
                  </button>
                </li>
              ))}
            </ul>
            <p className="mut">{c.who.text}</p>
          </div>
          <div className="r">
            <header>
              <b>{crowd.count}</b>
              <span>
                {c.who.text2}
                <small>{c.who.note}</small>
              </span>
            </header>
            <div className="dots" aria-hidden="true">
              {c.who.dots.map((item, i) => (
                <i key={i} className={cx(item.tone, crowd.dot(i))}>
                  {item.mark}
                </i>
              ))}
            </div>
            <div className="sg">
              <Icon name="note-pencil" />
              <p>
                <b>{c.who.label}</b>
                {crowd.message}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section className="sec" id="results" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="cg-r">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="chart-line-up" />
              </span>
              {c.results.tag}
            </span>
            <h2>{lines(c.results.title)}</h2>
            <p>{c.results.text}</p>
          </div>
          <ol>
            {c.results.list.map((item, i) => (
              <li key={i} style={css({ "--w": item.w })}>
                <span>
                  <Icon name={item.icon} />
                  {item.text}
                </span>
                <i />
                <b>{item.label}</b>
              </li>
            ))}
          </ol>
          <div className="end">
            <b>{c.results.label}</b>
            <span>{c.results.text2}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Month() {
  return (
    <section className="sec does" id="month">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="calendar-dots" />
            </span>
            {c.month.tag}
          </span>
          <h2>{lines(c.month.title)}</h2>
          <p className="lead">{c.month.lead}</p>
        </div>
        <div className="cg-m" role="group" aria-label={c.month.aria} tabIndex={0}>
          <div className="hd">
            <span />
            {c.month.items.map((item, i) => (
              <span key={i}>{item}</span>
            ))}
          </div>
          {c.month.items2.map((item, i) => (
            <div key={i} className="rw">
              <b>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                {item.label}
              </b>
              {item.items.map((sub, j) => (
                <span key={j} className={sub.tone} style={{ gridColumn: sub.gridColu }}>
                  {sub.text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Small() {
  return (
    <section className="sec" id="small">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="hand-waving" />
            </span>
            {c.small.tag}
          </span>
          <h2>{lines(c.small.title)}</h2>
          <p className="lead">{c.small.lead}</p>
        </div>
        <div className="cx-3">
          <article>
            <div className="pc sky">
              <div className="mu">
                <p className="bub">{c.small.text}</p>
                <p className="bub me">{c.small.text2}</p>
                <p className="op on">{c.small.text3}</p>
              </div>
            </div>
            <h3>{c.small.title2}</h3>
            <p className="mut">{c.small.text4}</p>
          </article>
          <article>
            <div className="pc butter">
              <div className="mu">
                <p className="tp">
                  <Icon name="moon-stars" />
                  {c.small.text5}
                </p>
                <div className="cg-q">
                  {c.small.items.map((item, i) => (
                    <i key={i} className={item.kind} />
                  ))}
                </div>
                <p className="cg-l">
                  {c.small.items2.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </p>
                <p className="op on">{c.small.text6}</p>
              </div>
            </div>
            <h3>{c.small.title3}</h3>
            <p className="mut">{c.small.text7}</p>
          </article>
          <article>
            <div className="pc peach">
              <div className="mu">
                <p className="tp">
                  <Icon name="seal-check" />
                  {c.small.text8}
                </p>
                <p className="op on">
                  {c.small.text9}
                  <Icon name="check-b" />
                </p>
                <p className="op on">
                  {c.small.text10}
                  <Icon name="check-b" />
                </p>
                <p className="op">
                  {c.small.text11[0]}
                  <em>{c.small.text11[1]}</em>
                </p>
              </div>
            </div>
            <h3>{c.small.title4}</h3>
            <p className="mut">{c.small.text12}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

/** What the phone next to the last button shows. */
function Paid() {
  const { list, instagram, facebook, google, linkedin } = c.paid;
  const paid = usePaid(list);
  const [clicks, jobs, perJob] = c.paid.terms;
  const pictures: Record<string, ReactNode> = {
    instagram: (
      <div className="ig">
        <Photo name={instagram.photo} alt="" sizes="(max-width: 1180px) 50vw, 300px" />
        <p>
          <b>{instagram.label}</b>
          {instagram.text}
        </p>
      </div>
    ),
    facebook: (
      <div className="fb">
        <p>{facebook.text}</p>
        <Photo
          name={facebook.photo}
          alt=""
          sizes="(max-width: 1180px) 50vw, 300px"
          style={{ objectPosition: "50% 40%" }}
        />
        <span>
          <b>{facebook.label}</b>
          <u>{facebook.button}</u>
        </span>
      </div>
    ),
    "google-icon": (
      <div className="goo">
        <span className="gq">
          <Icon name="magnifying-glass" />
          {google.search}
        </span>
        <small>{google.note}</small>
        <b>{google.label}</b>
        <p>{google.text}</p>
        {google.links.map((link) => (
          <i key={link}>{link}</i>
        ))}
      </div>
    ),
    "linkedin-icon": (
      <div className="li">
        <p>{linkedin.text}</p>
        <Photo
          name={linkedin.photo}
          alt=""
          sizes="(max-width: 1180px) 50vw, 300px"
          style={{ objectPosition: "60% 40%" }}
        />
        <span>{linkedin.note}</span>
      </div>
    ),
  };
  return (
    <section className="sec does" id="paid">
      <div className="wrap" ref={paid.ref}>
        <div className="two">
          <div className="cx-hd">
            <span className="tag">
              <span className="chip peach">
                <Icon name="megaphone" />
              </span>
              {c.paid.tag}
            </span>
            <h2>{lines(c.paid.title)}</h2>
          </div>
          <p className="lead">{c.paid.lead}</p>
        </div>
        <div className="pa-b">
          <div className="bar">
            <div className="tg" role="group" aria-label={c.paid.aria}>
              {c.paid.sorts.map((item, i) => (
                <button key={i} type="button" aria-pressed={paid.is(i)} onClick={paid.pick(i)}>
                  {item.button}
                </button>
              ))}
            </div>
            <p aria-live="polite">{c.paid.sorts[paid.step].text}</p>
          </div>
          <ol>
            {list.map((item, i) => {
              const card = paid.card(i);
              return (
                <li key={i} className={card.className} style={card.style}>
                  <header>
                    <AppLogo name={item.logo} alt="" />
                    <b>{item.label}</b>
                    <span className="rk">{card.rank}</span>
                  </header>
                  <div className="cr">{pictures[item.logo]}</div>
                  <dl>
                    <div className="c">
                      <dt>{clicks}</dt>
                      <dd>{item.clicks}</dd>
                    </div>
                    <div className="j">
                      <dt>{jobs}</dt>
                      <dd>{item.jobs}</dd>
                    </div>
                    <div className="p">
                      <dt>{perJob}</dt>
                      <dd>{usd(item.spent / item.jobs)}</dd>
                    </div>
                  </dl>
                  <span className="mt" aria-hidden="true">
                    <i />
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
        <ul className="pa-3">
          {c.paid.rules.map((item, i) => (
            <li key={i}>
              <Icon name={item.icon} />
              <span>
                <b>{item.label}</b>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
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
        <ul className="cx-pl">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <Photo name={item.photo} alt="" sizes="38px" className="face" />
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
              <em>{item.mark}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
