import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { yourTeam as c } from "@/content/pages/your-team";
import { usePick } from "@/lib/behaviour";
import { cx, lines, oneLine, times } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerReviews } from "@/sections/OwnerReviews";
import { useClock } from "./your-team.state";
import "@/styles/pages/your-team.css";

export function YourTeamPage() {
  return (
    <>
      <Hero />
      <Roles />
      <One />
      <Start />
      <Glance />
      <Boss />
      <OwnerReviews c={c.reviews} />
      <TeamPlans />
      <Faq c={c.faq} paddingTop="20px" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  const clock = useClock();
  return (
    <section className="hero mhero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 420vw, (max-width: 1100px) 200vw, 1440px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="mh">
          <div>
            <span className="tag">
              <span className="chip mint">
                <Icon name="users-three" />
              </span>
              {c.hero.tag}
            </span>
            <h1>{lines(c.hero.title)}</h1>
          </div>
          <div className="mh2">
            <p className="lead">{c.hero.lead}</p>
            <div className="acts">
              <SiteLink className="btn b1" to="demo">
                {c.hero.button}
              </SiteLink>
              <a className="btn b2" href="#roles">
                <Icon name="users-three" />
                {c.hero.button2}
              </a>
            </div>
          </div>
        </div>
        <div className="bezel rota">
          <div className="rt0">
            <header>
              <span className="who">
                <Photo name={c.hero.photo2} alt="" sizes="40px" className="face" />
                <span>
                  <b>{c.hero.label}</b>
                  <small>{c.hero.note}</small>
                </span>
              </span>
              <span className="onn">
                <i />
                {c.hero.text}
              </span>
              <PlayToggle className="pz0" player={clock} pause={c.hero.pause} play={c.hero.play} />
            </header>
            <div className="rg0">
              <div className="tkx" aria-hidden="true">
                <i />
                <div>
                  {c.hero.items.map((item, i) => (
                    <span key={i} style={{ left: item.left }}>
                      {item.text}
                    </span>
                  ))}
                </div>
              </div>
              {c.hero.items2.map((item, i) => (
                <div key={i} className={cx("rr", item.kind)}>
                  <SiteLink to={item.to}>
                    <span className={cx("chip", item.tone)}>
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                  </SiteLink>
                  <ul>
                    <li className={clock.now(item.key)} style={{ left: item.left }}>
                      <time>{item.time}</time>
                      {item.text}
                    </li>
                    <li className={clock.now(item.key2)} style={{ left: item.left2 }}>
                      <time>{item.time2}</time>
                      {item.text2}
                    </li>
                    <li className={cx("rt", clock.now(i + 13))} style={{ right: ".5%" }}>
                      <time>{item.time3}</time>
                      {item.text3}
                    </li>
                  </ul>
                </div>
              ))}
              {c.hero.items3.map((item, i) => (
                <div key={i} className={cx("rr", item.kind)}>
                  <SiteLink to={item.to}>
                    <span className={cx("chip", item.tone)}>
                      <Icon name={item.icon} />
                    </span>
                    <span>
                      <b>{item.label}</b>
                      <small>{item.note}</small>
                    </span>
                  </SiteLink>
                  <ul>
                    <li className={clock.now(item.key)} style={{ left: item.left }}>
                      <time>{item.time}</time>
                      {item.text}
                    </li>
                    <li className={clock.now(item.key2)} style={{ left: item.left2 }}>
                      <time>{item.time2}</time>
                      {item.text2}
                    </li>
                  </ul>
                </div>
              ))}
              <div className="rr mint0">
                <SiteLink to="officeManager">
                  <span className="chip mint">
                    <Icon name="clipboard-text" />
                  </span>
                  <span>
                    <b>{c.hero.label2}</b>
                    <small>{c.hero.note2}</small>
                  </span>
                </SiteLink>
                <ul>
                  <li className={clock.now(0)} style={{ left: "0.0%" }}>
                    <time>{c.hero.time}</time>
                    {c.hero.text2}
                  </li>
                  <li className={clock.now(7)} style={{ left: "43.8%" }}>
                    <time>{c.hero.time2}</time>
                    {c.hero.text3}
                  </li>
                  <li className={cx("rt", clock.now(12))} style={{ right: ".5%" }}>
                    <time>{c.hero.time3}</time>
                    {c.hero.text4}
                  </li>
                </ul>
              </div>
              <div className="rr you">
                <p>
                  <Photo name={c.hero.photo3} alt="" sizes="40px" className="face" />
                  <span>
                    <b>{c.hero.label3}</b>
                    <small>{c.hero.note3}</small>
                  </span>
                </p>
                <div>
                  <span className="wk0" style={{ left: "12.5%", width: "56.2%" }}>
                    <Icon name="tooth" />
                    {c.hero.text5}
                  </span>
                  <span className="hm0" style={{ left: "68.8%", right: 0 }}>
                    <Icon name="house-line" />
                    {c.hero.text6}
                  </span>
                </div>
              </div>
              <div className="nowl" aria-hidden="true">
                <span style={{ left: clock.left }}>
                  <b>{clock.time}</b>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section className="sec" id="roles">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="users-three" />
            </span>
            {c.roles.tag}
          </span>
          <h2>{lines(c.roles.title)}</h2>
          <p className="lead">{c.roles.lead}</p>
        </div>
        <ul className="r6">
          <li>
            <SiteLink className="rcd" to="receptionist">
              <div className="pcx">
                <Photo
                  name={c.roles.photo}
                  alt=""
                  sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 400px"
                  style={{ objectPosition: "62% 30%" }}
                />
                <div className="ov1">
                  <div className="r">
                    <Photo name={c.roles.photo2} alt="" sizes="38px" className="face" />
                    <span>
                      <b>{c.roles.label}</b>
                      <small>{c.roles.note}</small>
                    </span>
                    <span className="ok e">{c.roles.status}</span>
                  </div>
                  <span className="wave" aria-hidden="true">
                    {times(34, (i) => (
                      <i key={i} />
                    ))}
                  </span>
                </div>
              </div>
              <div className="bd">
                <div className="nm">
                  <span className="chip mint">
                    <Icon name="phone-call" />
                  </span>
                  <h3>{c.roles.title2}</h3>
                </div>
                <p>{c.roles.text}</p>
                <ul>
                  {c.roles.list.map((item, i) => (
                    <li key={i} className="ck">
                      <Icon name="check-circle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ft0">
                  <span>{c.roles.text2}</span>
                  <b>
                    {c.roles.label2}
                    <Icon name="arrow-right-b" />
                  </b>
                </div>
              </div>
            </SiteLink>
          </li>
          <li>
            <SiteLink className="rcd" to="messenger">
              <div className="pcx">
                <Photo
                  name={c.roles.photo3}
                  alt=""
                  sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 420px"
                  style={{ objectPosition: "60% 40%" }}
                />
                <div className="ov1">
                  <p className="bub">{c.roles.text3}</p>
                  <p className="bub me">{c.roles.text4}</p>
                </div>
              </div>
              <div className="bd">
                <div className="nm">
                  <span className="chip sky">
                    <Icon name="chat-circle-dots" />
                  </span>
                  <h3>{c.roles.title3}</h3>
                </div>
                <p>{c.roles.text5}</p>
                <ul>
                  {c.roles.list2.map((item, i) => (
                    <li key={i} className="ck">
                      <Icon name="check-circle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ft0">
                  <span>{c.roles.text6}</span>
                  <b>
                    {c.roles.label3}
                    <Icon name="arrow-right-b" />
                  </b>
                </div>
              </div>
            </SiteLink>
          </li>
          <li>
            <SiteLink className="rcd" to="followUpRep">
              <div className="pcx">
                <Photo
                  name={c.roles.photo4}
                  alt=""
                  sizes="(max-width: 640px) 120vw, (max-width: 1100px) 60vw, 460px"
                  style={{ objectPosition: "50% 40%" }}
                />
                <div className="ov1">
                  <div className="r">
                    <span className="chip peach">
                      <Icon name="file-text" />
                    </span>
                    <span>
                      <b>{c.roles.label4}</b>
                      <small>{c.roles.note2}</small>
                    </span>
                    <span className="ok e">{c.roles.status2}</span>
                  </div>
                </div>
              </div>
              <div className="bd">
                <div className="nm">
                  <span className="chip peach">
                    <Icon name="arrows-clockwise" />
                  </span>
                  <h3>{c.roles.title4}</h3>
                </div>
                <p>{c.roles.text7}</p>
                <ul>
                  {c.roles.list3.map((item, i) => (
                    <li key={i} className="ck">
                      <Icon name="check-circle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ft0">
                  <span>{c.roles.text8}</span>
                  <b>
                    {c.roles.label5}
                    <Icon name="arrow-right-b" />
                  </b>
                </div>
              </div>
            </SiteLink>
          </li>
          <li>
            <SiteLink className="rcd" to="reviewManager">
              <div className="pcx">
                <Photo
                  name={c.roles.photo5}
                  alt=""
                  sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 420px"
                  style={{ objectPosition: "50% 30%" }}
                />
                <div className="ov1">
                  <div className="r">
                    <span>
                      <Stars n={5} label={c.roles.label6} />
                      <b style={{ marginTop: 4 }}>{c.roles.label7}</b>
                    </span>
                    <span className="ok e">{c.roles.status3}</span>
                  </div>
                </div>
              </div>
              <div className="bd">
                <div className="nm">
                  <span className="chip butter">
                    <Icon name="star" />
                  </span>
                  <h3>{c.roles.title5}</h3>
                </div>
                <p>{c.roles.text9}</p>
                <ul>
                  {c.roles.list4.map((item, i) => (
                    <li key={i} className="ck">
                      <Icon name="check-circle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ft0">
                  <span>{c.roles.text10}</span>
                  <b>
                    {c.roles.label8}
                    <Icon name="arrow-right-b" />
                  </b>
                </div>
              </div>
            </SiteLink>
          </li>
          <li>
            <SiteLink className="rcd" to="marketer">
              <div className="pcx">
                <Photo
                  name={c.roles.photo6}
                  alt=""
                  sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 420px"
                  style={{ objectPosition: "36% 20%" }}
                />
                <div className="ov1">
                  <div className="wk1">
                    <span>
                      {c.roles.text11}
                      <i className="p1">
                        <Icon name="instagram-logo-f" />
                      </i>
                    </span>
                    <span>
                      {c.roles.text12}
                      <i>{"\u200b"}</i>
                    </span>
                    <span>
                      {c.roles.text13}
                      <i className="s1">
                        <Icon name="facebook-logo-f" />
                      </i>
                    </span>
                    <span>
                      {c.roles.text14}
                      <i>{"\u200b"}</i>
                    </span>
                    <span>
                      {c.roles.text15}
                      <i className="m1">
                        <Icon name="envelope-simple" />
                      </i>
                    </span>
                  </div>
                </div>
              </div>
              <div className="bd">
                <div className="nm">
                  <span className="chip sky">
                    <Icon name="megaphone-simple" />
                  </span>
                  <h3>{c.roles.title6}</h3>
                </div>
                <p>{c.roles.text16}</p>
                <ul>
                  {c.roles.list5.map((item, i) => (
                    <li key={i} className="ck">
                      <Icon name="check-circle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ft0">
                  <span>{c.roles.text17}</span>
                  <b>
                    {c.roles.label9}
                    <Icon name="arrow-right-b" />
                  </b>
                </div>
              </div>
            </SiteLink>
          </li>
          <li>
            <SiteLink className="rcd" to="officeManager">
              <div className="pcx">
                <Photo
                  name={c.roles.photo7}
                  alt=""
                  sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 420px"
                  style={{ objectPosition: "60% 30%" }}
                />
                <div className="ov1">
                  <ul className="mini">
                    <li>
                      <Icon name="check-circle-f" />
                      {c.roles.text18}
                    </li>
                    <li>
                      <Icon name="check-circle-f" />
                      {c.roles.text19}
                    </li>
                  </ul>
                </div>
              </div>
              <div className="bd">
                <div className="nm">
                  <span className="chip mint">
                    <Icon name="clipboard-text" />
                  </span>
                  <h3>{c.roles.title7}</h3>
                </div>
                <p>{c.roles.text20}</p>
                <ul>
                  {c.roles.list6.map((item, i) => (
                    <li key={i} className="ck">
                      <Icon name="check-circle" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="ft0">
                  <span>{c.roles.text21}</span>
                  <b>
                    {c.roles.label10}
                    <Icon name="arrow-right-b" />
                  </b>
                </div>
              </div>
            </SiteLink>
          </li>
        </ul>
      </div>
    </section>
  );
}

function One() {
  const shift = usePick();
  return (
    <section className="sec does" id="one">
      <div className="wrap">
        <div className="two mt">
          <h2>{lines(c.one.title)}</h2>
          <p className="lead">{c.one.lead}</p>
        </div>
        <div className="pass">
          <ol>
            {c.one.list.map((item, i) => (
              <li key={i}>
                <button type="button" aria-pressed={shift.is(i)} onClick={shift.pick(i)}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <small>{item.note}</small>
                    <b>{item.label}</b>
                  </span>
                  <Icon name="arrow-right-b" />
                </button>
              </li>
            ))}
          </ol>
          <div className="recd">
            <header>
              <Photo name={c.one.photo} alt="" sizes="52px" className="face" />
              <span>
                <b>{c.one.label}</b>
                <small>{c.one.note}</small>
              </span>
              <span className="ok">{c.one.status}</span>
            </header>
            {c.one.recd.map((item, i) => (
              <div key={i} className={shift.show(i)}>
                <p className="kd0">
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <b>{item.text[0]}</b>
                    <small>{item.text[1]}</small>
                  </span>
                </p>
                <div className="ex0">
                  <p className={cx("bub", item.kind)}>{item.text2}</p>
                  <p className={cx("bub", item.kind2)}>{item.text3}</p>
                </div>
                <p className="nt0">
                  <Icon name="note-pencil" />
                  <span>{item.text4}</span>
                </p>
              </div>
            ))}
            <div className={shift.show(3)}>
              <p className="kd0">
                <span className="chip butter">
                  <Icon name="star" />
                </span>
                <span>
                  <b>{c.one.text[0]}</b>
                  <small>{c.one.text[1]}</small>
                </span>
              </p>
              <div className="ex0">
                <div className="rvc">
                  <Stars n={5} label={c.one.label2} />
                  <p>{c.one.text2}</p>
                </div>
              </div>
              <p className="nt0">
                <Icon name="note-pencil" />
                <span>{c.one.text3}</span>
              </p>
            </div>
            <div className={shift.show(4)}>
              <p className="kd0">
                <span className="chip peach">
                  <Icon name="arrows-clockwise" />
                </span>
                <span>
                  <b>{c.one.text4[0]}</b>
                  <small>{c.one.text4[1]}</small>
                </span>
              </p>
              <div className="ex0">
                <p className="bub me">{c.one.text5}</p>
                <p className="bub">{c.one.text6}</p>
              </div>
              <p className="nt0">
                <Icon name="note-pencil" />
                <span>{c.one.text7}</span>
              </p>
            </div>
            <div className={shift.show(5)}>
              <p className="kd0">
                <span className="chip sky">
                  <Icon name="megaphone-simple" />
                </span>
                <span>
                  <b>{c.one.text8[0]}</b>
                  <small>{c.one.text8[1]}</small>
                </span>
              </p>
              <div className="ex0">
                <div className="pmini">
                  <Photo name={c.one.photo2} alt="" sizes="99px" />
                  <span>
                    <b>
                      <Icon name="envelope-simple" />
                      {c.one.label3}
                    </b>
                    {c.one.text9}
                  </span>
                </div>
              </div>
              <p className="nt0">
                <Icon name="note-pencil" />
                <span>{c.one.text10}</span>
              </p>
            </div>
            <footer>
              {c.one.items.map((item, i) => (
                <span key={i}>
                  <small>{item.note}</small>
                  <b>{item.label}</b>
                </span>
              ))}
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

function Start() {
  const start = usePick();
  return (
    <section className="sec" id="start" style={{ paddingBottom: 0 }}>
      <div className="wrap">
        <div className="callme tryb strt">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="hand-pointing" />
              </span>
              {c.start.tag}
            </span>
            <h2>{lines(c.start.title)}</h2>
            <p>{c.start.text}</p>
            <div className="hand wh">
              {c.start.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={start.is(i)} onClick={start.pick(i)}>
                  <i>
                    <Icon name="check-b" />
                  </i>
                  <span>{item}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="out">
            {c.start.items.map((item, i) => (
              <div key={i} className={cx("wcd", start.show(i))}>
                <div className="pcx">
                  <Photo
                    name={item.photo}
                    alt=""
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 85vw, 1120px"
                    style={{ objectPosition: item.pos }}
                  />
                  <span className="tag">
                    <span className={cx("chip", item.tone)}>
                      <Icon name={item.icon} />
                    </span>
                    {c.start.tag2}
                  </span>
                </div>
                <div className="bd">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <dl>
                    <div>
                      <dt>{c.start.term}</dt>
                      <dd>{item.detail}</dd>
                    </div>
                    <div>
                      <dt>{c.start.term2}</dt>
                      <dd>{c.start.detail}</dd>
                    </div>
                  </dl>
                  <SiteLink className="btn b1" to={item.to}>
                    {item.button}
                    <Icon name="arrow-right-b" />
                  </SiteLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Glance() {
  return (
    <section className="sec" id="glance">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="list-checks" />
            </span>
            {c.glance.tag}
          </span>
          <h2>{lines(c.glance.title)}</h2>
        </div>
        <div className="tblw" role="region" aria-label={oneLine(c.glance.title)} tabIndex={0}>
          <table className="tbl gl">
            <thead>
              <tr>
                {c.glance.cells.map((item, i) => (
                  <th key={i} scope="col">
                    {item}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.glance.rows.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <SiteLink to={item.to}>
                      <span className={cx("chip", item.tone)}>
                        <Icon name={item.icon} />
                      </span>
                      {item.link}
                    </SiteLink>
                  </th>
                  {item.cells.map((sub, j) => (
                    <td key={j}>{sub}</td>
                  ))}
                  <td>
                    <span className={cx("ok", item.kind)}>{item.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Boss() {
  return (
    <section className="sec" id="boss" style={{ paddingTop: 0 }}>
      <div className="wrap bossg">
        <div className="bpic">
          <Photo
            name={c.boss.photo}
            alt={c.boss.alt}
            sizes="(max-width: 640px) 220vw, (max-width: 1100px) 100vw, 960px"
            style={{ objectPosition: "50% 40%" }}
          />
          <div className="ntf">
            <p className="r">
              <span className="chip peach">
                <Icon name="hand-palm" />
              </span>
              <span>
                <b>{c.boss.text[0]}</b>
                <small>{c.boss.text[1]}</small>
              </span>
            </p>
            <p>{c.boss.text2}</p>
            <div className="r2">
              <span className="on">{c.boss.text3}</span>
              <span>{c.boss.text4}</span>
            </div>
          </div>
        </div>
        <div className="l">
          <span className="tag">
            <span className="chip butter">
              <Icon name="sliders-horizontal" />
            </span>
            {c.boss.tag}
          </span>
          <h2>{lines(c.boss.title)}</h2>
          <ul className="b3l">
            {c.boss.list.map((item, i) => (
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
        </div>
      </div>
    </section>
  );
}

function TeamPlans() {
  return (
    <section className="sec" id="team-plans" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip peach">
              <Icon name="tag" />
            </span>
            {c.teamPlans.tag}
          </span>
          <h2>{lines(c.teamPlans.title)}</h2>
        </div>
        <div className="twop">
          {c.teamPlans.twop.map((item, i) => (
            <div key={i} className={cx("tpx", item.kind)}>
              <div className="tph">
                <h3>{item.title}</h3>
                <p>
                  <b>{item.label}</b>
                  {c.teamPlans.text}
                </p>
              </div>
              <ul className="six">
                {item.list.map((sub, j) => (
                  <li key={j} className={sub.kind}>
                    <span className={cx("chip", sub.tone)}>
                      <Icon name={sub.icon} />
                    </span>
                    <span>{sub.text}</span>
                  </li>
                ))}
              </ul>
              <p>{item.text}</p>
              <SiteLink className={cx("btn", item.kind2)} to="pricing">
                {item.button}
              </SiteLink>
            </div>
          ))}
        </div>
        <p className="fine">{c.teamPlans.fine}</p>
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
        <ul className="shl">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <span>{item.text}</span>
              <i />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
