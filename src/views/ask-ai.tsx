import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { PlayToggle } from "@/components/Controls";
import { askAi as c } from "@/content/pages/ask-ai";
import { askBox } from "@/content/shared";
import { focusHere, useAsk, usePick } from "@/lib/behaviour";
import { isOn } from "@/lib/modules";
import { cx, lines, times } from "@/lib/ui";
import { AskAnswers, AskBar } from "@/sections/AskBox";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerClip } from "@/sections/OwnerClip";
import { useSteps } from "./ask-ai.state";
import "@/styles/roles.css";
import "@/styles/platform.css";
import "@/styles/pages/ask-ai.css";

export function AskAiPage() {
  return (
    <div className="crm">
      <Hero />
      <Who />
      <Yes />
      <Rules />
      <Voice />
      <Questions />
      <Small />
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
  const { box, ...ask } = useAsk(askBox.items.length, askBox.start);
  return (
    <section className="hero ak-top" id="top">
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
              <Icon name="sparkle" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.lead}</p>
        </div>
        <div className="ak-hero" ref={box}>
          <AskBar ask={ask} />
          <div className="picks ak-pk">
            {askBox.items.map((item, i) => (
              <button key={i} type="button" aria-pressed={ask.is(i)} onClick={ask.pick(i)}>
                {item.question}
              </button>
            ))}
            <PlayToggle className="pz" player={ask} play={askBox.play} pause={askBox.pause} />
          </div>
          <div className="bezel ak-bz">
            <AskAnswers ask={ask} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Who() {
  return (
    <section className="sec" id="who" style={{ paddingTop: "clamp(24px, 3vw, 44px)" }}>
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.who.title)}</h2>
          <p className="lead">{c.who.lead}</p>
        </div>
        <div className="ak-w">
          <article className="a">
            <div className="ppl">
              {c.who.faces.map((face) => (
                <Photo key={face} name={face} alt="" sizes="60px" className="face" />
              ))}
              <span>{c.who.text}</span>
            </div>
            <div className="ln" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <ul>
              {c.who.team
                .filter((item) => isOn(item.to))
                .map((item) => (
                  <li key={item.to}>
                    <SiteLink to={item.to}>
                      <span className={cx("chip", item.tone)}>
                        <Icon name={item.icon} />
                      </span>
                      <b>{item.label}</b>
                    </SiteLink>
                  </li>
                ))}
            </ul>
          </article>
          <article className="b">
            <div className="me">
              <Photo name={c.who.you.photo} alt="" sizes="56px" className="face" />
              <span>
                <b>{c.who.you.label}</b>
                <small>{c.who.you.note}</small>
              </span>
            </div>
            <div className="tk">
              {c.who.chat.map((item, i) => (
                <p key={i} className={cx("bub", item.kind)}>
                  {item.text}
                </p>
              ))}
            </div>
            <div className="me">
              <span className="chip mint">
                <Icon name="sparkle" />
              </span>
              <span>
                <b>{c.who.it.label}</b>
                <small>{c.who.it.note}</small>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function Yes() {
  const steps = useSteps(c.yes.steps.length);
  return (
    <section className="sec does" id="yes">
      <div className="wrap ak-3">
        <div className="l">
          <span className="tag">
            <span className="chip mint">
              <Icon name="check-circle" />
            </span>
            {c.yes.tag}
          </span>
          <h2>{lines(c.yes.title)}</h2>
          <blockquote>
            {c.yes.quote.map((part, i) =>
              part.tone ? (
                <mark key={i} className={part.tone}>
                  {part.text}
                </mark>
              ) : (
                part.text
              ),
            )}
          </blockquote>
          <p className="lead">{c.yes.lead}</p>
        </div>
        <div className="ak-card" ref={steps.card}>
          <header>
            <span className="chip mint">
              <Icon name="sparkle" />
            </span>
            <span>
              <b>{steps.title}</b>
              <small>{steps.note}</small>
            </span>
          </header>
          <ul>
            {c.yes.steps.map((item, i) => (
              <li key={i} className={steps.look(i)}>
                <button
                  type="button"
                  aria-pressed={steps.on(i)}
                  aria-disabled={steps.done}
                  onClick={steps.flip(i)}
                >
                  <span className="bx">
                    <Icon name="check-b" />
                  </span>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <strong>{item.mark}</strong>
                </button>
              </li>
            ))}
          </ul>
          {steps.done ? (
            <footer>
              <p className="ak-dn" tabIndex={-1} ref={focusHere}>
                <Icon name="check-circle-f" />
                {steps.result}
              </p>
              <button type="button" className="btn b2 bs" onClick={steps.again}>
                <Icon name="arrow-counter-clockwise" />
                {c.yes.button}
              </button>
            </footer>
          ) : (
            <footer>
              <button
                type="button"
                className="btn b1"
                aria-disabled={steps.none}
                onClick={steps.say}
              >
                {steps.button}
              </button>
              <small>{c.yes.note}</small>
            </footer>
          )}
        </div>
      </div>
    </section>
  );
}

function Rules() {
  return (
    <section className="sec" id="rules">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip butter">
              <Icon name="hand-palm" />
            </span>
            {c.rules.tag}
          </span>
          <h2>{lines(c.rules.title)}</h2>
          <p className="lead">{c.rules.lead}</p>
        </div>
        <div className="ak-r">
          {c.rules.cards.map((card) => (
            <article key={card.kind} className={card.kind}>
              <span className={cx("chip", card.tone)}>
                <Icon name={card.icon} />
              </span>
              <h3>{card.title}</h3>
              <p className="mut">{card.text}</p>
              <ul>
                {card.list.map((item, i) => (
                  <li key={i}>
                    <Icon name={card.mark} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="ak-p">
          <div>
            <h3>{c.rules.title2}</h3>
            <p className="mut">{c.rules.text}</p>
          </div>
          <ul>
            {c.rules.people.map((item, i) => (
              <li key={i}>
                <Photo name={item.photo} alt="" sizes="48px" className="face" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <span className={cx("ok", item.kind)}>{item.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Voice() {
  return (
    <section className="sec" id="voice" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ak-v">
          <Photo
            name={c.voice.photo}
            alt={c.voice.alt}
            sizes="(max-width: 900px) 120vw, 1240px"
            style={{ objectPosition: "30% 40%" }}
          />
          <div className="l">
            <h2>{lines(c.voice.title)}</h2>
            <p>{c.voice.text}</p>
          </div>
          <div className="cd">
            <header>
              <Icon name="microphone" />
              <b>{c.voice.label}</b>
              <span className="wave" aria-hidden="true">
                {times(14, (i) => (
                  <i key={i} />
                ))}
              </span>
            </header>
            <p>{c.voice.quote}</p>
            <ul>
              {c.voice.list.map((item, i) => (
                <li key={i}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                  <span className="ok w">{item.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  const set = usePick();
  return (
    <section className="sec does" id="ask">
      <div className="wrap">
        <div className="rowh">
          <div>
            <span className="tag">
              <span className="chip sky">
                <Icon name="chats-circle" />
              </span>
              {c.ask.tag}
            </span>
            <h2>{lines(c.ask.title)}</h2>
          </div>
          <div className="picks ak-t">
            {c.ask.sets.map((item, i) => (
              <button key={i} type="button" aria-pressed={set.is(i)} onClick={set.pick(i)}>
                <Icon name={item.icon} />
                {item.label}
              </button>
            ))}
          </div>
        </div>
        {c.ask.sets.map((item, i) => (
          <div key={i} className={cx("ak-g", set.show(i))}>
            {item.list.map((one, j) => (
              <article key={j}>
                <h3>{one.question}</h3>
                <p>
                  <Icon name="sparkle-f" />
                  <span>{one.text}</span>
                </p>
              </article>
            ))}
          </div>
        ))}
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
              <Icon name="sparkle" />
            </span>
            {c.small.tag}
          </span>
          <h2>{lines(c.small.title)}</h2>
        </div>
        <div className="cx-3">
          <article>
            <div className="pc sky">
              <div className="ak-wk">
                <p>{c.small.quote}</p>
                <ol>
                  {c.small.dates.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              </div>
            </div>
            <h3>{c.small.title2}</h3>
            <p className="mut">{c.small.text2}</p>
          </article>
          <article>
            <div className="pc">
              <ul className="ak-me">
                {c.small.list.map((item, i) => (
                  <li key={i}>
                    <Icon name="check-b" />
                    <span>{item}</span>
                    <Icon name="x-b" />
                  </li>
                ))}
              </ul>
            </div>
            <h3>{c.small.title3}</h3>
            <p className="mut">{c.small.text3}</p>
          </article>
          <article>
            <div className="pc butter">
              <div className="ak-at">
                <p>
                  {c.small.typed[0]}
                  <b>{c.small.typed[1]}</b>
                  {c.small.typed[2]}
                </p>
                <ul>
                  <li>
                    <Photo name={c.small.photo} alt="" sizes="36px" className="face" />
                    <span>
                      <b>{c.small.label}</b>
                      <small>{c.small.note}</small>
                    </span>
                  </li>
                  {c.small.found.map((item, i) => (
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
            <h3>{c.small.title4}</h3>
            <p className="mut">{c.small.text4}</p>
          </article>
        </div>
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
        <div className="tr" style={{ marginTop: 12 }}>
          {c.phone.chat.map((item, i) => (
            <p key={i} className={cx("bub", item.kind)}>
              {item.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
