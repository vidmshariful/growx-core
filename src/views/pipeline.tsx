import { type ComponentType } from "react";
import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { QuotesBoardScreen } from "@/screens/quotes-board";
import { PastCustomersScreen } from "@/screens/past-customers";
import { EstimateScreen } from "@/screens/estimate";
import { QuoteRecordScreen } from "@/screens/quote-record";
import { pipeline as c } from "@/content/pages/pipeline";
import { usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { PartJobs } from "@/sections/PartJobs";
import { useSignature } from "./pipeline.state";
import "@/styles/platform.css";
import "@/styles/pages/pipeline.css";

const screens: Record<string, ComponentType> = {
  "quotes-board": QuotesBoardScreen,
  "quote-record": QuoteRecordScreen,
  estimate: EstimateScreen,
  "past-customers": PastCustomersScreen,
};

export function PipelinePage() {
  return (
    <div className="crm">
      <Hero />
      <Job />
      <Today />
      <Own />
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
    <section className="hero pi-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 390vw, (max-width: 1100px) 175vw, 1580px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip peach">
              <Icon name="kanban" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#job">
              <Icon name="path" />
              {c.hero.button2}
            </a>
          </div>
        </div>
      </div>
      <div className="pi-bd" role="group" aria-label={c.hero.aria} tabIndex={0}>
        <section aria-label={c.hero.aria2}>
          <header>
            <b>{c.hero.label}</b>
            <span>{c.hero.text}</span>
            <em>{c.hero.mark}</em>
          </header>
          <ul>
            <li>
              <p>
                <b>{c.hero.text2[0]}</b>
                <em>{c.hero.text2[1]}</em>
              </p>
              <small>
                <span className="cx-av sky">{c.hero.text3}</span>
                {c.hero.note}
              </small>
              <span>{c.hero.text4}</span>
            </li>
            <li>
              <Photo
                name={c.hero.photo2}
                alt=""
                sizes="(max-width: 640px) 65vw, (max-width: 1100px) 30vw, 220px"
                style={{ objectPosition: "50% 50%" }}
                eager
              />
              <p>
                <b>{c.hero.text5[0]}</b>
                <em>{c.hero.text5[1]}</em>
              </p>
              <small>
                <Photo name={c.hero.photo3} alt="" sizes="26px" className="face" />
                {c.hero.note2}
              </small>
              <span>{c.hero.text6}</span>
            </li>
            <li>
              <p>
                <b>{c.hero.text7[0]}</b>
                <em>{c.hero.text7[1]}</em>
              </p>
              <small>
                <span className="cx-av sky">{c.hero.text8}</span>
                {c.hero.note3}
              </small>
              <span>{c.hero.text9}</span>
            </li>
          </ul>
        </section>
        {c.hero.items.map((item, i) => (
          <section key={i} aria-label={item.aria}>
            <header>
              <b>{item.label}</b>
              <span>{item.text}</span>
              <em>{item.mark}</em>
            </header>
            <ul>
              <li className={item.kind}>
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="(max-width: 640px) 65vw, (max-width: 1100px) 30vw, 240px"
                  style={{ objectPosition: item.pos }}
                  eager
                />
                <p>
                  <b>{item.text2[0]}</b>
                  <em>{item.text2[1]}</em>
                </p>
                <small>
                  <Photo name={item.photo2} alt="" sizes="27px" className="face" />
                  {item.note}
                </small>
                <span>{item.text3}</span>
              </li>
              {item.list.map((sub, j) => (
                <li key={j} className={sub.kind}>
                  <p>
                    <b>{sub.text[0]}</b>
                    <em>{sub.text[1]}</em>
                  </p>
                  <small>
                    <span className="cx-av sky">{sub.text2}</span>
                    {sub.note}
                  </small>
                  <span>{sub.text3}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section aria-label={c.hero.aria3}>
          <header>
            <b>{c.hero.label2}</b>
            <span>{c.hero.text10}</span>
            <em>{c.hero.mark2}</em>
          </header>
          <ul>
            <li>
              <p>
                <b>{c.hero.text11[0]}</b>
                <em>{c.hero.text11[1]}</em>
              </p>
              <small>
                <span className="cx-av sky">{c.hero.text12}</span>
                {c.hero.note4}
              </small>
              <span>{c.hero.text13}</span>
            </li>
            <li>
              <Photo
                name={c.hero.photo4}
                alt=""
                sizes="(max-width: 640px) 65vw, (max-width: 1100px) 30vw, 220px"
                style={{ objectPosition: "50% 40%" }}
                eager
              />
              <p>
                <b>{c.hero.text14[0]}</b>
                <em>{c.hero.text14[1]}</em>
              </p>
              <small>
                <Photo name={c.hero.photo5} alt="" sizes="26px" className="face" />
                {c.hero.note5}
              </small>
              <span>{c.hero.text15}</span>
            </li>
          </ul>
        </section>
      </div>
    </section>
  );
}

function Job() {
  const sign = useSignature();
  const stage = usePick(2);
  return (
    <section className="sec does" id="job">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.job.title)}</h2>
          <p className="lead">{c.job.lead}</p>
        </div>
        <div className="pi-jb">
          <div className="pi-tb">
            {c.job.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={stage.is(i)} onClick={stage.pick(i)}>
                <i>
                  <Icon name="check-b" />
                </i>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </button>
            ))}
          </div>
          <div className="pi-pn">
            <div className={stage.show(0)}>
              <Photo
                name={c.job.photo}
                alt=""
                sizes="(max-width: 640px) 310vw, (max-width: 1100px) 115vw, 1200px"
                style={{ objectPosition: "50% 40%" }}
              />
              <div className="tx">
                <h3>{c.job.title2}</h3>
                <p>{c.job.text}</p>
              </div>
              <div className="pi-c">
                <p className="tp">
                  <Icon name="browser" />
                  {c.job.text2}
                </p>
                <dl>
                  {c.job.items.map((item, i) => (
                    <div key={i}>
                      <dt>{item.term}</dt>
                      <dd>{item.detail}</dd>
                    </div>
                  ))}
                </dl>
                <p className="al">
                  <Icon name="bell" />
                  {c.job.text3}
                </p>
              </div>
            </div>
            <div className={stage.show(1)}>
              <Photo
                name={c.job.photo2}
                alt=""
                sizes="(max-width: 640px) 330vw, (max-width: 1100px) 115vw, 1200px"
                style={{ objectPosition: "50% 25%" }}
              />
              <div className="tx">
                <h3>{c.job.title3}</h3>
                <p>{c.job.text4}</p>
              </div>
              <div className="pi-c">
                <p className="tp">
                  <Icon name="camera" />
                  {c.job.text5}
                </p>
                <div className="gr">
                  {c.job.items2.map((item, i) => (
                    <Photo
                      key={i}
                      name={item.photo}
                      alt=""
                      sizes="(max-width: 640px) 50vw, (max-width: 1100px) 25vw, 200px"
                      style={{ objectPosition: item.pos }}
                    />
                  ))}
                  <span>{c.job.text6}</span>
                </div>
                <p className="nt">
                  <Icon name="note-pencil" />
                  <span>
                    <b>{c.job.text7[0]}</b>
                    {c.job.text7[1]}
                  </span>
                </p>
              </div>
            </div>
            <div className={stage.show(2)}>
              <Photo
                name={c.job.photo3}
                alt=""
                sizes="(max-width: 640px) 305vw, (max-width: 1100px) 115vw, 1200px"
                style={{ objectPosition: "50% 50%" }}
              />
              <div className="tx">
                <h3>{c.job.title4}</h3>
                <p>{c.job.text8}</p>
              </div>
              <div className="pi-c doc">
                <header>
                  <b>{c.job.label}</b>
                  <span>{c.job.text9}</span>
                </header>
                {c.job.items3.map((item, i) => (
                  <p key={i}>
                    <span>{item.text[0]}</span>
                    <b>{item.text[1]}</b>
                  </p>
                ))}
                <footer>
                  <span>{c.job.text10}</span>
                  <b>{c.job.label2}</b>
                </footer>
                <p className="al">
                  <Icon name="envelope-open" />
                  {c.job.text11}
                </p>
              </div>
            </div>
            <div className={stage.show(3)}>
              <Photo
                name={c.job.photo4}
                alt=""
                sizes="(max-width: 640px) 295vw, (max-width: 1100px) 105vw, 1200px"
                style={{ objectPosition: "50% 35%" }}
              />
              <div className="tx">
                <h3>{c.job.title5}</h3>
                <p>{c.job.text12}</p>
              </div>
              <div className="pi-c doc">
                <header>
                  <b>{c.job.label3}</b>
                  <span>{c.job.text13}</span>
                </header>
                <div className={cx("sg", sign.className)}>
                  <small>{c.job.note}</small>
                  <svg viewBox="0 0 260 70" aria-hidden="true">
                    <path
                      d="M8 48c14-34 26-38 24-14-2 20-18 28-20 14-2-16 30-22 40-12 6 8-8 18-12 10-4-10 16-16 24-8 5 6 2 14 8 12 8-2 10-18 16-16 5 2-2 16 6 14 10-3 14-34 24-40-10 18-18 42-10 44 9 2 16-22 24-24 6 0-4 18 4 19 8 0 12-14 20-20 6-4 10 0 8 6-3 9-12 12-14 6-1-8 14-16 22-12 10 5 18 6 40-8"
                      pathLength="1"
                    />
                  </svg>
                </div>
                <button type="button" className="btn b1" onClick={sign.flip}>
                  {sign.button}
                </button>
                <p className={cx("al", sign.after)}>
                  <Icon name="check-circle-f" />
                  {c.job.text14}
                </p>
              </div>
            </div>
            <div className={stage.show(4)}>
              <Photo
                name={c.job.photo5}
                alt=""
                sizes="(max-width: 640px) 260vw, (max-width: 1100px) 105vw, 1200px"
                style={{ objectPosition: "50% 50%" }}
              />
              <div className="tx">
                <h3>{c.job.title6}</h3>
                <p>{c.job.text15}</p>
              </div>
              <div className="pi-c">
                <p className="tp">
                  <Icon name="receipt" />
                  {c.job.text16}
                </p>
                <div className="pd">
                  <b>{c.job.label4}</b>
                  <span>
                    <Icon name="check-circle-f" />
                    {c.job.text17}
                  </span>
                </div>
                <figure>
                  <Stars n={5} label={c.job.label5} />
                  <p>{c.job.text18}</p>
                  <small>
                    <Photo name={c.job.photo6} alt="" sizes="32px" className="face" />
                    {c.job.note2}
                  </small>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Today() {
  return (
    <section className="sec" id="today">
      <div className="wrap">
        <div className="pi-nd">
          <div className="mn">
            <span className="tag">
              <span className="chip mint">
                <Icon name="currency-dollar" />
              </span>
              {c.today.tag}
            </span>
            <h2>{c.today.title}</h2>
            <p className="lead">{c.today.lead}</p>
            <div className="pi-sb" role="img" aria-label={c.today.aria}>
              {c.today.items.map((item, i) => (
                <span key={i} style={{ flex: item.flex, background: item.fill }} />
              ))}
            </div>
            <ul>
              {c.today.list.map((item, i) => (
                <li key={i}>
                  <i style={{ background: item.fill }} />
                  {item.text}
                  <b>{item.label}</b>
                </li>
              ))}
            </ul>
          </div>
          <div className="qt">
            <h3>{c.today.title2}</h3>
            <ul>
              {c.today.list2.map((item, i) => (
                <li key={i}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <em>{item.mark}</em>
                  <u>{item.mark2}</u>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Own() {
  const owner = usePick();
  return (
    <section className="sec" id="own">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="pencil-simple" />
            </span>
            {c.own.tag}
          </span>
          <h2>{lines(c.own.title)}</h2>
          <p className="lead">{c.own.lead}</p>
        </div>
        <div className="pi-ow">
          <div className="bs">
            {c.own.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={owner.is(i)} onClick={owner.pick(i)}>
                <Icon name={item.icon} />
                {item.button}
              </button>
            ))}
          </div>
          {c.own.items.map((item, i) => (
            <div key={i} className={cx("pn", owner.show(i))}>
              <Photo
                name={item.photo}
                alt=""
                sizes="(max-width: 640px) 195vw, (max-width: 1100px) 95vw, 1200px"
                style={{ objectPosition: item.pos }}
              />
              <ol>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <i>{sub.mark}</i>
                    {sub.text}
                  </li>
                ))}
              </ol>
            </div>
          ))}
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
