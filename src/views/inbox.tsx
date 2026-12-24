import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { AppLogo } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { CallReportScreen } from "@/screens/call-report";
import { ContactHistoryScreen } from "@/screens/contact-history";
import { SavedRepliesScreen } from "@/screens/saved-replies";
import { InboxTeamScreen } from "@/screens/inbox-team";
import { inbox as c } from "@/content/pages/inbox";
import { comments, type Comment } from "@/content/widgets/inbox";
import { focusHere, usePick } from "@/lib/behaviour";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerStory } from "@/sections/OwnerStory";
import { PartJobs } from "@/sections/PartJobs";
import { useAnswer, useChannels } from "./inbox.state";
import "@/styles/platform.css";
import "@/styles/social.css";
import "@/styles/pages/inbox.css";

const screens: Record<string, ComponentType> = {
  "contact-history": ContactHistoryScreen,
  "call-report": CallReportScreen,
  "saved-replies": SavedRepliesScreen,
  "inbox-team": InboxTeamScreen,
};

export function InboxPage() {
  return (
    <div className="crm">
      <Hero />
      <Thread />
      <Numbers />
      <Comments />
      <PartJobs c={c.what} screens={screens} />
      <Small />
      <OwnerStory c={c.story} paddingTop="0" />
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
    <section className="hero phero ix-hero ix-so" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 455vw, (max-width: 1100px) 205vw, 1780px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip mint">
              <Icon name="tray" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#thread">
              <Icon name="clock-counter-clockwise" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <div className="ix-st">
          <ul className="ix-in">
            <li className="a1">
              <span className="chip mint">
                <Icon name="phone-incoming" />
              </span>
              <span>
                <small>{c.hero.note}</small>
                <b>{c.hero.label}</b>
                <i>{c.hero.mark}</i>
              </span>
              <time>{c.hero.time}</time>
            </li>
            <li className="a2">
              <span className="chip sky">
                <Icon name="chat-text" />
              </span>
              <span>
                <small>{c.hero.note2}</small>
                <b>{c.hero.label2}</b>
                <i>{c.hero.mark2}</i>
              </span>
              <time>{c.hero.time2}</time>
            </li>
            <li className="a3">
              <span className="chip peach">
                <Icon name="chat-circle-dots" />
              </span>
              <span>
                <small>{c.hero.note3}</small>
                <b>{c.hero.label3}</b>
                <i>{c.hero.mark3}</i>
              </span>
              <time>{c.hero.time3}</time>
            </li>
            <li className="a4">
              <span className="chip butter">
                <Icon name="envelope-simple" />
              </span>
              <span>
                <small>{c.hero.note4}</small>
                <b>{c.hero.label4}</b>
                <i>{c.hero.mark4}</i>
              </span>
              <time>{c.hero.time4}</time>
            </li>
            {c.hero.social.map((item) => (
              <li key={item.kind} className={item.kind}>
                <span className="chip so-lg">
                  <AppLogo name={item.logo} alt="" />
                </span>
                <span>
                  <small>{item.note}</small>
                  <b>{item.label}</b>
                  <i>{item.mark}</i>
                </span>
                <time>{item.time}</time>
              </li>
            ))}
          </ul>
          <div className="bezel">
            <div className="scale">
              <InboxTeamScreen />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Thread() {
  const filter = useChannels();
  return (
    <section className="sec does" id="thread">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.thread.title)}</h2>
          <p className="lead">{c.thread.lead}</p>
        </div>
        <div className="ix-th">
          <aside>
            <div className="ix-id">
              <Photo name={c.thread.photo} alt="" sizes="96px" className="face" />
              <h3>{c.thread.title2}</h3>
              <p>{c.thread.text}</p>
            </div>
            <dl>
              {c.thread.items.map((item, i) => (
                <div key={i}>
                  <dt>{item.term}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
            <div className="ix-fl" role="group" aria-label={c.thread.aria}>
              <button type="button" aria-pressed={filter.is("all")} onClick={filter.pick("all")}>
                <Icon name="stack" />
                {c.thread.button}
              </button>
              <button type="button" aria-pressed={filter.is("chat")} onClick={filter.pick("chat")}>
                <Icon name="chat-circle-dots" />
                {c.thread.button2}
              </button>
              <button type="button" aria-pressed={filter.is("call")} onClick={filter.pick("call")}>
                <Icon name="phone-call" />
                {c.thread.button3}
              </button>
              <button type="button" aria-pressed={filter.is("text")} onClick={filter.pick("text")}>
                <Icon name="chat-text" />
                {c.thread.button4}
              </button>
              <button type="button" aria-pressed={filter.is("mail")} onClick={filter.pick("mail")}>
                <Icon name="envelope-simple" />
                {c.thread.button5}
              </button>
              <button type="button" aria-pressed={filter.is("note")} onClick={filter.pick("note")}>
                <Icon name="note-pencil" />
                {c.thread.button6}
              </button>
            </div>
          </aside>
          <ol className="ix-ms">
            <li className="mo">
              <span>{c.thread.text2}</span>
            </li>
            {c.thread.list.map((item, i) => (
              <li key={i} className={cx(item.kind, filter.dim("chat"))}>
                <span className="chip peach">
                  <Icon name="chat-circle-dots" />
                </span>
                <div>
                  <p>{item.text}</p>
                  <small>{item.note}</small>
                </div>
              </li>
            ))}
            <li className={cx("in", filter.dim("call"))}>
              <span className="chip mint">
                <Icon name="phone-call" />
              </span>
              <div>
                <p>{c.thread.text3}</p>
                <small>{c.thread.note}</small>
              </div>
            </li>
            <li className="mo">
              <span>{c.thread.text4}</span>
            </li>
            <li className={cx("no", filter.dim("note"))}>
              <span className="chip grey">
                <Icon name="note-pencil" />
              </span>
              <div>
                <p>{c.thread.text5}</p>
                <small>{c.thread.note2}</small>
              </div>
            </li>
            <li className={cx("me", filter.dim("text"))}>
              <span className="chip sky">
                <Icon name="chat-text" />
              </span>
              <div>
                <p>{c.thread.text6}</p>
                <small>{c.thread.note3}</small>
              </div>
            </li>
            <li className="mo">
              <span>{c.thread.text7}</span>
            </li>
            {c.thread.list2.map((item, i) => (
              <li key={i} className={cx(item.kind, filter.dim("mail"))}>
                <span className="chip butter">
                  <Icon name="envelope-simple" />
                </span>
                <div>
                  <p>{item.text}</p>
                  <small>{item.note}</small>
                </div>
              </li>
            ))}
            <li className="mo">
              <span>{c.thread.text8}</span>
            </li>
            {c.thread.list3.map((item, i) => (
              <li key={i} className={cx(item.kind, filter.dim("text"))}>
                <span className="chip sky">
                  <Icon name="chat-text" />
                </span>
                <div>
                  <p>{item.text}</p>
                  <small>{item.note}</small>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  return (
    <section className="sec" id="numbers">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip peach">
              <Icon name="phone-list" />
            </span>
            {c.numbers.tag}
          </span>
          <h2>{lines(c.numbers.title)}</h2>
          <p className="lead">{c.numbers.lead}</p>
        </div>
        <div className="ix-nu">
          <figure className="n1">
            <Photo
              name={c.numbers.photo}
              alt=""
              sizes="(max-width: 640px) 95vw, (max-width: 1100px) 95vw, 480px"
              style={{ objectPosition: "50% 62%" }}
            />
            <span className="nm">
              <Icon name="phone-call" />
              {c.numbers.text}
            </span>
            <figcaption>
              <b>{c.numbers.label}</b>
              <span>
                <i style={{ width: "39%" }} />
              </span>
              <em>{c.numbers.mark}</em>
            </figcaption>
          </figure>
          <figure className="n2">
            <Photo
              name={c.numbers.photo2}
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 65vw, 500px"
              style={{ objectPosition: "50% 40%" }}
            />
            <span className="nm">
              <Icon name="phone-call" />
              {c.numbers.text2}
            </span>
            <figcaption>
              <b>{c.numbers.label2}</b>
              <span>
                <i style={{ width: "19%" }} />
              </span>
              <em>{c.numbers.mark2}</em>
            </figcaption>
          </figure>
          <figure className="n3">
            <Photo
              name={c.numbers.photo3}
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 65vw, 500px"
              style={{ objectPosition: "50% 30%" }}
            />
            <span className="nm">
              <Icon name="phone-call" />
              {c.numbers.text3}
            </span>
            <figcaption>
              <b>{c.numbers.label3}</b>
              <span>
                <i style={{ width: "77%" }} />
              </span>
              <em>{c.numbers.mark3}</em>
            </figcaption>
          </figure>
          <div className="ix-fly">
            <div className="pg">
              <small>{c.numbers.note}</small>
              <b>
                {c.numbers.label4}
                <br />
                {c.numbers.label5}
              </b>
              <span>{c.numbers.text4}</span>
            </div>
            <p>
              <b>{c.numbers.text5[0]}</b>
              {c.numbers.text5[1]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Three posts, one per channel. Answer in public, then in private, and the question becomes a visit. */
function Comments() {
  const { is, show, pick } = usePick();
  return (
    <section className="sec does" id="comments">
      <div className="wrap">
        <div className="two">
          <h2>{lines(c.comments.title)}</h2>
          <p className="lead">{c.comments.lead}</p>
        </div>
        <div className="picks so-nt" role="group" aria-label={c.comments.aria}>
          {comments.map((item, i) => (
            <button key={i} type="button" aria-pressed={is(i)} onClick={pick(i)}>
              <AppLogo name={item.logo} alt="" />
              {item.channel}
            </button>
          ))}
        </div>
        {comments.map((item, i) => (
          <Post key={i} item={item} n={i} className={cx("so-cm", show(i))} />
        ))}
        <p className="so-fn">
          <Icon name="info" />
          {c.comments.note}
        </p>
      </div>
    </section>
  );
}

function Post({ item, n, className }: { item: Comment; n: number; className: string | undefined }) {
  const answer = useAnswer(Boolean(item.message));
  return (
    <div className={className}>
      <figure className={cx("post", `net${n}`)}>
        <header>
          <span className="av">{item.letter}</span>
          <span>
            <b>{item.business}</b>
            <small>{item.when}</small>
          </span>
          <AppLogo name={item.logo} alt={item.channel} />
        </header>
        <div className="im">
          <Photo
            name={item.photo}
            alt={item.post}
            sizes="(max-width: 960px) 100vw, 430px"
            style={{ objectPosition: item.pos }}
          />
          {item.video && (
            <span className="vp">
              <Icon name="play-f" />
            </span>
          )}
        </div>
        <figcaption>{item.post}</figcaption>
        <ul>
          <li>
            <Photo name={item.face} alt="" sizes="32px" className="face" />
            <p>
              <b>{item.who}</b>
              {item.comment}
            </p>
          </li>
          {answer.inPublic ? (
            <li className="re in">
              <span className="av">{item.letter}</span>
              <p>
                <b>{item.business}</b>
                {item.answer}
              </p>
            </li>
          ) : (
            <li className="em">{c.comments.empty}</li>
          )}
        </ul>
      </figure>
      <div className="ib">
        <header>
          <Photo name={item.face} alt="" sizes="46px" className="face" />
          <span>
            <b>{item.who}</b>
            <small>
              {item.channel}
              {c.comments.from}
            </small>
          </span>
          <span className="chip so-lg">
            <AppLogo name={item.logo} alt="" />
          </span>
        </header>
        <div className="th" aria-live="polite">
          <p className="bub">{item.comment}</p>
          {answer.inPublic && (
            <p className="bub me in" tabIndex={-1} ref={focusHere}>
              <small>{c.comments.public}</small>
              {item.answer}
            </p>
          )}
          {answer.inPrivate && (
            <>
              <p className="bub me pv in">
                <small>{c.comments.private}</small>
                {item.message}
              </p>
              <p className="bub in">{item.reply}</p>
            </>
          )}
          {answer.done && (
            <p className="ok3 in">
              <Icon name={item.message ? "calendar-check" : "check-circle"} />
              {item.result}
            </p>
          )}
        </div>
        <footer>
          {!answer.inPublic && (
            <button type="button" className="btn b1 bs" onClick={answer.goPublic}>
              {c.comments.button}
            </button>
          )}
          {item.message && !answer.inPrivate && (
            <button type="button" className="btn b2 bs" onClick={answer.goPrivate}>
              {c.comments.button2}
            </button>
          )}
          {answer.inPublic && answer.done && (
            <button type="button" className="so-re" ref={focusHere} onClick={answer.reset}>
              <Icon name="arrow-counter-clockwise" />
              {c.comments.again}
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}

function Small() {
  return (
    <section className="sec" id="small">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip sky">
              <Icon name="users-three" />
            </span>
            {c.small.tag}
          </span>
          <h2>{lines(c.small.title)}</h2>
          <p className="lead">{c.small.lead}</p>
        </div>
        <div className="cx-3">
          <article>
            <div className="pc sky">
              <div className="mu">
                <p className="tp">
                  <Icon name="user-plus" />
                  {c.small.text}
                </p>
                <p className="op on">
                  <Photo name={c.small.photo} alt="" sizes="34px" className="face" />
                  {c.small.text2}
                  <Icon name="check-b" />
                </p>
                <p className="op">
                  <Photo name={c.small.photo2} alt="" sizes="34px" className="face" />
                  {c.small.text3}
                </p>
                <p className="op">
                  <Photo name={c.small.photo3} alt="" sizes="34px" className="face" />
                  {c.small.text4}
                </p>
              </div>
            </div>
            <h3>{c.small.title2}</h3>
            <p className="mut">{c.small.text5}</p>
          </article>
          <article>
            <div className="pc butter">
              <div className="mu">
                <p className="nt">
                  <Icon name="note-pencil" />
                  <span>
                    <b>{c.small.text6[0]}</b>
                    {c.small.text6[1]}
                  </span>
                </p>
                <p className="bub me">{c.small.text7}</p>
              </div>
            </div>
            <h3>{c.small.title3}</h3>
            <p className="mut">{c.small.text8}</p>
          </article>
          <article>
            <div className="pc mint">
              <div className="mu">
                <p className="tp">
                  <Icon name="lightning" />
                  {c.small.text9}
                </p>
                {c.small.items.map((item, i) => (
                  <p key={i} className={cx("op", item.kind)}>
                    {item.text[0]}
                    <em>{item.text[1]}</em>
                  </p>
                ))}
              </div>
            </div>
            <h3>{c.small.title4}</h3>
            <p className="mut">{c.small.text10}</p>
          </article>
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
              <Icon name={item.icon} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
