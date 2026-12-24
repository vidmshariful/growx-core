import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { Clip, PlayToggle } from "@/components/Controls";
import { about as c } from "@/content/pages/about";
import { useClip, usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import "@/styles/pages/about.css";

export function AboutPage() {
  return (
    <>
      <Hero />
      <Story />
      <Letter />
      <Rules />
      <Never />
      <Facts />
      <DemoCta c={c.demo}>
        <Phone />
      </DemoCta>
    </>
  );
}

function Hero() {
  return (
    <section className="hero mhero ab-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 385vw, (max-width: 1100px) 185vw, 1440px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="mh">
          <div>
            <span className="tag">
              <span className="chip mint">
                <Icon name="storefront" />
              </span>
              {c.hero.tag}
            </span>
            <h1>{c.hero.title}</h1>
          </div>
          <div className="mh2">
            <p className="lead">{c.hero.lead}</p>
            <div className="acts">
              <SiteLink className="btn b1" to="demo">
                {c.hero.button}
              </SiteLink>
              <a className="btn b2" href="#letter">
                <Icon name="envelope-open" />
                {c.hero.button2}
              </a>
            </div>
          </div>
        </div>
        <ul className="ab-day">
          {c.hero.list.map((item, i) => (
            <li key={i}>
              <Photo
                name={item.photo}
                alt=""
                sizes="(max-width: 640px) 100vw, (max-width: 1100px) 60vw, 680px"
                style={{ objectPosition: item.pos }}
                eager
              />
              <p>
                <time>{item.text[0]}</time>
                <b>{item.text[1]}</b>
              </p>
            </li>
          ))}
        </ul>
        <p className="ab-cap">{c.hero.text}</p>
      </div>
    </section>
  );
}

function Story() {
  const side = usePick();
  return (
    <section className="sec" id="story" style={{ paddingTop: "clamp(70px,7vw,104px)" }}>
      <div className="wrap">
        <div className="two mt">
          <h2>{lines(c.story.title)}</h2>
          <p className="lead">{c.story.lead}</p>
        </div>
        <div className="ab-ch">
          <header>
            <p>{c.story.text}</p>
            <div className="swi">
              <button type="button" aria-pressed={side.is(0)} onClick={side.pick(0)}>
                {c.story.button}
              </button>
              <button type="button" aria-pressed={side.is(1)} onClick={side.pick(1)}>
                {c.story.button2}
              </button>
            </div>
          </header>
          {c.story.items.map((item, i) => (
            <div key={i} className={side.show(i)}>
              <ol className={cx("ab-six", item.kind)}>
                {item.list.map((sub, j) => (
                  <li key={j}>
                    <div>
                      <i style={{ height: sub.height }} />
                    </div>
                    <time>{sub.time}</time>
                    <b>{sub.label}</b>
                    <small>{sub.note}</small>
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

function Letter() {
  const clip = useClip();
  return (
    <section className="sec does ab-ls" id="letter">
      <div className="wrap ab-let">
        <div className="ab-clip">
          <Clip name="v-carpenter" videoRef={clip.ref} />
          <PlayToggle className="pp" player={clip} pause={c.letter.pause} play={c.letter.play} />
          <p>
            {c.letter.text[0]}
            <br />
            {c.letter.text[1]}
          </p>
        </div>
        <div className="ab-pap">
          <h2>{c.letter.title}</h2>
          {c.letter.items.map((item, i) => (
            <p key={i}>{item}</p>
          ))}
          <footer>
            <span className="ab-mono" aria-hidden="true">
              {c.letter.text2}
            </span>
            <span>
              <b>{c.letter.label}</b>
              <small>{c.letter.note}</small>
            </span>
          </footer>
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
            <span className="chip mint">
              <Icon name="seal-check" />
            </span>
            {c.rules.tag}
          </span>
          <h2>{c.rules.title}</h2>
        </div>
        <ul className="ab-ru">
          <li>
            <div>
              <h3>{c.rules.title2}</h3>
              <p>{c.rules.text}</p>
            </div>
            <div className="ab-ev">
              <ul className="ab-ct">
                {c.rules.list.map((item, i) => (
                  <li key={i}>
                    <span className={cx("chip", item.tone)}>
                      <Icon name={item.icon} />
                    </span>
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </li>
                ))}
              </ul>
            </div>
          </li>
          <li>
            <div>
              <h3>{c.rules.title3}</h3>
              <p>{c.rules.text2}</p>
            </div>
            <div className="ab-ev">
              <p className="bub">{c.rules.text3}</p>
              <p className="bub me">{c.rules.text4}</p>
            </div>
          </li>
          <li>
            <div>
              <h3>{c.rules.title4}</h3>
              <p>{c.rules.text5}</p>
            </div>
            <div className="ab-ev">
              {c.rules.items.map((item, i) => (
                <div key={i} className="m0">
                  <p>
                    <Icon name={item.icon} />
                    {item.text[0]}
                    <b>{item.text[1]}</b>
                  </p>
                  <div className="pg8">
                    <i style={{ width: item.width }} />
                  </div>
                </div>
              ))}
            </div>
          </li>
          <li>
            <div>
              <h3>{c.rules.title5}</h3>
              <p>{c.rules.text6}</p>
            </div>
            <div className="ab-ev">
              <p className="r">
                <span className="chip peach">
                  <Icon name="address-book" />
                </span>
                <span>
                  <b>{c.rules.text7[0]}</b>
                  <small>{c.rules.text7[1]}</small>
                </span>
                <span className="ab-dl">
                  <Icon name="arrow-right-b" />
                  {c.rules.text7[2]}
                </span>
              </p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

function Never() {
  return (
    <section className="sec" id="never" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="ab-no">
          <div className="t">
            <span className="tag">
              <span className="chip peach">
                <Icon name="prohibit" />
              </span>
              {c.never.tag}
            </span>
            <h2>{lines(c.never.title)}</h2>
          </div>
          <ul>
            {c.never.list.map((item, i) => (
              <li key={i}>
                <Icon name="x-circle" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  return (
    <section className="sec" id="facts" style={{ padding: "0 0 clamp(64px,7vw,100px)" }}>
      <div className="wrap">
        <ul className="ab-fa">
          {c.facts.list.map((item, i) => (
            <li key={i}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <small>{item.note}</small>
              <b>{item.label}</b>
              <p>{item.text}</p>
            </li>
          ))}
          <li>
            <span className="chip peach">
              <Icon name="envelope-simple" />
            </span>
            <small>{c.facts.note}</small>
            <b>{c.facts.label}</b>
            <p>
              {c.facts.text[0]}
              <SiteLink to="contact">{c.facts.text[1]}</SiteLink>
            </p>
          </li>
        </ul>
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
