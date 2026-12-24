import { Icon, Stars, Tick } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo, Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { Clip, MailForm, PlayToggle } from "@/components/Controls";
import { DashboardScreen } from "@/screens/dashboard";
import { home as c } from "@/content/pages/home";
import { askBox } from "@/content/shared";
import { site } from "@/content/site";
import { useAsk, useBilling } from "@/lib/behaviour";
import { isOn } from "@/lib/modules";
import { css, cx, lines, oneLine, times } from "@/lib/ui";
import { AskAnswers, AskBar } from "@/sections/AskBox";
import { CallReceptionist } from "@/sections/CallReceptionist";
import { DemoCta } from "@/sections/DemoCta";
import { FilmButton, FilmModal } from "@/components/Film";
import { StoryModal } from "@/components/StoryModal";
import { useDay, usePopup } from "./home.state";
import "@/styles/social.css";
import "@/styles/pages/home.css";

export function HomePage() {
  return (
    <>
      <Hero />
      <Logos />
      <Day />
      <Team />
      {isOn("askAi") && <Ask />}
      <CallReceptionist c={c.call} />
      <How />
      <Compare />
      <Integrations />
      <Story />
      <Reviews />
      <Pricing />
      <Faq />
      <Guides />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  const film = usePopup();
  return (
    <section className="hero flm-h" id="top">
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
            <span className="chip mint">
              <Icon name="storefront" />
            </span>
            {c.hero.tag}
          </span>
          <h1>
            {c.hero.title[0]}
            <br />
            {c.hero.title[1]}
            <span style={{ whiteSpace: "nowrap" }}>{c.hero.title[2]}</span>
          </h1>
          <p className="lead">{c.hero.lead}</p>
          <MailForm placeholder={c.hero.placeholder} button={c.hero.button} />
          <div className="social">
            <span className="fs">
              {c.hero.items.map((item, i) => (
                <Photo key={i} name={item} alt="" sizes="36px" className="face" />
              ))}
            </span>
            <Stars n={5} label={c.hero.label} />
            <span>{c.hero.text}</span>
          </div>
        </div>
        <div className="stagewrap">
          <div className="bezel">
            <div className="scale">
              <DashboardScreen />
            </div>
          </div>
          <FilmButton open={film.open} />
          <div className="float f1" aria-hidden="true">
            <span className="chip mint">
              <Icon name="phone-incoming" />
            </span>
            <span>
              <b>{c.hero.label2}</b>
              <small>{c.hero.note}</small>
            </span>
          </div>
          <div className="float f2" aria-hidden="true">
            <div className="row">
              <Stars n={5} />
              <small>{c.hero.note2}</small>
            </div>
            <span>{c.hero.text2}</span>
            <span className="ok" style={{ justifySelf: "start" }}>
              <Icon name="check-b" />
              {c.hero.status}
            </span>
          </div>
        </div>
      </div>
      <FilmModal popup={film} />
    </section>
  );
}

function Logos() {
  return (
    <section className="logos" aria-label={c.logos.aria}>
      <p>{c.logos.text}</p>
      <div className="mq">
        <ul>
          <li className="l1">
            <Icon name="tooth-f" />
            {c.logos.text2}
          </li>
          <li className="l6" style={{ fontSize: 17 }}>
            <Icon name="house-line-f" />
            {c.logos.text3}
          </li>
          <li className="l2" style={{ fontSize: 23 }}>
            <Icon name="scissors-f" />
            {c.logos.text4}
          </li>
          <li className="l7">
            <Icon name="car-profile-f" />
            {c.logos.text5}
          </li>
          <li className="l3" style={{ fontSize: 21 }}>
            <Icon name="drop-f" />
            {c.logos.text6}
          </li>
          <li className="l4" style={{ letterSpacing: ".12em", fontSize: 18 }}>
            <Icon name="flower-lotus-f" />
            {c.logos.text7}
          </li>
          <li className="l8" style={{ fontSize: 22 }}>
            <Icon name="barbell-f" />
            {c.logos.text8}
          </li>
          <li className="l5">
            <Icon name="tree-f" />
            {c.logos.text9}
          </li>
          <li aria-hidden="true" className="l1">
            <Icon name="tooth-f" />
            {c.logos.text10}
          </li>
          <li aria-hidden="true" className="l6" style={{ fontSize: 17 }}>
            <Icon name="house-line-f" />
            {c.logos.text11}
          </li>
          <li aria-hidden="true" className="l2" style={{ fontSize: 23 }}>
            <Icon name="scissors-f" />
            {c.logos.text12}
          </li>
          <li aria-hidden="true" className="l7">
            <Icon name="car-profile-f" />
            {c.logos.text13}
          </li>
          <li aria-hidden="true" className="l3" style={{ fontSize: 21 }}>
            <Icon name="drop-f" />
            {c.logos.text14}
          </li>
          <li aria-hidden="true" className="l4" style={{ letterSpacing: ".12em", fontSize: 18 }}>
            <Icon name="flower-lotus-f" />
            {c.logos.text15}
          </li>
          <li aria-hidden="true" className="l8" style={{ fontSize: 22 }}>
            <Icon name="barbell-f" />
            {c.logos.text16}
          </li>
          <li aria-hidden="true" className="l5">
            <Icon name="tree-f" />
            {c.logos.text17}
          </li>
        </ul>
      </div>
    </section>
  );
}

function Day() {
  const day = useDay();
  return (
    <section className="sec" id="day">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="sun-horizon" />
            </span>
            {c.day.tag}
          </span>
          <h2>{c.day.title}</h2>
          <p className="lead">{c.day.lead}</p>
        </div>
        <div className="day" ref={day.box}>
          <div className="screen">
            <PlayToggle className="pp" player={day} pause={c.day.pause} play={c.day.play} />
            <div className={cx("scene", day.show(0))}>
              <Clip name="v-roof" videoRef={day.video(0)} />
              <div className="say">
                <time>{c.day.time}</time>
                <h3>{c.day.title2}</h3>
                <p>{c.day.text}</p>
              </div>
              <div className="pop">
                <div className="who">
                  <span className="chip mint">
                    <Icon name="phone-call" />
                  </span>
                  <span>
                    <b>{c.day.label}</b>
                    <small>{c.day.note}</small>
                  </span>
                  <span className="wave">
                    {times(7, (i) => (
                      <i key={i} />
                    ))}
                  </span>
                </div>
                <div className="bub">{c.day.text2}</div>
                <div className="bub me">{c.day.text3}</div>
                <div className="done">
                  <Icon name="calendar-check" />
                  {c.day.done}
                </div>
              </div>
            </div>
            <div className={cx("scene", day.show(1))}>
              <Clip name="v-salon" videoRef={day.video(1)} />
              <div className="say">
                <time>{c.day.time2}</time>
                <h3>{c.day.title3}</h3>
                <p>{c.day.text4}</p>
              </div>
              <div className="pop">
                <div className="who">
                  <span className="chip sky">
                    <Icon name="chat-circle-dots" />
                  </span>
                  <span>
                    <b>{c.day.label2}</b>
                    <small>{c.day.note2}</small>
                  </span>
                  <span className="ok s">{c.day.status}</span>
                </div>
                {c.day.items.map((item, i) => (
                  <div key={i} className={cx("bub", item.kind)}>
                    {item.text}
                  </div>
                ))}
                <div className="done">
                  <Icon name="calendar-check" />
                  {c.day.done2}
                </div>
              </div>
            </div>
            <div className={cx("scene", day.show(2))}>
              <Clip name="v-dental" videoRef={day.video(2)} />
              <div className="say">
                <time>{c.day.time3}</time>
                <h3>{c.day.title4}</h3>
                <p>{c.day.text5}</p>
              </div>
              <div className="pop">
                <div className="who">
                  <span className="chip peach">
                    <Icon name="arrows-clockwise" />
                  </span>
                  <span>
                    <b>{c.day.label3}</b>
                    <small>{c.day.note3}</small>
                  </span>
                </div>
                <div className="bub me">{c.day.text6}</div>
                <div className="bub">{c.day.text7}</div>
                <div className="done">
                  <Icon name="currency-dollar" />
                  {c.day.done3}
                </div>
              </div>
            </div>
            <div className={cx("scene", day.show(3))}>
              <Clip name="v-home" videoRef={day.video(3)} />
              <div className="say">
                <time>{c.day.time4}</time>
                <h3>{c.day.title5}</h3>
                <p>{c.day.text8}</p>
              </div>
              <div className="pop">
                <div className="who">
                  <span className="chip butter">
                    <Icon name="star" />
                  </span>
                  <span>
                    <b>{c.day.label4}</b>
                    <small>{c.day.note4}</small>
                  </span>
                </div>
                <Stars n={5} />
                <div className="bub">{c.day.text9}</div>
                <div className="bub me">{c.day.text10}</div>
                <div className="done">
                  <Icon name="check-circle" />
                  {c.day.done4}
                </div>
              </div>
            </div>
          </div>
          <div className={cx("tl", day.auto)}>
            {c.day.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={day.is(i)} onClick={day.pick(i)}>
                <span>{item.text}</span>
                <b>{item.label}</b>
                <i />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="sec team" id="team">
      <div className="skybg">
        <Photo
          name={c.team.photo}
          alt=""
          sizes="(max-width: 640px) 1535vw, (max-width: 1100px) 460vw, 3020px"
        />
      </div>
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="users-three" />
            </span>
            {c.team.tag}
          </span>
          <h2>{c.team.title}</h2>
          <p className="lead">{c.team.lead}</p>
        </div>
        <div className="bento">
          <SiteLink className="gc c7 recep" to="receptionist">
            <div className="in">
              <div className="pic">
                <Photo
                  name={c.team.photo2}
                  alt={c.team.alt}
                  sizes="(max-width: 640px) 90vw, (max-width: 1100px) 85vw, 660px"
                  style={{ objectPosition: "72% 50%" }}
                />
              </div>
              <div className="tx">
                <span className="chip mint">
                  <Icon name="phone-call" />
                </span>
                <h3>{c.team.title2}</h3>
                <p className="mut">{c.team.text}</p>
                <span className="go">
                  {c.team.link}
                  <Icon name="arrow-right-b" />
                </span>
              </div>
              <div className="viz">
                <div className="ui r">
                  <span className="chip mint" style={{ width: 40, height: 40 }}>
                    <Icon name="phone-incoming" />
                  </span>
                  <span>
                    <b>{c.team.label}</b>
                    <small>{c.team.note}</small>
                  </span>
                  <span className="wave e">
                    {times(8, (i) => (
                      <i key={i} />
                    ))}
                  </span>
                </div>
                <div className="ui r">
                  <span className="chip sky" style={{ width: 40, height: 40 }}>
                    <Icon name="calendar-check" />
                  </span>
                  <span>
                    <b>{c.team.label2}</b>
                    <small>{c.team.note2}</small>
                  </span>
                  <span className="ok e">{c.team.status}</span>
                </div>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="gc c5" to="messenger">
            <div className="in">
              <div className="tx">
                <span className="chip sky">
                  <Icon name="chat-circle-dots" />
                </span>
                <h3>{c.team.title3}</h3>
                <p className="mut">{c.team.text2}</p>
                <span className="go">
                  {c.team.link2}
                  <Icon name="arrow-right-b" />
                </span>
              </div>
              <div className="viz msgs">
                <div className="so-ch" aria-hidden="true">
                  <span className="chip mint">
                    <Icon name="chat-text" />
                  </span>
                  <span className="chip butter">
                    <Icon name="chats-circle" />
                  </span>
                  <span className="chip so-lg">
                    <AppLogo name="instagram" alt="" />
                  </span>
                  <span className="chip so-lg">
                    <AppLogo name="facebook" alt="" />
                  </span>
                </div>
                {c.team.msgs.map((item, i) => (
                  <div key={i} className={cx("bub", item.kind)}>
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </SiteLink>
          <SiteLink className="gc c4" to="followUpRep">
            <div className="in">
              <div className="tx">
                <span className="chip peach">
                  <Icon name="arrows-clockwise" />
                </span>
                <h3>{c.team.title4}</h3>
                <p className="mut">{c.team.text3}</p>
              </div>
              <div className="viz">
                <ul className="steps3">
                  {c.team.list.map((item, i) => (
                    <li key={i}>
                      <span className={cx("chip", item.tone)}>
                        <Icon name={item.icon} />
                      </span>
                      {item.text}
                      <span className="e">{item.text2}</span>
                    </li>
                  ))}
                  <li>
                    <span className="chip mint">
                      <Icon name="check-circle" />
                    </span>
                    <b style={{ fontWeight: 500 }}>{c.team.label3}</b>
                    <span className="ok e">{c.team.status2}</span>
                  </li>
                </ul>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="gc c4" to="reviewManager">
            <div className="in">
              <div className="tx">
                <span className="chip butter">
                  <Icon name="star" />
                </span>
                <h3>{c.team.title5}</h3>
                <p className="mut">{c.team.text4}</p>
              </div>
              <div className="viz">
                <div className="ui">
                  <div className="r">
                    <b style={{ fontSize: 38, letterSpacing: "-.04em", lineHeight: 1 }}>
                      {c.team.label4}
                    </b>
                    <span>
                      <Stars n={5} />
                      <small style={{ display: "block" }}>{c.team.note3}</small>
                    </span>
                  </div>
                  <div className="bars" style={{ display: "grid", gap: 7, marginTop: 14 }}>
                    {c.team.items.map((item, i) => (
                      <div key={i} className="r" style={{ gap: 9, fontSize: 13 }}>
                        {item.text}
                        <span
                          style={{
                            flex: 1,
                            height: 7,
                            borderRadius: 9,
                            background: "var(--brand-97b)",
                          }}
                        >
                          <i
                            className="fill"
                            style={{
                              display: "block",
                              height: "100%",
                              width: item.width,
                              borderRadius: 9,
                              background: "var(--butter-78)",
                            }}
                          />
                        </span>
                        <small style={{ width: 32, textAlign: "right" }}>{item.note}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="gc c4" to="marketer">
            <div className="in">
              <div className="tx">
                <span className="chip sky">
                  <Icon name="megaphone-simple" />
                </span>
                <h3>{c.team.title6}</h3>
                <p className="mut">{c.team.text5}</p>
              </div>
              <div className="viz">
                <div className="ui">
                  <div className="post">
                    <Photo
                      name={c.team.photo3}
                      alt=""
                      sizes="(max-width: 640px) 45vw, (max-width: 1100px) 25vw, 180px"
                      style={{ objectPosition: "36% 0" }}
                    />
                    <span>
                      <b style={{ fontWeight: 500 }}>{c.team.label5}</b>
                      <br />
                      <small style={{ color: "var(--ink-2)" }}>{c.team.note4}</small>
                      <br />
                      <span className="ok" style={{ marginTop: 8 }}>
                        {c.team.status3}
                      </span>
                    </span>
                  </div>
                  <div className="wk">
                    <span>
                      {c.team.text6}
                      <i>
                        <Icon name="instagram-logo-f" />
                      </i>
                    </span>
                    <span>
                      {c.team.text7}
                      <i />
                    </span>
                    <span>
                      {c.team.text8}
                      <i>
                        <Icon name="facebook-logo-f" />
                      </i>
                    </span>
                    <span>
                      {c.team.text9}
                      <i />
                    </span>
                    <span>
                      {c.team.text10}
                      <i className="mint">
                        <Icon name="instagram-logo-f" />
                      </i>
                    </span>
                    <span>
                      {c.team.text11}
                      <i>
                        <Icon name="envelope-simple" />
                      </i>
                    </span>
                    <span>
                      {c.team.text12}
                      <i />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SiteLink>
          <SiteLink className="gc c12 off" to="officeManager">
            <div className="in">
              <div className="tx">
                <span className="chip mint">
                  <Icon name="clipboard-text" />
                </span>
                <h3>{c.team.title7}</h3>
                <p className="mut">{c.team.text13}</p>
                <span className="go">
                  {c.team.link3}
                  <Icon name="arrow-right-b" />
                </span>
              </div>
              <div className="viz">
                {c.team.items2.map((item, i) => (
                  <div key={i} className="ui r">
                    <span className={cx("chip", item.tone)}>
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

function Ask() {
  const { box, ...ask } = useAsk(askBox.items.length, askBox.start);
  return (
    <section className="sec" id="ask-ai">
      <div className="wrap">
        <div className="ak-hw" ref={box}>
          <div className="skybg">
            <Photo
              name={c.ask.photo}
              alt=""
              sizes="(max-width: 640px) 100vw, (max-width: 1060px) 160vw, 1240px"
            />
          </div>
          <div className="l">
            <span className="tag">
              <span className="chip mint">
                <Icon name="sparkle" />
              </span>
              {c.ask.tag}
            </span>
            <h2>{lines(c.ask.title)}</h2>
            <p className="lead">{c.ask.lead}</p>
            <div className="ak-hq">
              {askBox.items.map((item, i) => (
                <button key={i} type="button" aria-pressed={ask.is(i)} onClick={ask.pick(i)}>
                  <span>{item.question}</span>
                  <Icon name="arrow-right-b" />
                </button>
              ))}
            </div>
            <div className="acts">
              <SiteLink className="btn b2" to="askAi">
                {c.ask.link}
                <Icon name="arrow-right-b" />
              </SiteLink>
              <PlayToggle className="ak-pz" player={ask} play={askBox.play} pause={askBox.pause} />
            </div>
          </div>
          <div className="ak-rr">
            <AskBar ask={ask} small />
            <AskAnswers ask={ask} />
          </div>
        </div>
      </div>
    </section>
  );
}

function How() {
  return (
    <section className="sec" id="how">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="handshake" />
            </span>
            {c.how.tag}
          </span>
          <h2>{lines(c.how.title)}</h2>
          <p className="lead">{c.how.lead}</p>
        </div>
        <div className="how">
          <div className="st">
            <div className="im">
              <Photo
                name={c.how.photo}
                alt={c.how.alt}
                sizes="(max-width: 640px) 130vw, (max-width: 1100px) 60vw, 620px"
                style={{ objectPosition: "64% 50%" }}
              />
              <div className="ov">
                {c.how.items.map((item, i) => (
                  <span key={i} className="ck">
                    <Icon name="check-circle" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="w">
              <b>{c.how.label}</b>
              {c.how.text}
            </div>
            <div>
              <h3>{c.how.title2}</h3>
              <p className="mut">{c.how.text2}</p>
            </div>
          </div>
          <div className="st">
            <div className="im">
              <Photo
                name={c.how.photo2}
                alt={c.how.alt2}
                sizes="(max-width: 640px) 115vw, (max-width: 1100px) 50vw, 560px"
                style={{ objectPosition: "78% 0" }}
              />
              <div className="ov">
                <span className="r">
                  {c.how.text3}
                  <span className="ok e">{c.how.status}</span>
                </span>
                <span className="r">
                  {c.how.text4}
                  <span className="ok e">{c.how.status2}</span>
                </span>
                <span className="r">
                  {c.how.text5}
                  <span className="ok w e">{c.how.status3}</span>
                </span>
              </div>
            </div>
            <div className="w">
              <b>{c.how.label2}</b>
              {c.how.text6}
            </div>
            <div>
              <h3>{c.how.title3}</h3>
              <p className="mut">{c.how.text7}</p>
            </div>
          </div>
          <div className="st">
            <div className="im">
              <Photo
                name={c.how.photo3}
                alt={c.how.alt3}
                sizes="(max-width: 640px) 130vw, (max-width: 1100px) 60vw, 620px"
                style={{ objectPosition: "46% 50%" }}
              />
              <div className="ov">
                <span className="r">
                  <b>{c.how.label3}</b>
                  <span className="ok e">{c.how.status4}</span>
                </span>
                <svg viewBox="0 0 260 62" style={{ width: "100%" }}>
                  {c.how.items2.map((item, i) => (
                    <rect
                      key={i}
                      x={item.x}
                      y={item.y}
                      width="18"
                      height={item.height}
                      rx="4"
                      fill={item.color}
                    />
                  ))}
                </svg>
              </div>
            </div>
            <div className="w">
              <b>{c.how.label4}</b>
              {c.how.text8}
            </div>
            <div>
              <h3>{c.how.title4}</h3>
              <p className="mut">{c.how.text9}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className="sec cmp" id="compare">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="sliders-horizontal" />
            </span>
            {c.compare.tag}
          </span>
          <h2>{c.compare.title}</h2>
          <p className="lead">{c.compare.lead}</p>
        </div>
        <div className="tblw" role="region" aria-label={oneLine(c.compare.title)} tabIndex={0}>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col" style={{ width: "32%" }}>
                  {c.compare.head}
                </th>
                <th scope="col" style={{ width: "17%" }} className="us">
                  <Logo kind="logo-white" alt={site.brand.name} />
                </th>
                {c.compare.cells.map((item, i) => (
                  <th key={i} scope="col" style={{ width: "17%" }}>
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  <span>
                    <Icon name="phone-call" />
                    {c.compare.text}
                  </span>
                </th>
                <td className="us">
                  <Tick yes={true} label={c.compare.label} />
                </td>
                <td>
                  <em>{c.compare.mark}</em>
                </td>
                <td>
                  <Tick yes={false} label={c.compare.label2} />
                </td>
                <td>
                  <em>{c.compare.mark2}</em>
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <span>
                    <Icon name="chat-circle-dots" />
                    {c.compare.text2}
                  </span>
                </th>
                <td className="us">
                  <Tick yes={true} label={c.compare.label3} />
                </td>
                {c.compare.cells2.map((item, i) => (
                  <td key={i}>
                    <em>{item}</em>
                  </td>
                ))}
              </tr>
              {c.compare.rows.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <span>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  </th>
                  <td className="us">
                    <Tick yes={true} label={c.compare.label4} />
                  </td>
                  {times(item.count, (j) => (
                    <td key={j}>
                      <Tick yes={false} label={c.compare.label5} />
                    </td>
                  ))}
                  {item.cells.map((sub, j) => (
                    <td key={j}>
                      <em>{sub}</em>
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">
                  <span>
                    <Icon name="chart-line-up" />
                    {c.compare.text3}
                  </span>
                </th>
                <td className="us">
                  <Tick yes={true} label={c.compare.label6} />
                </td>
                <td>
                  <Tick yes={false} label={c.compare.label7} />
                </td>
                <td>
                  <em>{c.compare.mark3}</em>
                </td>
                <td>
                  <Tick yes={false} label={c.compare.label8} />
                </td>
              </tr>
              <tr>
                <th scope="row">
                  <span>
                    <Icon name="currency-dollar" />
                    {c.compare.text4}
                  </span>
                </th>
                {c.compare.cells3.map((item, i) => (
                  <td key={i} className={item.kind}>
                    <em>{item.mark}</em>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Integrations() {
  return (
    <section className="sec integ" id="integrations">
      <div className="wrap">
        <div className="head" style={{ marginBottom: 24 }}>
          <span className="tag">
            <span className="chip peach">
              <Icon name="plugs-connected" />
            </span>
            {c.integrations.tag}
          </span>
          <h2>{c.integrations.title}</h2>
        </div>
      </div>
      <div className="dome">
        <div className="glow" />
        {c.integrations.dome.map((item, i) => (
          <div key={i} className={cx("ring", item.kind)} style={css({ "--t": item.t })}>
            {item.ring.map((sub, j) => (
              <span key={j} style={css({ "--a": sub.a })}>
                <b>
                  <AppLogo name={sub.logo} alt={sub.alt} />
                </b>
              </span>
            ))}
          </div>
        ))}
        <div className="mid2">
          <span className="hub">
            <Logo kind="mark" alt="" />
          </span>
          <p className="lead">{c.integrations.lead}</p>
          <SiteLink className="btn b2" to="demo">
            {c.integrations.button}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

function Story() {
  const story = usePopup();
  return (
    <>
      <section className="sec" id="story" style={{ paddingTop: 40 }}>
        <div className="wrap story">
          <div className="pic">
            <Photo
              name={c.story.photo}
              alt={c.story.alt}
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 95vw, 540px"
            />
            <div className="cap">
              <button
                className="playb"
                type="button"
                onClick={story.open}
                aria-label={c.story.aria}
              >
                <Icon name="play-f" />
              </button>
              <span>
                <b style={{ fontWeight: 500 }}>{c.story.label}</b>
                <br />
                {c.story.text}
              </span>
            </div>
          </div>
          <div className="body">
            <span className="brandm">
              <Icon name="tooth-f" />
              {c.story.brandm}
            </span>
            <blockquote>
              <span>{c.story.quote}</span>
            </blockquote>
            <div className="r">
              <Photo name={c.story.photo2} alt="" sizes="40px" className="face" />
              <span>
                <b>{c.story.label2}</b>
                <small>{c.story.note}</small>
              </span>
            </div>
            <div className="nums">
              {c.story.nums.map((item, i) => (
                <div key={i}>
                  <b>{item.label}</b>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <StoryModal story={story} />
    </>
  );
}

function Reviews() {
  return (
    <section className="sec" id="reviews" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="star" />
            </span>
            {c.reviews.tag}
          </span>
          <h2>{c.reviews.title}</h2>
        </div>
        <div className="wall">
          {c.reviews.wall.map((item, i) => (
            <figure key={i} className="q">
              <Stars n={5} label={c.reviews.label} />
              <p>{item.text}</p>
              <footer>
                <Photo name={item.photo} alt="" sizes="46px" className="face" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </footer>
            </figure>
          ))}
          <figure className="q im">
            <Photo
              name={c.reviews.photo}
              alt=""
              sizes="(max-width: 640px) 135vw, (max-width: 1100px) 65vw, 520px"
              style={{ objectPosition: "70% 30%" }}
            />
            <div>
              <p>{c.reviews.text}</p>
              <footer>
                <span>
                  <b>{c.reviews.label2}</b>
                  <small>{c.reviews.note}</small>
                </span>
              </footer>
            </div>
          </figure>
          {c.reviews.wall2.map((item, i) => (
            <figure key={i} className={cx("q", item.kind)}>
              <Stars n={5} label={c.reviews.label3} />
              <p>{item.text}</p>
              <footer>
                <Photo name={item.photo} alt="" sizes="46px" className="face" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </footer>
            </figure>
          ))}
          <figure className="q im">
            <Photo
              name={c.reviews.photo2}
              alt=""
              sizes="(max-width: 640px) 135vw, (max-width: 1100px) 65vw, 520px"
              style={{ objectPosition: "36% 0" }}
            />
            <div>
              <p>{c.reviews.text2}</p>
              <footer>
                <span>
                  <b>{c.reviews.label4}</b>
                  <small>{c.reviews.note2}</small>
                </span>
              </footer>
            </div>
          </figure>
          {c.reviews.wall3.map((item, i) => (
            <figure key={i} className="q">
              <Stars n={5} label={c.reviews.label5} />
              <p>{item.text}</p>
              <footer>
                <Photo name={item.photo} alt="" sizes="46px" className="face" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </footer>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const bill = useBilling();
  return (
    <section
      className="sec"
      id="pricing"
      style={{
        background: "linear-gradient(180deg,#fff,var(--brand-97) 30%,var(--brand-97) 70%,#fff)",
      }}
    >
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="tag" />
            </span>
            {c.pricing.tag}
          </span>
          <h2>{c.pricing.title}</h2>
          <p className="lead">{c.pricing.lead}</p>
          <div className="swi" role="group" aria-label={c.pricing.aria}>
            <button type="button" aria-pressed={!bill.yearly} onClick={bill.toMonthly}>
              {c.pricing.button}
            </button>
            <button type="button" aria-pressed={bill.yearly} onClick={bill.toYearly}>
              {c.pricing.button2}
              <small>{c.pricing.note}</small>
            </button>
          </div>
        </div>
        <div className={cx("plans", bill.className)}>
          <article className="pl">
            <div className="hd">
              <Photo
                name={c.pricing.photo}
                alt=""
                sizes="(max-width: 640px) 140vw, (max-width: 1100px) 65vw, 540px"
              />
              <h3>{c.pricing.title2}</h3>
              <p>{c.pricing.text}</p>
              <div>
                <div className="amt">
                  <span className="mo">{c.pricing.monthly}</span>
                  <span className="yr">{c.pricing.yearly}</span>
                  <small>
                    <span className="mo">{c.pricing.monthly2}</span>
                    <span className="yr">{c.pricing.yearly2}</span>
                  </small>
                </div>
                <small className="su">{c.pricing.setup}</small>
              </div>
              <SiteLink className="btn b2" to="demo">
                {c.pricing.button3}
              </SiteLink>
            </div>
            <ul>
              {c.pricing.list.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="pl pick">
            <div className="hd">
              <Photo
                name={c.pricing.photo2}
                alt=""
                sizes="(max-width: 640px) 140vw, (max-width: 1100px) 65vw, 540px"
              />
              <span className="tag">{c.pricing.tag2}</span>
              <h3>{c.pricing.title3}</h3>
              <p>{c.pricing.text2}</p>
              <div>
                <div className="amt">
                  <span className="mo">{c.pricing.monthly3}</span>
                  <span className="yr">{c.pricing.yearly3}</span>
                  <small>
                    <span className="mo">{c.pricing.monthly4}</span>
                    <span className="yr">{c.pricing.yearly4}</span>
                  </small>
                </div>
                <small className="su">{c.pricing.setup2}</small>
              </div>
              <SiteLink className="btn b1" to="demo">
                {c.pricing.button4}
              </SiteLink>
            </div>
            <ul>
              {c.pricing.list2.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
          <article className="pl">
            <div className="hd">
              <Photo
                name={c.pricing.photo3}
                alt=""
                sizes="(max-width: 640px) 140vw, (max-width: 1100px) 65vw, 540px"
                style={{ transform: "scaleX(-1)" }}
              />
              <h3>{c.pricing.title4}</h3>
              <p>{c.pricing.text3}</p>
              <div>
                <div className="amt">
                  <span className="mo">{c.pricing.monthly5}</span>
                  <span className="yr">{c.pricing.yearly5}</span>
                  <small>
                    <span className="mo">{c.pricing.monthly6}</span>
                    <span className="yr">{c.pricing.yearly6}</span>
                  </small>
                </div>
                <small className="su">{c.pricing.setup3}</small>
              </div>
              <SiteLink className="btn b2" to="demo">
                {c.pricing.button5}
              </SiteLink>
            </div>
            <ul>
              {c.pricing.list3.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <p className="fine">{c.pricing.fine}</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="sec" id="faq">
      <div className="wrap faq">
        <div className="l">
          <span className="tag">
            <span className="chip sky">
              <Icon name="question" />
            </span>
            {c.faq.tag}
          </span>
          <h2>{c.faq.title}</h2>
          <p className="mut">{c.faq.text}</p>
          <div className="help">
            <Photo
              name={c.faq.photo}
              alt=""
              sizes="88px"
              className="face"
              style={{ objectPosition: "72% 20%" }}
            />
            <div>
              <b>{c.faq.label}</b>
              <p>{c.faq.text2}</p>
              <SiteLink className="btn b3" to="demo">
                {c.faq.button}
                <Icon name="arrow-right-b" />
              </SiteLink>
            </div>
          </div>
        </div>
        <div className="acc">
          {c.faq.questions.map((item, i) => (
            <details key={i} open={item.open}>
              <summary>
                <Icon name={item.icon} />
                {item.question}
                <Icon name="plus-b" />
              </summary>
              <p>{item.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Guides() {
  return (
    <section className="sec" id="guides" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <div className="rowh">
          <div>
            <span className="tag">
              <span className="chip peach">
                <Icon name="book-open" />
              </span>
              {c.guides.tag}
            </span>
            <h2>{c.guides.title}</h2>
          </div>
          <a className="btn b2" href="#guides">
            {c.guides.button}
            <Icon name="arrow-right-b" />
          </a>
        </div>
        <div className="gd">
          {c.guides.items.map((item, i) => (
            <a key={i} href="#guides">
              <div className="im">
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="(max-width: 640px) 95vw, (max-width: 1100px) 55vw, 460px"
                />
              </div>
              <span>{item.text}</span>
              <h3>{item.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** What the phone next to the last button shows. */
function Phone() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="sc">
        <span className="isl" />
        <Photo name={c.phone.photo} alt="" sizes="86px" className="big" />
        <div>
          <h3>{c.phone.title}</h3>
          <small>{c.phone.note}</small>
        </div>
        <span className="wave">
          {times(12, (i) => (
            <i key={i} />
          ))}
        </span>
        <div className="tr">
          <div className="bub">{c.phone.text}</div>
          <div className="bub me">{c.phone.text2}</div>
        </div>
      </div>
    </div>
  );
}
