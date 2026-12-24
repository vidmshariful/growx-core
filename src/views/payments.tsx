import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { Range } from "@/components/Controls";
import { InvoicesScreen } from "@/screens/invoices";
import { PriceListScreen } from "@/screens/price-list";
import { PaymentPageScreen } from "@/screens/payment-page";
import { SubscriptionsScreen } from "@/screens/subscriptions";
import { payments as c } from "@/content/pages/payments";
import { usePick } from "@/lib/behaviour";
import { cx, lines, stop, times } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { PartJobs } from "@/sections/PartJobs";
import { paidCount, paidDot, paidLine, usePlanMoney } from "./payments.state";
import "@/styles/platform.css";
import "@/styles/pages/payments.css";

const screens: Record<string, ComponentType> = {
  invoices: InvoicesScreen,
  subscriptions: SubscriptionsScreen,
  "payment-page": PaymentPageScreen,
  "price-list": PriceListScreen,
};

export function PaymentsPage() {
  return (
    <div className="crm">
      <Hero />
      <Ladder />
      <Ways />
      <Flow />
      <Plan />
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
    <section className="hero py-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 220vw, 1520px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="py-i">
          <div className="ps">
            <header>
              <span className="tag">
                <span className="chip mint">
                  <Icon name="receipt" />
                </span>
                {c.hero.tag}
              </span>
              <span>
                {c.hero.text}
                <small>{c.hero.note}</small>
              </span>
            </header>
            <h1>{lines(c.hero.title)}</h1>
            <p className="lead">{c.hero.lead}</p>
            <ul>
              {c.hero.list.map((item, i) => (
                <li key={i}>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <em>{item.mark}</em>
                </li>
              ))}
            </ul>
            <footer>
              <div className="acts">
                <SiteLink className="btn b1" to="demo">
                  {c.hero.button}
                </SiteLink>
                <a className="btn b2" href="#ladder">
                  <Icon name="clock-counter-clockwise" />
                  {c.hero.button2}
                </a>
              </div>
              <p>
                {c.hero.text2[0]}
                <b>{c.hero.text2[1]}</b>
              </p>
            </footer>
            <span className="stamp" aria-hidden="true">
              {c.hero.stamp}
              <small>{c.hero.note2}</small>
            </span>
          </div>
          <div className="fn">
            <div className="sc">
              <i className="isl" />
              <header>
                <span className="cx-av butter">{c.hero.text3}</span>
                <b>{c.hero.label}</b>
              </header>
              <p className="bub">{c.hero.text4}</p>
              <div className="py">
                <small>{c.hero.note3}</small>
                <b>{c.hero.label2}</b>
                <p>
                  <span>{c.hero.text5[0]}</span>
                  {c.hero.text5[1]}
                </p>
                <p>
                  <span>{c.hero.text6[0]}</span>
                  {c.hero.text6[1]}
                </p>
                <u>
                  <Icon name="lock-key" />
                  {c.hero.mark}
                </u>
              </div>
              <p className="bub me">{c.hero.text7}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ladder() {
  const day = usePick();
  return (
    <section className="sec" id="ladder">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.ladder.title)}</h2>
          <p className="lead">{c.ladder.lead}</p>
        </div>
        <div className="py-l">
          <div className="dy">
            {c.ladder.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={day.is(i)} onClick={day.pick(i)}>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </button>
            ))}
          </div>
          <div className="bx">
            <div className="ms">
              {c.ladder.items.map((item, i) => (
                <div key={i} className={day.show(i)}>
                  <small>{item.note}</small>
                  <p className="bub">{item.text}</p>
                </div>
              ))}
              <div className={day.show(3)}>
                <small>{c.ladder.note}</small>
                <div className="nt">
                  <Icon name="bell-ringing" />
                  <p>{c.ladder.text}</p>
                </div>
              </div>
            </div>
            <div className="gr">
              <p>
                <b>{paidCount(day.on)}</b>
                <span>{c.ladder.text2}</span>
              </p>
              <div className="sl" aria-hidden="true">
                {times(64, (i) => (
                  <i key={i} className={paidDot(day.on, i)} />
                ))}
              </div>
              <small>{paidLine(day.on)}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ways() {
  return (
    <section className="sec does" id="ways">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="credit-card" />
            </span>
            {c.ways.tag}
          </span>
          <h2>{lines(c.ways.title)}</h2>
          <p className="lead">{c.ways.lead}</p>
        </div>
        <div className="py-w py-6">
          <article className="w1">
            <Photo
              name={c.ways.photo}
              alt=""
              sizes="(max-width: 640px) 115vw, (max-width: 1100px) 55vw, 600px"
              style={{ objectPosition: "50% 40%" }}
            />
            <div className="ov">
              <p className="bub">{c.ways.text}</p>
              <u>
                <Icon name="lock-key" />
                {c.ways.mark}
              </u>
            </div>
            <h3>{c.ways.title2}</h3>
            <p>{c.ways.text2}</p>
          </article>
          <article className="w2 sky">
            <div className="mu">
              <p className="tp">
                <Icon name="signature" />
                {c.ways.text3}
              </p>
              {c.ways.items.map((item, i) => (
                <p key={i} className={cx("op", item.kind)}>
                  {item.text[0]}
                  <em>{item.text[1]}</em>
                </p>
              ))}
            </div>
            <h3>{c.ways.title3}</h3>
            <p>{c.ways.text4}</p>
          </article>
          <article className="w3 mint">
            <div className="mu">
              <p className="tp">
                <Icon name="repeat" />
                {c.ways.text5}
              </p>
              {c.ways.items2.map((item, i) => (
                <p key={i} className={cx("op", item.kind)}>
                  {item.text}
                  <em>{c.ways.mark2}</em>
                </p>
              ))}
            </div>
            <h3>{c.ways.title4}</h3>
            <p>{c.ways.text6}</p>
          </article>
          <article className="w4 butter">
            <div className="mu py-q">
              <svg className="cx-qr" viewBox="0 0 31 31" role="img" aria-label={c.ways.aria}>
                <path d="M1 1h7v1h-7zM12 1h1v1h-1zM16 1h3v1h-3zM20 1h2v1h-2zM23 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM13 2h1v1h-1zM19 2h1v1h-1zM21 2h1v1h-1zM23 2h1v1h-1zM29 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM9 3h1v1h-1zM15 3h1v1h-1zM17 3h1v1h-1zM19 3h1v1h-1zM21 3h1v1h-1zM23 3h1v1h-1zM25 3h3v1h-3zM29 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM9 4h1v1h-1zM11 4h2v1h-2zM18 4h1v1h-1zM23 4h1v1h-1zM25 4h3v1h-3zM29 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM14 5h3v1h-3zM19 5h3v1h-3zM23 5h1v1h-1zM25 5h3v1h-3zM29 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h1v1h-1zM13 6h5v1h-5zM19 6h1v1h-1zM23 6h1v1h-1zM29 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h7v1h-7zM9 8h4v1h-4zM14 8h1v1h-1zM17 8h1v1h-1zM20 8h2v1h-2zM1 9h1v1h-1zM3 9h5v1h-5zM12 9h2v1h-2zM15 9h4v1h-4zM20 9h1v1h-1zM23 9h5v1h-5zM1 10h1v1h-1zM3 10h2v1h-2zM6 10h1v1h-1zM9 10h1v1h-1zM11 10h2v1h-2zM17 10h4v1h-4zM22 10h4v1h-4zM29 10h1v1h-1zM2 11h1v1h-1zM7 11h3v1h-3zM12 11h2v1h-2zM16 11h2v1h-2zM21 11h1v1h-1zM25 11h1v1h-1zM1 12h1v1h-1zM3 12h3v1h-3zM9 12h2v1h-2zM13 12h1v1h-1zM15 12h3v1h-3zM21 12h1v1h-1zM25 12h2v1h-2zM28 12h1v1h-1zM3 13h1v1h-1zM5 13h1v1h-1zM7 13h3v1h-3zM11 13h1v1h-1zM16 13h1v1h-1zM18 13h1v1h-1zM24 13h1v1h-1zM26 13h2v1h-2zM1 14h1v1h-1zM4 14h1v1h-1zM8 14h3v1h-3zM12 14h4v1h-4zM17 14h1v1h-1zM20 14h2v1h-2zM23 14h3v1h-3zM29 14h1v1h-1zM3 15h1v1h-1zM5 15h4v1h-4zM10 15h2v1h-2zM14 15h4v1h-4zM19 15h1v1h-1zM22 15h1v1h-1zM25 15h3v1h-3zM4 16h2v1h-2zM9 16h1v1h-1zM11 16h1v1h-1zM14 16h1v1h-1zM16 16h1v1h-1zM19 16h1v1h-1zM21 16h3v1h-3zM25 16h1v1h-1zM28 16h1v1h-1zM1 17h1v1h-1zM3 17h2v1h-2zM7 17h3v1h-3zM11 17h1v1h-1zM13 17h1v1h-1zM15 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM24 17h1v1h-1zM26 17h2v1h-2zM1 18h2v1h-2zM11 18h3v1h-3zM17 18h9v1h-9zM27 18h1v1h-1zM29 18h1v1h-1zM1 19h1v1h-1zM4 19h2v1h-2zM7 19h1v1h-1zM11 19h2v1h-2zM16 19h1v1h-1zM22 19h3v1h-3zM27 19h1v1h-1zM1 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM11 20h2v1h-2zM15 20h1v1h-1zM17 20h1v1h-1zM19 20h1v1h-1zM21 20h1v1h-1zM23 20h2v1h-2zM28 20h1v1h-1zM1 21h1v1h-1zM4 21h2v1h-2zM7 21h1v1h-1zM11 21h1v1h-1zM13 21h1v1h-1zM16 21h3v1h-3zM21 21h5v1h-5zM27 21h3v1h-3zM9 22h2v1h-2zM13 22h3v1h-3zM17 22h1v1h-1zM19 22h3v1h-3zM25 22h5v1h-5zM1 23h7v1h-7zM10 23h1v1h-1zM12 23h1v1h-1zM14 23h4v1h-4zM20 23h2v1h-2zM23 23h1v1h-1zM25 23h3v1h-3zM1 24h1v1h-1zM7 24h1v1h-1zM9 24h1v1h-1zM12 24h1v1h-1zM14 24h1v1h-1zM16 24h2v1h-2zM20 24h2v1h-2zM25 24h1v1h-1zM29 24h1v1h-1zM1 25h1v1h-1zM3 25h3v1h-3zM7 25h1v1h-1zM9 25h1v1h-1zM11 25h1v1h-1zM15 25h2v1h-2zM18 25h2v1h-2zM21 25h5v1h-5zM27 25h2v1h-2zM1 26h1v1h-1zM3 26h3v1h-3zM7 26h1v1h-1zM9 26h1v1h-1zM13 26h2v1h-2zM17 26h3v1h-3zM26 26h4v1h-4zM1 27h1v1h-1zM3 27h3v1h-3zM7 27h1v1h-1zM9 27h1v1h-1zM14 27h1v1h-1zM16 27h1v1h-1zM18 27h1v1h-1zM20 27h1v1h-1zM22 27h7v1h-7zM1 28h1v1h-1zM7 28h1v1h-1zM10 28h5v1h-5zM20 28h2v1h-2zM24 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1zM1 29h7v1h-7zM9 29h1v1h-1zM11 29h2v1h-2zM16 29h3v1h-3zM20 29h1v1h-1zM25 29h1v1h-1zM27 29h1v1h-1z" />
              </svg>
              <span>
                <b>{c.ways.label}</b>
                {c.ways.text7}
              </span>
            </div>
            <h3>{c.ways.title5}</h3>
            <p>{c.ways.text8}</p>
          </article>
          <article className="w5">
            <Photo
              name={c.ways.photo2}
              alt=""
              sizes="(max-width: 640px) 170vw, (max-width: 1100px) 80vw, 660px"
              style={{ objectPosition: "40% 30%" }}
            />
            <div className="ov">
              <b>{c.ways.label2}</b>
              <span className="am">
                {c.ways.items3.map((item, i) => (
                  <i key={i} className={item.kind}>
                    {item.mark}
                  </i>
                ))}
              </span>
              <u>{c.ways.mark3}</u>
            </div>
            <h3>{c.ways.title6}</h3>
            <p>{c.ways.text9}</p>
          </article>
          <article className="w6">
            <Photo
              name={c.ways.shop.photo}
              alt=""
              sizes="(max-width: 960px) 100vw, 600px"
              style={{ objectPosition: "30% 50%" }}
            />
            <div className="ov">
              <b>{c.ways.shop.label}</b>
              <span className="ln6">
                <i>{c.ways.shop.price}</i>
                <em>{c.ways.shop.stock}</em>
              </span>
              <u>
                <Icon name="basket" />
                {c.ways.shop.button}
              </u>
            </div>
            <h3>{c.ways.shop.title}</h3>
            <p>{c.ways.shop.text}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function Flow() {
  return (
    <section className="sec" id="flow">
      <div className="wrap">
        <div className="py-f">
          <div className="t">
            <h2>{lines(c.flow.title)}</h2>
            <p>{c.flow.text}</p>
          </div>
          <ol>
            <li>
              <Photo name={c.flow.photo} alt="" sizes="52px" className="face" />
              <b>{c.flow.label}</b>
              <small>{c.flow.note}</small>
            </li>
            <li>
              <span className="lgs">
                <AppLogo name="stripe-s" alt="" className="lg" />
                <AppLogo name="paypal" alt="" className="lg" />
              </span>
              <b>{c.flow.label2}</b>
              <small>{c.flow.note2}</small>
            </li>
            <li>
              <span className="chip mint">
                <Icon name="money" />
              </span>
              <b>{c.flow.label3}</b>
              <small>{c.flow.note3}</small>
            </li>
            <li>
              <span className="lgs">
                <AppLogo name="quickbooks" alt="" className="lg" />
                <AppLogo name="xero" alt="" className="lg" />
              </span>
              <b>{c.flow.label4}</b>
              <small>{c.flow.note4}</small>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Plan() {
  const calc = usePlanMoney();
  return (
    <section className="sec" id="plan" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.plan.title)}</h2>
          <p className="lead">{c.plan.lead}</p>
        </div>
        <div className="calc">
          <form onSubmit={stop}>
            <h3>{c.plan.title2}</h3>
            <Range label={c.plan.label} {...calc.row(0)} />
            <Range label={c.plan.label2} {...calc.row(1)} />
          </form>
          <div className="res">
            <p>{c.plan.text}</p>
            <div className="big1">{calc.big}</div>
            <p>
              {c.plan.text2}
              <span>{calc.line}</span>
            </p>
            <small>{c.plan.note}</small>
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
