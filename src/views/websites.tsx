import { type ComponentType } from "react";
import { Icon, Stars } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { OfferPageScreen } from "@/screens/offer-page";
import { WebChatScreen } from "@/screens/web-chat";
import { FormBuilderScreen } from "@/screens/form-builder";
import { SitePagesScreen } from "@/screens/site-pages";
import { websites as c } from "@/content/pages/websites";
import { shelf, shopWords } from "@/content/widgets/shop";
import { focusHere, usePick } from "@/lib/behaviour";
import { cx, lines, times, usd } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerStory } from "@/sections/OwnerStory";
import { PartJobs } from "@/sections/PartJobs";
import { useFields, useShop } from "./websites.state";
import "@/styles/platform.css";
import "@/styles/pages/websites.css";

const screens: Record<string, ComponentType> = {
  "offer-page": OfferPageScreen,
  "form-builder": FormBuilderScreen,
  "web-chat": WebChatScreen,
  "site-pages": SitePagesScreen,
};

export function WebsitesPage() {
  return (
    <div className="crm">
      <Hero />
      <Parts />
      <Forms />
      <Ways />
      <Shop />
      <PartJobs c={c.what} screens={screens} />
      <OwnerStory c={c.story} />
      <NearbyParts c={c.near} />
      <Faq c={c.faq} paddingTop="clamp(64px,7vw,100px)" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </div>
  );
}

function Hero() {
  const part = usePick(1);
  return (
    <section className="hero ws-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 220vw, 1440px"
          eager
        />
      </div>
      <div className="wrap ws-h">
        <div className="copy">
          <span className="tag">
            <span className="chip butter">
              <Icon name="browser" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#parts">
              <Icon name="magnifying-glass" />
              {c.hero.button2}
            </a>
          </div>
          <div className="ws-pk">
            <p>{c.hero.text}</p>
            <div>
              {c.hero.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={part.is(i)} onClick={part.pick(i)}>
                  <Photo
                    name={item.photo}
                    alt=""
                    sizes="69px"
                    style={{ objectPosition: item.pos }}
                  />
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="ws-v">
          {c.hero.items.map((item, i) => (
            <div key={i} className={part.show(i)}>
              <div className="br">
                <div className="wb1">
                  {times(3, (j) => (
                    <i key={j} />
                  ))}
                  <span>
                    <Icon name="lock-key" />
                    {item.text}
                  </span>
                </div>
                <div className={cx("ws", item.kind)}>
                  <div className="nv">
                    <b>{item.label}</b>
                    {item.items.map((sub, j) => (
                      <span key={j}>{sub}</span>
                    ))}
                  </div>
                  <div className="hr">
                    <Photo
                      name={item.photo}
                      alt=""
                      sizes="(max-width: 640px) 150vw, (max-width: 1100px) 95vw, 760px"
                      style={{ objectPosition: item.pos }}
                      eager
                    />
                    <div>
                      <p className="h">
                        {item.text2[0]}
                        <br />
                        {item.text2[1]}
                      </p>
                      <p>{item.text3}</p>
                      <span className="bn">{item.text4}</span>
                    </div>
                  </div>
                  <ul>
                    {item.list.map((sub, j) => (
                      <li key={j}>
                        <span>{sub.text}</span>
                        <b>{sub.label}</b>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="mo">
                <div className={cx("ws", item.kind2, "m")}>
                  <div className="nv">
                    <b>{item.label2}</b>
                    <i />
                  </div>
                  <div className="hr">
                    <Photo
                      name={item.photo2}
                      alt=""
                      sizes="(max-width: 640px) 60vw, (max-width: 1100px) 30vw, 240px"
                      style={{ objectPosition: item.pos2 }}
                      eager
                    />
                    <div>
                      <p className="h">
                        {item.text5[0]}
                        <br />
                        {item.text5[1]}
                      </p>
                      <p>{item.text6}</p>
                      <span className="bn">{item.text7}</span>
                    </div>
                  </div>
                  <ul>
                    {item.list2.map((sub, j) => (
                      <li key={j}>
                        <span>{sub.text}</span>
                        <b>{sub.label}</b>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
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
            <span className="chip sky">
              <Icon name="magnifying-glass" />
            </span>
            {c.parts.tag}
          </span>
          <h2>{lines(c.parts.title)}</h2>
          <p className="lead">{c.parts.lead}</p>
        </div>
        <div className="ws-an">
          <ol className="cl">
            <li className="p1">
              <i>{c.parts.mark}</i>
              <h3>{c.parts.title2}</h3>
              <p className="mut">{c.parts.text}</p>
            </li>
            <li className="p3">
              <i>{c.parts.mark2}</i>
              <h3>{c.parts.title3}</h3>
              <p className="mut">{c.parts.text2}</p>
            </li>
            <li className="p5">
              <i>{c.parts.mark3}</i>
              <h3>{c.parts.title4}</h3>
              <p className="mut">{c.parts.text3}</p>
            </li>
          </ol>
          <div className="pg">
            <div className="wb1">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>
                <Icon name="lock-key" />
                {c.parts.text4}
              </span>
            </div>
            <div className="wa1">
              <Photo
                name={c.parts.photo}
                alt=""
                sizes="(max-width: 640px) 130vw, (max-width: 1100px) 70vw, 560px"
                style={{ objectPosition: "55% 40%" }}
              />
              <b className="lg">{c.parts.label}</b>
              <p className="h">{c.parts.text5}</p>
              <span className="bn">
                <Icon name="phone" />
                {c.parts.text6}
              </span>
              <i className="d1">{c.parts.mark4}</i>
              <i className="d2">{c.parts.mark5}</i>
            </div>
            <div className="wa2">
              <i className="d3">{c.parts.mark6}</i>
              <Stars n={5} label={c.parts.label2} />
              <p>{c.parts.text7}</p>
              <small>{c.parts.note}</small>
            </div>
            <div className="wa3">
              <i className="d4">{c.parts.mark7}</i>
              {c.parts.items.map((item, i) => (
                <p key={i}>
                  <span>{item.text[0]}</span>
                  <b>{item.text[1]}</b>
                </p>
              ))}
            </div>
            <div className="wa4">
              <i className="d5">{c.parts.mark8}</i>
              <p className="h">{c.parts.text8}</p>
              {c.parts.items2.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
              <u>{c.parts.mark9}</u>
            </div>
            <div className="wa5">
              <i className="d6">{c.parts.mark10}</i>
              <p>{c.parts.text9}</p>
              <span>
                <Icon name="chat-circle-dots" />
              </span>
            </div>
          </div>
          <ol className="cl" start={2}>
            <li className="p2">
              <i>{c.parts.mark11}</i>
              <h3>{c.parts.title5}</h3>
              <p className="mut">{c.parts.text10}</p>
            </li>
            <li className="p4">
              <i>{c.parts.mark12}</i>
              <h3>{c.parts.title6}</h3>
              <p className="mut">{c.parts.text11}</p>
            </li>
            <li className="p6">
              <i>{c.parts.mark13}</i>
              <h3>{c.parts.title7}</h3>
              <p className="mut">{c.parts.text12}</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function Forms() {
  const fields = useFields();
  return (
    <section className="sec" id="forms">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.forms.title)}</h2>
          <p className="lead">{c.forms.lead}</p>
        </div>
        <div className="ws-fm">
          <div className="qs">
            <h3>{c.forms.title2}</h3>
            <ul>
              {c.forms.list.map((item, i) => (
                <li key={i}>
                  <button type="button" aria-pressed={fields.on(i)} onClick={fields.flip(i)}>
                    <i className="cx-sw" />
                    <Icon name={item.icon} />
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="fv">
            <div className="fm">
              <h3>{c.forms.title3}</h3>
              {c.forms.items.map((item, i) => (
                <label key={i} className={fields.show(i)}>
                  <span>{item.text}</span>
                  <i>{item.mark}</i>
                </label>
              ))}
              <span className="btn b1">{c.forms.text}</span>
            </div>
            <div className="mt">
              <p>{c.forms.text2}</p>
              <b>{fields.time}</b>
              <div className="gb">
                <i style={fields.barStyle} />
              </div>
              <p className={cx("vd", fields.tone)}>{fields.advice}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Ways() {
  return (
    <section className="sec" id="ways" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ws-qr">
          <figure>
            <Photo
              name={c.ways.photo}
              alt=""
              sizes="(max-width: 640px) 145vw, (max-width: 1100px) 100vw, 880px"
              style={{ objectPosition: "50% 50%" }}
            />
            <div className="cd">
              <b>{c.ways.label}</b>
              <svg className="cx-qr" viewBox="0 0 31 31" role="img" aria-label={c.ways.aria}>
                <path d="M1 1h7v1h-7zM10 1h1v1h-1zM14 1h3v1h-3zM20 1h1v1h-1zM23 1h7v1h-7zM1 2h1v1h-1zM7 2h1v1h-1zM16 2h2v1h-2zM21 2h1v1h-1zM23 2h1v1h-1zM29 2h1v1h-1zM1 3h1v1h-1zM3 3h3v1h-3zM7 3h1v1h-1zM10 3h2v1h-2zM13 3h1v1h-1zM15 3h1v1h-1zM18 3h1v1h-1zM21 3h1v1h-1zM23 3h1v1h-1zM25 3h3v1h-3zM29 3h1v1h-1zM1 4h1v1h-1zM3 4h3v1h-3zM7 4h1v1h-1zM10 4h3v1h-3zM15 4h1v1h-1zM19 4h3v1h-3zM23 4h1v1h-1zM25 4h3v1h-3zM29 4h1v1h-1zM1 5h1v1h-1zM3 5h3v1h-3zM7 5h1v1h-1zM12 5h1v1h-1zM14 5h4v1h-4zM19 5h1v1h-1zM23 5h1v1h-1zM25 5h3v1h-3zM29 5h1v1h-1zM1 6h1v1h-1zM7 6h1v1h-1zM9 6h4v1h-4zM14 6h1v1h-1zM16 6h2v1h-2zM19 6h2v1h-2zM23 6h1v1h-1zM29 6h1v1h-1zM1 7h7v1h-7zM9 7h1v1h-1zM11 7h1v1h-1zM13 7h1v1h-1zM15 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h7v1h-7zM10 8h1v1h-1zM12 8h1v1h-1zM18 8h4v1h-4zM1 9h1v1h-1zM4 9h1v1h-1zM6 9h2v1h-2zM9 9h1v1h-1zM13 9h5v1h-5zM19 9h2v1h-2zM22 9h1v1h-1zM24 9h1v1h-1zM2 10h1v1h-1zM4 10h3v1h-3zM9 10h1v1h-1zM11 10h1v1h-1zM13 10h2v1h-2zM17 10h1v1h-1zM21 10h3v1h-3zM26 10h1v1h-1zM29 10h1v1h-1zM1 11h1v1h-1zM3 11h3v1h-3zM7 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM14 11h2v1h-2zM18 11h1v1h-1zM20 11h4v1h-4zM25 11h4v1h-4zM2 12h1v1h-1zM4 12h1v1h-1zM8 12h1v1h-1zM12 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM20 12h3v1h-3zM24 12h1v1h-1zM27 12h2v1h-2zM2 13h4v1h-4zM7 13h8v1h-8zM16 13h3v1h-3zM20 13h5v1h-5zM26 13h1v1h-1zM28 13h2v1h-2zM1 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM11 14h2v1h-2zM14 14h2v1h-2zM18 14h1v1h-1zM20 14h3v1h-3zM1 15h4v1h-4zM6 15h2v1h-2zM9 15h2v1h-2zM13 15h1v1h-1zM18 15h1v1h-1zM21 15h4v1h-4zM26 15h4v1h-4zM1 16h6v1h-6zM8 16h1v1h-1zM10 16h1v1h-1zM12 16h1v1h-1zM14 16h2v1h-2zM17 16h5v1h-5zM24 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM2 17h1v1h-1zM7 17h2v1h-2zM11 17h6v1h-6zM18 17h1v1h-1zM20 17h3v1h-3zM24 17h1v1h-1zM28 17h1v1h-1zM3 18h3v1h-3zM15 18h1v1h-1zM18 18h2v1h-2zM23 18h2v1h-2zM26 18h1v1h-1zM29 18h1v1h-1zM1 19h1v1h-1zM4 19h1v1h-1zM7 19h1v1h-1zM9 19h2v1h-2zM12 19h1v1h-1zM14 19h1v1h-1zM19 19h1v1h-1zM24 19h2v1h-2zM28 19h2v1h-2zM6 20h1v1h-1zM10 20h3v1h-3zM14 20h1v1h-1zM16 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM23 20h2v1h-2zM28 20h2v1h-2zM1 21h1v1h-1zM4 21h4v1h-4zM12 21h2v1h-2zM15 21h1v1h-1zM17 21h1v1h-1zM20 21h6v1h-6zM27 21h1v1h-1zM9 22h1v1h-1zM11 22h1v1h-1zM14 22h1v1h-1zM17 22h2v1h-2zM20 22h2v1h-2zM25 22h1v1h-1zM27 22h3v1h-3zM1 23h7v1h-7zM10 23h1v1h-1zM12 23h4v1h-4zM19 23h1v1h-1zM21 23h1v1h-1zM23 23h1v1h-1zM25 23h1v1h-1zM28 23h1v1h-1zM1 24h1v1h-1zM7 24h1v1h-1zM9 24h1v1h-1zM11 24h1v1h-1zM14 24h1v1h-1zM16 24h2v1h-2zM19 24h1v1h-1zM21 24h1v1h-1zM25 24h4v1h-4zM1 25h1v1h-1zM3 25h3v1h-3zM7 25h1v1h-1zM10 25h1v1h-1zM12 25h2v1h-2zM15 25h4v1h-4zM21 25h5v1h-5zM1 26h1v1h-1zM3 26h3v1h-3zM7 26h1v1h-1zM9 26h2v1h-2zM14 26h2v1h-2zM20 26h1v1h-1zM23 26h6v1h-6zM1 27h1v1h-1zM3 27h3v1h-3zM7 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM14 27h2v1h-2zM17 27h2v1h-2zM25 27h3v1h-3zM29 27h1v1h-1zM1 28h1v1h-1zM7 28h1v1h-1zM11 28h6v1h-6zM18 28h5v1h-5zM24 28h1v1h-1zM28 28h1v1h-1zM1 29h7v1h-7zM9 29h3v1h-3zM13 29h1v1h-1zM17 29h2v1h-2zM21 29h1v1h-1zM23 29h1v1h-1zM26 29h1v1h-1zM28 29h1v1h-1z" />
              </svg>
              <small>{c.ways.note}</small>
            </div>
          </figure>
          <div>
            <span className="tag">
              <span className="chip peach">
                <Icon name="qr-code" />
              </span>
              {c.ways.tag}
            </span>
            <h2>{lines(c.ways.title)}</h2>
            <p className="lead">{c.ways.lead}</p>
            <ul>
              {c.ways.list.map((item, i) => (
                <li key={i}>
                  <Icon name={item.icon} />
                  <span>{item.text}</span>
                  <b>{item.label}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** What the phone next to the last button shows. */
/** A small shop that works: fill the basket, then pay, or leave and get a text. */
function Shop() {
  const shop = useShop();
  return (
    <section className="sec" id="shop">
      <div className="wrap">
        <div className="two">
          <div className="cx-hd">
            <span className="tag">
              <span className="chip butter">
                <Icon name="storefront" />
              </span>
              {c.shop.tag}
            </span>
            <h2>{lines(c.shop.title)}</h2>
          </div>
          <p className="lead">{c.shop.lead}</p>
        </div>
        <div className="sh-w">
          <div className="br">
            <div className="tb" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>
                <Icon name="lock-key" />
                {c.shop.address}
              </span>
            </div>
            <div className="hd">
              <b>{c.shop.brand}</b>
              <div className="nv" aria-hidden="true">
                {c.shop.pages.map((item, i) => (
                  <span key={i} className={item.kind}>
                    {item.text}
                  </span>
                ))}
              </div>
              <span className="ct">
                <Icon name="basket" />
                {shop.count}
              </span>
            </div>
            <ul>
              {shelf.map((item, i) => {
                const { inBasket, isLow, stock, more, less } = shop.item(i);
                return (
                  <li key={i}>
                    <div className="im">
                      <Photo name={item.photo} alt="" sizes="(max-width: 960px) 50vw, 210px" />
                      <em className={cx(isLow && "lo")}>{stock}</em>
                    </div>
                    <h3>{item.name}</h3>
                    <p>{item.note}</p>
                    <div className="bt">
                      <b>{usd(item.price)}</b>
                      {inBasket ? (
                        <span className="qt">
                          <button
                            type="button"
                            aria-label={shopWords.less(item.name)}
                            onClick={less}
                          >
                            <Icon name="minus-b" />
                          </button>
                          <i>{inBasket}</i>
                          <button
                            type="button"
                            aria-label={shopWords.more(item.name)}
                            onClick={more}
                          >
                            <Icon name="plus-b" />
                          </button>
                        </span>
                      ) : (
                        <button
                          type="button"
                          className="put"
                          aria-label={shopWords.add(item.name)}
                          onClick={more}
                        >
                          {c.shop.add}
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          <aside aria-live="polite">
            <Till shop={shop} />
          </aside>
        </div>
      </div>
    </section>
  );
}

/** Beside the shelf: the basket, the order, or what happens when somebody leaves. */
function Till({ shop }: { shop: ReturnType<typeof useShop> }) {
  const { ordered, left } = c.shop;
  if (shop.panel === "ordered")
    return (
      <div className="p1" tabIndex={-1} ref={focusHere}>
        <span className="ck3">
          <Icon name="check-b" />
        </span>
        <h3>{ordered.title}</h3>
        <p>{shop.paid}</p>
        <p className="gr">
          <Photo name={ordered.photo} alt="" sizes="44px" className="face" />
          <span>
            <b>{ordered.label}</b>
            <small>{ordered.note}</small>
          </span>
        </p>
        <button type="button" className="btn b2 bs" onClick={shop.again}>
          {ordered.button}
        </button>
      </div>
    );
  if (shop.panel === "left")
    return (
      <div className="p2" tabIndex={-1} ref={focusHere}>
        <time>{left.time}</time>
        <p className="bub">{shop.reminder}</p>
        <h3>{lines(left.title)}</h3>
        <p>{left.text}</p>
        <button type="button" className="btn b2 bs" onClick={shop.comeBack}>
          {left.button}
        </button>
      </div>
    );
  return (
    <div>
      <h3>{c.shop.basket}</h3>
      <ul>
        {shelf.map((item, i) => {
          const { inBasket, line, sum } = shop.item(i);
          if (!inBasket) return null;
          return (
            <li key={i}>
              <Photo name={item.photo} alt="" sizes="46px" />
              <span>
                {item.name}
                <small>{line}</small>
              </span>
              <b>{sum}</b>
            </li>
          );
        })}
        {!shop.count && <li className="no">{c.shop.empty}</li>}
      </ul>
      <p className="to">
        <span>{c.shop.total}</span>
        <b>{shop.total}</b>
      </p>
      <button
        type="button"
        className={cx("btn b1", !shop.count && "wait")}
        aria-disabled={!shop.count}
        onClick={shop.order}
      >
        <Icon name="lock-key" />
        {shop.pay}
      </button>
      {shop.count > 0 && (
        <button type="button" className="lv" onClick={shop.leave}>
          {c.shop.leave}
        </button>
      )}
    </div>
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
