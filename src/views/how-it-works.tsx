import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo, Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { WorkflowsScreen } from "@/screens/workflows";
import { MonthlyReportScreen } from "@/screens/monthly-report";
import { howItWorks as c } from "@/content/pages/how-it-works";
import { usePick } from "@/lib/behaviour";
import { css, cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerClip } from "@/sections/OwnerClip";
import { useReady } from "./how-it-works.state";
import "@/styles/pages/how-it-works.css";

export function HowItWorksPage() {
  return (
    <>
      <Hero />
      <Why />
      <Steps />
      <Who />
      <Ready />
      <Wait />
      <Month />
      <OwnerClip c={c.clip} />
      <Faq c={c.faq} paddingTop="clamp(64px,7vw,100px)" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  return (
    <section className="hero hwhero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 175vw, 1440px"
          eager
        />
      </div>
      <div className="wrap hwh">
        <div className="copy">
          <span className="tag">
            <span className="chip peach">
              <Icon name="wrench" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#steps">
              <Icon name="calendar-dots" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <div className="wcal">
          <header>
            <span>
              <b>{c.hero.label}</b>
              <small>{c.hero.note}</small>
            </span>
            <span className="lg0">
              <i className="a" />
              {c.hero.text}
              <i className="b" />
              {c.hero.text2}
            </span>
          </header>
          <div className="wkr">
            <div className="wkh">
              {c.hero.items.map((item, i) => (
                <span key={i}>
                  {item.text}
                  <b>{item.label}</b>
                </span>
              ))}
            </div>
            <div className="wkb">
              <span className="yo" style={{ gridColumn: "1/span 1" }}>
                <em>{c.hero.mark}</em>
                <Icon name="pencil-simple-line" />
                <span>
                  <b>{c.hero.label2}</b>
                  <small>{c.hero.note2}</small>
                </span>
              </span>
              <span className="us1" style={{ gridColumn: "1/span 2" }}>
                <em>{c.hero.mark2}</em>
                <Icon name="user-plus" />
                <span>
                  <b>{c.hero.label3}</b>
                </span>
              </span>
              <span className="yo" style={{ gridColumn: "3/span 1" }}>
                <em>{c.hero.mark3}</em>
                <Icon name="video-camera" />
                <span>
                  <b>{c.hero.label4}</b>
                  <small>{c.hero.note3}</small>
                </span>
              </span>
              <span className="us1" style={{ gridColumn: "4/span 2" }}>
                <em>{c.hero.mark4}</em>
                <Icon name="plugs-connected" />
                <span>
                  <b>{c.hero.label5}</b>
                </span>
              </span>
            </div>
          </div>
          <div className="wkr">
            <div className="wkh">
              {c.hero.items2.map((item, i) => (
                <span key={i}>
                  {item.text}
                  <b>{item.label}</b>
                </span>
              ))}
            </div>
            <div className="wkb">
              <span className="us1" style={{ gridColumn: "1/span 2" }}>
                <em>{c.hero.mark5}</em>
                <Icon name="note-pencil" />
                <span>
                  <b>{c.hero.label6}</b>
                </span>
              </span>
              <span className="yo" style={{ gridColumn: "3/span 1" }}>
                <em>{c.hero.mark6}</em>
                <Icon name="test-tube" />
                <span>
                  <b>{c.hero.label7}</b>
                  <small>{c.hero.note4}</small>
                </span>
              </span>
              <span className="live1" style={{ gridColumn: "4/span 1" }}>
                <em>{c.hero.mark7}</em>
                <Icon name="rocket-launch" />
                <span>
                  <b>{c.hero.label8}</b>
                </span>
              </span>
              <span className="us1" style={{ gridColumn: "5/span 1" }}>
                <em>{c.hero.mark8}</em>
                <Icon name="headphones" />
                <span>
                  <b>{c.hero.label9}</b>
                </span>
              </span>
            </div>
          </div>
          <footer>
            {c.hero.items3.map((item, i) => (
              <span key={i}>
                <small>{item.note}</small>
                <b>{item.label}</b>
              </span>
            ))}
          </footer>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const way = usePick();
  return (
    <section className="sec" id="why">
      <div className="wrap">
        <div className="two mt">
          <h2>{lines(c.why.title)}</h2>
          <p className="lead">{c.why.lead}</p>
        </div>
        <div className="tq">
          {c.why.buttons.map((item, i) => (
            <button key={i} type="button" aria-pressed={way.is(i)} onClick={way.pick(i)}>
              {item}
            </button>
          ))}
        </div>
        {c.why.items.map((item, i) => (
          <div key={i} className={cx("tr2", way.show(i))}>
            <div className="tr1 bad1">
              <header>
                <span className="chip gray0">
                  <Icon name="robot" />
                </span>
                <span>
                  <b>{c.why.label}</b>
                  <small>{c.why.note}</small>
                </span>
              </header>
              <div className="ex0">
                <p className="bub">{item.text}</p>
                <p className="bub me">{item.text2}</p>
              </div>
              <p>
                <Icon name="x-circle" />
                <span>{c.why.text}</span>
              </p>
            </div>
            <div className="tr1 good1">
              <header>
                <Photo name={c.why.photo} alt="" sizes="48px" className="face" />
                <span>
                  <b>{c.why.label2}</b>
                  <small>{c.why.note2}</small>
                </span>
              </header>
              <div className="ex0">
                <p className="bub">{item.text3}</p>
                <p className="bub me">{item.text4}</p>
              </div>
              <p>
                <Icon name="check-circle-f" />
                <span>{item.text5}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="sec does" id="steps">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="path" />
            </span>
            {c.steps.tag}
          </span>
          <h2>{lines(c.steps.title)}</h2>
        </div>
        <ol className="tln">
          <li>
            <div className="tx5">
              <time>{c.steps.time}</time>
              <h3>{c.steps.title2}</h3>
              <p>{c.steps.text}</p>
              <ul className="yu">
                <li className="yo">
                  <b>{c.steps.label}</b>
                  {c.steps.text2}
                </li>
                <li className="us1">
                  <b>{c.steps.label2}</b>
                  {c.steps.text3}
                </li>
              </ul>
            </div>
            <span className="tnd">
              <span className="chip sky">
                <Icon name="envelope-open" />
              </span>
            </span>
            <div className="pc5">
              <Photo
                name={c.steps.photo}
                alt=""
                sizes="(max-width: 640px) 120vw, (max-width: 1100px) 85vw, 560px"
                style={{ objectPosition: "60% 30%" }}
              />
              <div className="ov1">
                <p className="r">
                  <span>
                    <b>{c.steps.text4[0]}</b>
                    <small>{c.steps.text4[1]}</small>
                  </span>
                  <span className="ok e">{c.steps.text4[2]}</span>
                </p>
                <div className="pg8">
                  <i style={{ width: "87%" }} />
                </div>
              </div>
            </div>
          </li>
          <li>
            <div className="tx5">
              <time>{c.steps.time2}</time>
              <h3>{c.steps.title3}</h3>
              <p>{c.steps.text5}</p>
              <ul className="yu">
                <li className="yo">
                  <b>{c.steps.label3}</b>
                  {c.steps.text6}
                </li>
                <li className="us1">
                  <b>{c.steps.label4}</b>
                  {c.steps.text7}
                </li>
              </ul>
            </div>
            <span className="tnd">
              <span className="chip butter">
                <Icon name="video-camera" />
              </span>
            </span>
            <div className="pc5">
              <Photo
                name={c.steps.photo2}
                alt={c.steps.alt}
                sizes="(max-width: 640px) 95vw, (max-width: 1100px) 85vw, 560px"
                style={{ objectPosition: "50% 22%" }}
              />
              <div className="ov1">
                <p className="kd">
                  <Icon name="note-pencil" />
                  {c.steps.text8}
                </p>
                <ul className="mini">
                  {c.steps.mini.map((item, i) => (
                    <li key={i}>
                      <Icon name="check-circle-f" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
          <li>
            <div className="tx5">
              <time>{c.steps.time3}</time>
              <h3>{c.steps.title4}</h3>
              <p>{c.steps.text9}</p>
              <ul className="yu">
                <li className="yo">
                  <b>{c.steps.label5}</b>
                  {c.steps.text10}
                </li>
                <li className="us1">
                  <b>{c.steps.label6}</b>
                  {c.steps.text11}
                </li>
              </ul>
            </div>
            <span className="tnd">
              <span className="chip mint">
                <Icon name="plugs-connected" />
              </span>
            </span>
            <div className="pc5">
              <div className="crop" style={{ height: 380 }}>
                <div style={{ width: "145%", left: "-24.3%", top: -34 }}>
                  <div className="scale">
                    <WorkflowsScreen />
                  </div>
                </div>
              </div>
              <div className="ov1">
                <div className="cnx">
                  {c.steps.items.map((item, i) => (
                    <span key={i}>
                      <AppLogo name={item.logo} alt="" />
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
          <li>
            <div className="tx5">
              <time>{c.steps.time4}</time>
              <h3>{c.steps.title5}</h3>
              <p>{c.steps.text12}</p>
              <ul className="yu">
                <li className="yo">
                  <b>{c.steps.label7}</b>
                  {c.steps.text13}
                </li>
                <li className="us1">
                  <b>{c.steps.label8}</b>
                  {c.steps.text14}
                </li>
              </ul>
            </div>
            <span className="tnd">
              <span className="chip peach">
                <Icon name="test-tube" />
              </span>
            </span>
            <div className="pc5">
              <Photo
                name={c.steps.photo3}
                alt=""
                sizes="(max-width: 640px) 95vw, (max-width: 1100px) 85vw, 560px"
                style={{ objectPosition: "50% 30%" }}
              />
              <div className="ov1">
                <p className="bub">{c.steps.text15}</p>
                <p className="bub me">{c.steps.text16}</p>
              </div>
            </div>
          </li>
          <li>
            <div className="tx5">
              <time>{c.steps.time5}</time>
              <h3>{c.steps.title6}</h3>
              <p>{c.steps.text17}</p>
              <ul className="yu">
                <li className="yo">
                  <b>{c.steps.label9}</b>
                  {c.steps.text18}
                </li>
                <li className="us1">
                  <b>{c.steps.label10}</b>
                  {c.steps.text19}
                </li>
              </ul>
            </div>
            <span className="tnd">
              <span className="chip mint">
                <Icon name="rocket-launch" />
              </span>
            </span>
            <div className="pc5">
              <Photo
                name={c.steps.photo4}
                alt=""
                sizes="(max-width: 640px) 135vw, (max-width: 1100px) 85vw, 580px"
                style={{ objectPosition: "40% 30%" }}
              />
              <div className="ov1">
                <ul className="sws">
                  <li>
                    <span className="chip mint">
                      <Icon name="phone-call" />
                    </span>
                    {c.steps.text20}
                    <i className="sw1" />
                  </li>
                  <li>
                    <span className="chip sky">
                      <Icon name="chat-circle-dots" />
                    </span>
                    {c.steps.text21}
                    <i className="sw1" />
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li>
            <div className="tx5">
              <time>{c.steps.time6}</time>
              <h3>{c.steps.title7}</h3>
              <p>{c.steps.text22}</p>
              <ul className="yu">
                <li className="yo">
                  <b>{c.steps.label11}</b>
                  {c.steps.text23}
                </li>
                <li className="us1">
                  <b>{c.steps.label12}</b>
                  {c.steps.text24}
                </li>
              </ul>
            </div>
            <span className="tnd">
              <span className="chip sky">
                <Icon name="magnifying-glass" />
              </span>
            </span>
            <div className="pc5">
              <div className="crop" style={{ height: 380 }}>
                <div style={{ width: "145%", left: "-24.3%", top: -34 }}>
                  <div className="scale">
                    <MonthlyReportScreen />
                  </div>
                </div>
              </div>
              <div className="ov1">
                <p className="r">
                  <span className="chip sky">
                    <Icon name="chart-line-up" />
                  </span>
                  <span>
                    <b>{c.steps.text25[0]}</b>
                    <small>{c.steps.text25[1]}</small>
                  </span>
                </p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}

function Who() {
  return (
    <section className="sec" id="who">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="users-three" />
            </span>
            {c.who.tag}
          </span>
          <h2>{c.who.title}</h2>
        </div>
        <div className="wdw">
          <div className="yoc">
            <div className="yo2">
              <header>
                <Photo name={c.who.photo} alt="" sizes="60px" className="face" />
                <span>
                  <b>{c.who.label}</b>
                  <small>{c.who.note}</small>
                </span>
              </header>
              <ul>
                {c.who.list.map((item, i) => (
                  <li key={i}>
                    <Icon name={item.icon} />
                    <span>{item.text}</span>
                    <small>{item.note}</small>
                  </li>
                ))}
              </ul>
              <p>{c.who.text}</p>
            </div>
            <figure className="mnw">
              <Photo
                name={c.who.photo2}
                alt=""
                sizes="(max-width: 640px) 95vw, (max-width: 1100px) 95vw, 440px"
                style={{ objectPosition: "50% 26%" }}
              />
              <figcaption>{c.who.caption}</figcaption>
            </figure>
          </div>
          <div className="us2">
            <header>
              <span className="hub">
                <Logo kind="mark" alt="" />
              </span>
              <span>
                <b>{c.who.label2}</b>
                <small>{c.who.note2}</small>
              </span>
            </header>
            <ul>
              {c.who.list2.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle-f" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ready() {
  const ready = useReady();
  return (
    <section className="sec" id="ready" style={{ paddingTop: 0 }}>
      <div className="wrap rdg">
        <div className="l">
          <span className="tag">
            <span className="chip sky">
              <Icon name="clipboard-text" />
            </span>
            {c.ready.tag}
          </span>
          <h2>{lines(c.ready.title)}</h2>
          <p className="lead">{c.ready.lead}</p>
          <div className="rdc">
            <div className="ring1" style={css({ "--v": ready.angle })}>
              <b>{ready.count}</b>
              <small>{c.ready.note}</small>
            </div>
            <p>{ready.line}</p>
          </div>
        </div>
        <ul className="rdl">
          {c.ready.list.map((item, i) => (
            <li key={i}>
              <button type="button" aria-pressed={ready.on(i)} onClick={ready.flip(i)}>
                <i>
                  <Icon name="check-b" />
                </i>
                <Icon name={item.icon} />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Wait() {
  return (
    <section className="sec" id="wait" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="wtb">
          <div className="two mt">
            <h2>{lines(c.wait.title)}</h2>
            <p className="lead">{c.wait.lead}</p>
          </div>
          <ul className="lns">
            {c.wait.list.map((item, i) => (
              <li key={i}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <div className="ln3">
                  <span className="d1">
                    <i />
                    {item.text2}
                  </span>
                  <span className="n9">
                    <i />
                    {item.text3}
                  </span>
                  <span>
                    <i />
                    {item.text4}
                  </span>
                </div>
                <b>{item.label}</b>
              </li>
            ))}
            <li>
              <span className="chip mint">
                <Icon name="phone-call" />
              </span>
              <h3>{c.wait.title2}</h3>
              <p>{c.wait.text}</p>
              <div className="ln3">
                {c.wait.items.map((item, i) => (
                  <span key={i} className="d1">
                    <i />
                    {item}
                  </span>
                ))}
              </div>
              <b>{c.wait.label}</b>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Month() {
  return (
    <section className="sec" id="month" style={{ paddingTop: 0, overflow: "hidden" }}>
      <div className="wrap">
        <div className="mng">
          <div className="l">
            <span className="tag">
              <span className="chip mint">
                <Icon name="arrows-clockwise" />
              </span>
              {c.month.tag}
            </span>
            <h2>{lines(c.month.title)}</h2>
            <p className="lead">{c.month.lead}</p>
            <div className="chg">
              <p>{c.month.text}</p>
              <ol>
                {c.month.list.map((item, i) => (
                  <li key={i}>
                    <time>{item.time}</time>
                    <span>
                      <small>{item.note}</small>
                      <b>{item.label}</b>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mpc">
            <Photo
              name={c.month.photo}
              alt=""
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 95vw, 800px"
              style={{ objectPosition: "50% 30%" }}
            />
            <div className="bezel">
              <div className="scale">
                <MonthlyReportScreen />
              </div>
            </div>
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
        <div className="shft">
          <span className="chip butter">
            <Icon name="video-camera" />
          </span>
          <h3>{c.phone.title}</h3>
          <small>{c.phone.note}</small>
        </div>
        <ul className="agd">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <Icon name="check-circle-f" />
              {item}
            </li>
          ))}
        </ul>
        <p className="acc1">{c.phone.text}</p>
      </div>
    </div>
  );
}
