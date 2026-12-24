import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo, Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { ConnectedAppsScreen } from "@/screens/connected-apps";
import { integrations as c } from "@/content/pages/integrations";
import { usePick } from "@/lib/behaviour";
import { cx, lines, stop } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { useApps } from "./integrations.state";
import "@/styles/platform.css";
import "@/styles/pages/integrations.css";

export function IntegrationsPage() {
  return (
    <div className="crm">
      <Hero />
      <Moves />
      <Move />
      <More />
      <Inside />
      <Reviews />
      <NearbyParts c={c.near} />
      <Faq c={c.faq} paddingTop="clamp(64px,7vw,100px)" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </div>
  );
}

function Hero() {
  const apps = useApps();
  return (
    <section className="hero ig-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 220vw, 1780px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip peach">
              <Icon name="plugs-connected" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <form className="ig-s" onSubmit={stop}>
            <Icon name="magnifying-glass" />
            <input
              type="search"
              value={apps.query}
              onChange={apps.search}
              placeholder={c.hero.placeholder}
              aria-label={c.hero.aria}
            />
            <span aria-live="polite">{apps.count}</span>
          </form>
          <div className="ig-c">
            {c.hero.buttons.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={apps.isGroup(i)}
                onClick={apps.pickGroup(i)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <ul className="ig-w">
          {c.hero.list.map((item, i) => (
            <li key={i} className={apps.show(i)}>
              <AppLogo name={item.logo} alt="" />
              <b>{item.label}</b>
              <small className="kd0">{c.hero.note}</small>
            </li>
          ))}
          <li className={apps.show(21)}>
            <AppLogo name="whatsapp-icon" alt="" />
            <b>{c.hero.label}</b>
            <small className="kd2">{c.hero.note2}</small>
          </li>
          <li className={apps.show(22)}>
            <AppLogo name="zapier" alt="" />
            <b>{c.hero.label2}</b>
            <small className="kd0">{c.hero.note3}</small>
          </li>
          {c.hero.list2.map((item, i) => (
            <li key={i} className={apps.show(i + 23)}>
              <AppLogo name={item.logo} alt="" />
              <b>{item.label}</b>
              <small className="kd1">{c.hero.note4}</small>
            </li>
          ))}
        </ul>
        <div className={cx("ig-no", apps.emptyClass)}>
          <Icon name="chat-circle-text" />
          <p>
            <b>{c.hero.text[0]}</b>
            {c.hero.text[1]}
          </p>
          <SiteLink className="btn b1" to="demo">
            {c.hero.button}
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

function Moves() {
  const move = usePick();
  return (
    <section className="sec" id="moves">
      <div className="wrap">
        <div className="ig-m">
          <div className="hd">
            <h2>{lines(c.moves.title)}</h2>
            <p>{c.moves.text}</p>
          </div>
          <div className="tb">
            {c.moves.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={move.is(i)} onClick={move.pick(i)}>
                <AppLogo name={item.logo} alt="" />
                <b>{item.label}</b>
              </button>
            ))}
          </div>
          <div className={cx("ln", move.show(0))}>
            <div className="end">
              <AppLogo name="google-calendar" alt="" />
              <b>{c.moves.label}</b>
            </div>
            <ul>
              <li className="mv-b">
                <span>{c.moves.text2}</span>
                <i />
                <small>{c.moves.note}</small>
              </li>
              <li className="mv-i">
                <span>{c.moves.text3}</span>
                <i />
                <small>{c.moves.note2}</small>
              </li>
              <li className="mv-o">
                <span>{c.moves.text4}</span>
                <i />
                <small>{c.moves.note3}</small>
              </li>
            </ul>
            <div className="end me">
              <Logo kind="mark" alt="" />
              <b>{c.moves.label2}</b>
            </div>
            <p className="ig-ft">
              <Icon name="check-circle" />
              {c.moves.text5}
            </p>
          </div>
          <div className={cx("ln", move.show(1))}>
            <div className="end">
              <AppLogo name="stripe-s" alt="" />
              <b>{c.moves.label3}</b>
            </div>
            <ul>
              <li className="mv-i">
                <span>{c.moves.text6}</span>
                <i />
                <small>{c.moves.note4}</small>
              </li>
              <li className="mv-i">
                <span>{c.moves.text7}</span>
                <i />
                <small>{c.moves.note5}</small>
              </li>
              <li className="mv-o">
                <span>{c.moves.text8}</span>
                <i />
                <small>{c.moves.note6}</small>
              </li>
            </ul>
            <div className="end me">
              <Logo kind="mark" alt="" />
              <b>{c.moves.label4}</b>
            </div>
            <p className="ig-ft">
              <Icon name="check-circle" />
              {c.moves.text9}
            </p>
          </div>
          <div className={cx("ln", move.show(2))}>
            <div className="end">
              <AppLogo name="quickbooks" alt="" />
              <b>{c.moves.label5}</b>
            </div>
            <ul>
              <li className="mv-o">
                <span>{c.moves.text10}</span>
                <i />
                <small>{c.moves.note7}</small>
              </li>
              <li className="mv-o">
                <span>{c.moves.text11}</span>
                <i />
                <small>{c.moves.note8}</small>
              </li>
              <li className="mv-i">
                <span>{c.moves.text12}</span>
                <i />
                <small>{c.moves.note9}</small>
              </li>
            </ul>
            <div className="end me">
              <Logo kind="mark" alt="" />
              <b>{c.moves.label6}</b>
            </div>
            <p className="ig-ft">
              <Icon name="check-circle" />
              {c.moves.text13}
            </p>
          </div>
          <div className={cx("ln", move.show(3))}>
            <div className="end">
              <AppLogo name="facebook" alt="" />
              <b>{c.moves.label7}</b>
            </div>
            <ul>
              <li className="mv-i">
                <span>{c.moves.text14}</span>
                <i />
                <small>{c.moves.note10}</small>
              </li>
              <li className="mv-o">
                <span>{c.moves.text15}</span>
                <i />
                <small>{c.moves.note11}</small>
              </li>
              <li className="mv-b">
                <span>{c.moves.text16}</span>
                <i />
                <small>{c.moves.note12}</small>
              </li>
            </ul>
            <div className="end me">
              <Logo kind="mark" alt="" />
              <b>{c.moves.label8}</b>
            </div>
            <p className="ig-ft">
              <Icon name="check-circle" />
              {c.moves.text17}
            </p>
          </div>
          <div className={cx("ln", move.show(4))}>
            <div className="end">
              <AppLogo name="shopify" alt="" />
              <b>{c.moves.label9}</b>
            </div>
            <ul>
              <li className="mv-i">
                <span>{c.moves.text18}</span>
                <i />
                <small>{c.moves.note13}</small>
              </li>
              <li className="mv-i">
                <span>{c.moves.text19}</span>
                <i />
                <small>{c.moves.note14}</small>
              </li>
              <li className="mv-o">
                <span>{c.moves.text20}</span>
                <i />
                <small>{c.moves.note15}</small>
              </li>
            </ul>
            <div className="end me">
              <Logo kind="mark" alt="" />
              <b>{c.moves.label10}</b>
            </div>
            <p className="ig-ft">
              <Icon name="check-circle" />
              {c.moves.text21}
            </p>
          </div>
          <div className={cx("ln", move.show(5))}>
            <div className="end">
              <AppLogo name="slack-icon" alt="" />
              <b>{c.moves.label11}</b>
            </div>
            <ul>
              {c.moves.list.map((item, i) => (
                <li key={i} className="mv-o">
                  <span>{item}</span>
                  <i />
                  <small>{c.moves.note16}</small>
                </li>
              ))}
            </ul>
            <div className="end me">
              <Logo kind="mark" alt="" />
              <b>{c.moves.label12}</b>
            </div>
            <p className="ig-ft">
              <Icon name="check-circle" />
              {c.moves.text22}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Move() {
  return (
    <section className="sec" id="move" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.move.title)}</h2>
          <p className="lead">{c.move.lead}</p>
        </div>
        <div className="ig-d">
          <div className="old">
            {c.move.items.map((item, i) => (
              <figure key={i}>
                <small>
                  <Icon name={item.icon} />
                  {item.note}
                </small>
                <b>{item.label}</b>
                {item.items.map((sub, j) => (
                  <p key={j}>{sub}</p>
                ))}
              </figure>
            ))}
          </div>
          <div className="ig-ar" aria-hidden="true">
            <Icon name="arrow-right-b" />
          </div>
          <figure className="new">
            <header>
              <Photo name={c.move.photo} alt="" sizes="54px" className="face" />
              <span>
                <b>{c.move.label}</b>
                <small>{c.move.note}</small>
              </span>
              <Icon name="check-circle" />
            </header>
            <dl>
              {c.move.items2.map((item, i) => (
                <div key={i}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </figure>
        </div>
        <ol className="ig-st">
          {c.move.list.map((item, i) => (
            <li key={i}>
              <b>{item.label}</b>
              {item.text}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function More() {
  return (
    <section className="sec does" id="more">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="path" />
            </span>
            {c.more.tag}
          </span>
          <h2>{lines(c.more.title)}</h2>
          <p className="lead">{c.more.lead}</p>
        </div>
        <div className="ig-t">
          <article>
            <header>
              <AppLogo name="zapier" alt="" />
              <h3>{c.more.title2}</h3>
            </header>
            <p className="mut">{c.more.text}</p>
            <ul>
              {c.more.list.map((item, i) => (
                <li key={i}>
                  <span>
                    <small>{c.more.note}</small>
                    {item.text}
                  </span>
                  <Icon name="arrow-right-b" />
                  <span>
                    <small>{c.more.note2}</small>
                    {item.text2}
                  </span>
                </li>
              ))}
            </ul>
          </article>
          <article className="dk">
            <header>
              <span className="chip mint">
                <Icon name="key" />
              </span>
              <h3>{c.more.title3}</h3>
            </header>
            <p>{c.more.text2}</p>
            <pre role="region" aria-label={c.more.aria} tabIndex={0}>
              <code>
                <i>{c.more.mark}</i>
                {lines(c.more.text3)}
                <u>{c.more.mark2}</u>
                {lines(c.more.text4)}
                <u>{c.more.mark3}</u>
                {lines(c.more.text5)}
                <u>{c.more.mark4}</u>
                {"]\n}\n\n"}
                <i>{c.more.mark5}</i>
                {lines(c.more.text6)}
                <u>{c.more.mark6}</u>
                {c.more.text7}
                <u>{c.more.mark7}</u>
                {" }"}
              </code>
            </pre>
          </article>
        </div>
      </div>
    </section>
  );
}

function Inside() {
  return (
    <section className="sec" id="inside">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.inside.title)}</h2>
          <p className="lead">{c.inside.lead}</p>
        </div>
        <div className="bezel shots">
          <div>
            <div className="scale">
              <ConnectedAppsScreen />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="sec" style={{ paddingTop: 0 }} id="reviews">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="star" />
            </span>
            {c.reviews.tag}
          </span>
          <h2>{lines(c.reviews.title)}</h2>
        </div>
        <div className="q3">
          <figure className="q">
            <Stars n={5} label={c.reviews.label} />
            <blockquote>
              <p>{c.reviews.text}</p>
            </blockquote>
            <footer>
              <Photo name={c.reviews.photo} alt="" sizes="46px" className="face" />
              <span>
                <b>{c.reviews.label2}</b>
                <small>{c.reviews.note}</small>
              </span>
            </footer>
          </figure>
          <figure className="q im">
            <Photo
              name={c.reviews.photo2}
              alt=""
              sizes="(max-width: 640px) 145vw, (max-width: 1100px) 70vw, 560px"
              style={{ objectPosition: "50% 40%" }}
            />
            <div>
              <Stars n={5} label={c.reviews.label3} />
              <blockquote>
                <p>{c.reviews.text2}</p>
              </blockquote>
              <footer>
                <span>
                  <b>{c.reviews.label4}</b>
                  <small>{c.reviews.note2}</small>
                </span>
              </footer>
            </div>
          </figure>
          <figure className="q dk">
            <Stars n={5} label={c.reviews.label5} />
            <blockquote>
              <p>{c.reviews.text3}</p>
            </blockquote>
            <footer>
              <Photo name={c.reviews.photo3} alt="" sizes="46px" className="face" />
              <span>
                <b>{c.reviews.label6}</b>
                <small>{c.reviews.note3}</small>
              </span>
            </footer>
          </figure>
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
        <ul className="cx-pl ig-pl">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <AppLogo name={item.logo} alt="" />
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
              <Icon name="check-b" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
