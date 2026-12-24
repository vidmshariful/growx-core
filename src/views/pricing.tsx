import { Icon, Tick } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { Range } from "@/components/Controls";
import { pricing as c } from "@/content/pages/pricing";
import { site } from "@/content/site";
import { type Billing, useBilling, usePick } from "@/lib/behaviour";
import { cx, lines, stop } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { OwnerReviews } from "@/sections/OwnerReviews";
import { useFit, useToolBill } from "./pricing.state";
import "@/styles/pages/pricing.css";

export function PricingPage() {
  const bill = useBilling();
  return (
    <>
      <Hero bill={bill} />
      <Fit bill={bill} />
      <Compare bill={bill} />
      <Bill />
      <Setup />
      <Today />
      <OwnerReviews c={c.reviews} paddingTop="0" />
      <Faq c={c.faq} paddingTop="20px" />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero({ bill }: { bill: Billing }) {
  return (
    <section className="hero phero prhero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 430vw, (max-width: 1100px) 205vw, 1580px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip peach">
              <Icon name="tag" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">
            {c.hero.lead[0]}
            <span className="nw">{c.hero.lead[1]}</span>
            {c.hero.lead[2]}
          </p>
          <div className="swi">
            <button type="button" aria-pressed={!bill.yearly} onClick={bill.toMonthly}>
              {c.hero.button}
            </button>
            <button type="button" aria-pressed={bill.yearly} onClick={bill.toYearly}>
              {c.hero.button2}
              <small>{c.hero.note}</small>
            </button>
          </div>
        </div>
        <h2 className="sr">{c.hero.label}</h2>
        <div className={cx("plans prc", bill.className)}>
          <article className="pl">
            <div className="hd">
              <Photo
                name={c.hero.photo2}
                alt=""
                sizes="(max-width: 640px) 140vw, (max-width: 1100px) 65vw, 540px"
                eager
              />
              <h3>{c.hero.title2}</h3>
              <p>{c.hero.text}</p>
              <div>
                <div className="amt">
                  <span className="mo">{c.hero.monthly}</span>
                  <span className="yr">{c.hero.yearly}</span>
                  <small>
                    <span className="mo">{c.hero.monthly2}</span>
                    <span className="yr">{c.hero.yearly2}</span>
                  </small>
                </div>
                <small className="su">{c.hero.setup}</small>
              </div>
              <SiteLink className="btn b2" to="demo">
                {c.hero.button3}
              </SiteLink>
            </div>
            <ul>
              {c.hero.list.map((item, i) => (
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
                name={c.hero.photo3}
                alt=""
                sizes="(max-width: 640px) 140vw, (max-width: 1100px) 65vw, 540px"
                eager
              />
              <span className="tag">{c.hero.tag2}</span>
              <h3>{c.hero.title3}</h3>
              <p>{c.hero.text2}</p>
              <div>
                <div className="amt">
                  <span className="mo">{c.hero.monthly3}</span>
                  <span className="yr">{c.hero.yearly3}</span>
                  <small>
                    <span className="mo">{c.hero.monthly4}</span>
                    <span className="yr">{c.hero.yearly4}</span>
                  </small>
                </div>
                <small className="su">{c.hero.setup2}</small>
              </div>
              <SiteLink className="btn b1" to="demo">
                {c.hero.button4}
              </SiteLink>
            </div>
            <ul>
              {c.hero.list2.map((item, i) => (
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
                name={c.hero.photo4}
                alt=""
                sizes="(max-width: 640px) 140vw, (max-width: 1100px) 65vw, 540px"
                style={{ transform: "scaleX(-1)" }}
                eager
              />
              <h3>{c.hero.title4}</h3>
              <p>{c.hero.text3}</p>
              <div>
                <div className="amt">
                  <span className="mo">{c.hero.monthly5}</span>
                  <span className="yr">{c.hero.yearly5}</span>
                  <small>
                    <span className="mo">{c.hero.monthly6}</span>
                    <span className="yr">{c.hero.yearly6}</span>
                  </small>
                </div>
                <small className="su">{c.hero.setup3}</small>
              </div>
              <SiteLink className="btn b2" to="demo">
                {c.hero.button5}
              </SiteLink>
            </div>
            <ul>
              {c.hero.list3.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <div className="evr">
          <b>{c.hero.label2}</b>
          <ul>
            {c.hero.list4.map((item, i) => (
              <li key={i}>
                <Icon name={item.icon} />
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Fit({ bill }: { bill: Billing }) {
  const fit = useFit();
  return (
    <section className="sec" id="fit">
      <div className="wrap">
        <div className="callme tryb fitb">
          <div className="t">
            <span className="tag">
              <span className="chip mint">
                <Icon name="hand-pointing" />
              </span>
              {c.fit.tag}
            </span>
            <h2>{lines(c.fit.title)}</h2>
            <div className="fq">
              {c.fit.items.map((item, i) => (
                <div key={i} role="group" aria-label={item.aria}>
                  <p>
                    <Icon name={item.icon} />
                    {item.text}
                  </p>
                  <div>
                    <button type="button" aria-pressed={fit.is(i, 0)} onClick={fit.pick(i, 0)}>
                      {item.button}
                    </button>
                    <button type="button" aria-pressed={fit.is(i, 1)} onClick={fit.pick(i, 1)}>
                      {item.button2}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={cx("out prc", bill.className)}>
            {c.fit.items2.map((item, i) => (
              <div key={i} className={cx("fcd", fit.show(i))}>
                <span className="tag">
                  <span className="chip mint">
                    <Icon name="check-circle" />
                  </span>
                  {c.fit.tag2}
                </span>
                <div className="tph">
                  <h3>{item.title}</h3>
                  <p>
                    <b>
                      <span className="mo">{item.monthly}</span>
                      <span className="yr">{item.yearly}</span>
                    </b>
                    {c.fit.text}
                  </p>
                </div>
                <p>{item.text}</p>
                <ul className="fr">
                  {item.list.map((sub, j) => (
                    <li key={j}>
                      <span className={cx("chip", sub.tone)}>
                        <Icon name={sub.icon} />
                      </span>
                      {sub.text}
                    </li>
                  ))}
                </ul>
                <SiteLink className="btn b1" to="demo">
                  {item.button}
                </SiteLink>
                <small>{c.fit.note}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Compare({ bill }: { bill: Billing }) {
  return (
    <section className="sec cmp" id="compare">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="list-checks" />
            </span>
            {c.compare.tag}
          </span>
          <h2>{c.compare.title}</h2>
        </div>
        <div className={cx("tblw prc", bill.className)}>
          <table className="tbl ptb">
            <thead>
              <tr>
                <th scope="col">{c.compare.head}</th>
                {c.compare.cells.map((item, i) => (
                  <th key={i} scope="col" className={item.kind}>
                    {item.head}
                    <small>
                      <span className="mo">{item.monthly}</span>
                      <span className="yr">{item.yearly}</span>
                      {c.compare.note}
                    </small>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="gh">
                <th scope="colgroup">{c.compare.head2}</th>
                {c.compare.cells2.map((item, i) => (
                  <td key={i} className={item.kind} />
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
                  {c.compare.cells3.map((sub, j) => (
                    <td key={j} className={sub.kind}>
                      <Tick yes={true} label={c.compare.label} />
                    </td>
                  ))}
                </tr>
              ))}
              {c.compare.rows2.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <span>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  </th>
                  <td>
                    <Tick yes={false} quiet label={c.compare.label2} />
                  </td>
                  <td className="us">
                    <Tick yes={true} label={c.compare.label3} />
                  </td>
                  <td>
                    <Tick yes={true} label={c.compare.label4} />
                  </td>
                </tr>
              ))}
            </tbody>
            <tbody>
              <tr className="gh">
                <th scope="colgroup">{c.compare.head3}</th>
                {c.compare.cells4.map((item, i) => (
                  <td key={i} className={item.kind} />
                ))}
              </tr>
              {c.compare.rows3.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <span>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  </th>
                  {c.compare.cells5.map((sub, j) => (
                    <td key={j} className={sub.kind}>
                      <Tick yes={true} label={c.compare.label5} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tbody>
              <tr className="gh">
                <th scope="colgroup">{c.compare.head4}</th>
                {c.compare.cells6.map((item, i) => (
                  <td key={i} className={item.kind} />
                ))}
              </tr>
              {c.compare.rows4.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <span>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  </th>
                  {item.cells.map((sub, j) => (
                    <td key={j} className={sub.kind}>
                      <Tick yes={false} quiet label={c.compare.label6} />
                    </td>
                  ))}
                  {item.cells2.map((sub, j) => (
                    <td key={j} className={sub.kind}>
                      <Tick yes={true} label={c.compare.label7} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tbody>
              <tr className="gh">
                <th scope="colgroup">{c.compare.head5}</th>
                {c.compare.cells7.map((item, i) => (
                  <td key={i} className={item.kind} />
                ))}
              </tr>
              {c.compare.rows5.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <span>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  </th>
                  {item.cells.map((sub, j) => (
                    <td key={j} className={sub.kind}>
                      <em>{sub.mark}</em>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tbody>
              <tr className="gh">
                <th scope="colgroup">{c.compare.head6}</th>
                {c.compare.cells8.map((item, i) => (
                  <td key={i} className={item.kind} />
                ))}
              </tr>
              {c.compare.rows6.map((item, i) => (
                <tr key={i}>
                  <th scope="row">
                    <span>
                      <Icon name={item.icon} />
                      {item.text}
                    </span>
                  </th>
                  {c.compare.cells9.map((sub, j) => (
                    <td key={j} className={sub.kind}>
                      <Tick yes={true} label={c.compare.label8} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Bill() {
  const extra = usePick();
  return (
    <section className="sec" id="bill">
      <div className="wrap">
        <div className="two mt">
          <h2>{lines(c.bill.title)}</h2>
          <p className="lead">{c.bill.lead}</p>
        </div>
        <div className="blg">
          <div className="mtr">
            <header>
              <b>{c.bill.label}</b>
              <small>{c.bill.note}</small>
            </header>
            {c.bill.items.map((item, i) => (
              <div key={i} className="m0">
                <p>
                  <Icon name={item.icon} />
                  {item.text[0]}
                  <b>{item.text[1]}</b>
                </p>
                <div className={cx("pg8", item.kind)}>
                  <i style={{ width: item.width }} />
                  <u />
                </div>
              </div>
            ))}
            <p className="mk0">
              <i />
              {c.bill.text}
            </p>
            <ul className="mini">
              {c.bill.mini.map((item, i) => (
                <li key={i}>
                  <Icon name="check-circle-f" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bll">
            <div className="tq">
              {c.bill.buttons.map((item, i) => (
                <button key={i} type="button" aria-pressed={extra.is(i)} onClick={extra.pick(i)}>
                  {item}
                </button>
              ))}
            </div>
            {c.bill.items2.map((item, i) => (
              <div key={i} className={cx("ppr", extra.show(i))}>
                <header>
                  <Logo kind="logo" alt={site.brand.name} />
                  <span>
                    <b>{item.label}</b>
                    <small>{c.bill.note2}</small>
                  </span>
                </header>
                <ul>
                  {item.list.map((sub, j) => (
                    <li key={j}>
                      <span>
                        {sub.text}
                        <small>{sub.note}</small>
                      </span>
                      <b>{sub.label}</b>
                    </li>
                  ))}
                </ul>
                <footer>
                  <span>{c.bill.text2}</span>
                  <b>{item.label2}</b>
                </footer>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Setup() {
  return (
    <section className="sec" id="setup" style={{ paddingTop: 0 }}>
      <div className="wrap bossg sug">
        <div className="bpic">
          <Photo
            name={c.setup.photo}
            alt={c.setup.alt}
            sizes="(max-width: 640px) 220vw, (max-width: 1100px) 100vw, 960px"
            style={{ objectPosition: "36% 40%" }}
          />
          <div className="ntf">
            <p className="r">
              <span className="chip mint">
                <Icon name="file-text" />
              </span>
              <span>
                <b>{c.setup.text[0]}</b>
                <small>{c.setup.text[1]}</small>
              </span>
            </p>
            <p>{c.setup.text2}</p>
          </div>
        </div>
        <div className="l">
          <span className="tag">
            <span className="chip peach">
              <Icon name="wrench" />
            </span>
            {c.setup.tag}
          </span>
          <h2>{lines(c.setup.title)}</h2>
          <p className="lead">{c.setup.lead}</p>
          <ul className="sul">
            {c.setup.list.map((item, i) => (
              <li key={i}>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                {item.text}
              </li>
            ))}
          </ul>
          <SiteLink className="btn b2" to="howItWorks">
            {c.setup.button}
            <Icon name="arrow-right-b" />
          </SiteLink>
        </div>
      </div>
    </section>
  );
}

function Today() {
  const calc = useToolBill();
  return (
    <section className="sec" id="today" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="calc">
          <form onSubmit={stop}>
            <h3>{c.today.title}</h3>
            <Range label={c.today.label} {...calc.row(0)} />
            <Range label={c.today.label2} {...calc.row(1)} />
            <Range label={c.today.label3} {...calc.row(2)} />
            <Range label={c.today.label4} {...calc.row(3)} />
            <Range label={c.today.label5} {...calc.row(4)} />
          </form>
          <div className="res">
            <p>{c.today.text}</p>
            <div className="big1">{calc.big}</div>
            <p>
              {c.today.text2}
              <span>{calc.line}</span>
            </p>
            <small>{c.today.note}</small>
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
        <ul className="qt9">
          {c.phone.list.map((item, i) => (
            <li key={i}>
              <span>{item.text}</span>
              <b>{item.label}</b>
            </li>
          ))}
        </ul>
        <p className="acc1">
          <Icon name="check-b" />
          {c.phone.text}
        </p>
      </div>
    </div>
  );
}
