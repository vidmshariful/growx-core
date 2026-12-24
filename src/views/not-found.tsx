import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { Logo } from "@/components/Logo";
import { SiteLink } from "@/components/SiteLink";
import { notFound as c } from "@/content/pages/not-found";
import { usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import "@/styles/pages/not-found.css";

export function NotFoundPage() {
  return (
    <>
      {/* This page has no address of its own, so it brings its own title. */}
      <title>{c.seo}</title>
      <meta name="robots" content="noindex" />
      <Hero />
      <Doors />
    </>
  );
}

function Hero() {
  const guess = usePick(-1);
  return (
    <section className="nf" id="top">
      <div className="nf-bg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 465vw, (max-width: 1100px) 220vw, 1440px"
          eager
        />
      </div>
      <div className="wrap nf-w">
        <div className="copy">
          <p className="nf-n">{c.hero.text}</p>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b2" to="home">
              {c.hero.button}
            </SiteLink>
          </div>
        </div>
        <div className="nf-c">
          <header>
            <span className="hub">
              <Logo kind="mark" alt="" />
            </span>
            <span>
              <b>{c.hero.label}</b>
              <small>{c.hero.note}</small>
            </span>
          </header>
          <div className="nf-m">
            <p className="bub">{c.hero.text2}</p>
            <p className="bub">{c.hero.text3}</p>
            {c.hero.items.map((item, i) => (
              <div key={i} className={cx("nf-a", guess.show(i))}>
                <p className="bub me">{item.text}</p>
                <p className="bub">{item.text2}</p>
                <SiteLink to={item.to}>
                  <span className={cx("chip", item.tone)}>
                    <Icon name={item.icon} />
                  </span>
                  <b>{item.label}</b>
                  <Icon name="arrow-right-b" />
                </SiteLink>
              </div>
            ))}
          </div>
          <div className="nf-q">
            {c.hero.buttons.map((item, i) => (
              <button key={i} type="button" aria-pressed={guess.is(i)} onClick={guess.pick(i)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Doors() {
  return (
    <section className="sec" id="doors">
      <div className="wrap">
        <h2 className="nf-h">{c.doors.title}</h2>
        <ul className="nf-d">
          {c.doors.list.map((item, i) => (
            <li key={i}>
              <SiteLink to={item.to}>
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="(max-width: 640px) 65vw, (max-width: 1100px) 50vw, 360px"
                  style={{ objectPosition: item.pos }}
                />
                <span>
                  <h3>{item.title}</h3>
                  <small>{item.note}</small>
                </span>
                <Icon name="arrow-right-b" />
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
