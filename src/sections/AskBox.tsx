import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { askBox as s } from "@/content/shared";
import { focusHere, type Ask } from "@/lib/behaviour";
import { cx } from "@/lib/ui";
import "@/styles/ask.css";

/** What you type in. A picture of it: the questions beside it are what you press. */
export function AskBar({ ask, small }: { ask: Ask; small?: boolean }) {
  return (
    <div className={cx("ak-bar", small && "sm")}>
      <span className="sp">
        <Icon name="sparkle-f" />
      </span>
      <span className="ak-qs">
        {s.items.map((item, i) => (
          <span key={i} className={cx("ak-q", ask.line(i))}>
            {item.question}
          </span>
        ))}
      </span>
      <span className="mic">
        <Icon name="microphone" />
      </span>
      <span className="go">
        <Icon name="arrow-up-b" />
      </span>
    </div>
  );
}

/** What comes back: the thing itself, and a button that waits for your yes. */
export function AskAnswers({ ask }: { ask: Ask }) {
  return (
    <div className="ak-st">
      {s.items.map((item, i) => (
        <article key={i} className={cx("ak-an", ask.answer(i))}>
          <div className="ak-tx">
            <p className="ak-src">
              <Icon name={item.icon} />
              {item.from}
            </p>
            <p className="ak-say">{item.answer}</p>
            <p className="ak-more">{item.more}</p>
            {ask.said(i) ? (
              <p className="ak-dn" tabIndex={-1} ref={focusHere}>
                <Icon name="check-circle-f" />
                {item.done}
              </p>
            ) : (
              <button type="button" className="btn b1 bs" onClick={ask.say}>
                {item.button}
              </button>
            )}
          </div>
          <div className="ak-vz">{pictures[item.shows]}</div>
        </article>
      ))}
      <div className={cx("ak-ld", ask.looking)} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

const pictures: Record<string, ReactNode> = {
  chart: (
    <div className="ak-bars" role="img" aria-label={s.chart.aria}>
      {s.chart.bars.map((bar, i) => (
        <span key={i} className={bar.mark && "on"}>
          <em>{bar.mark}</em>
          <i style={{ height: bar.height }} />
          <u>{bar.label}</u>
        </span>
      ))}
    </div>
  ),
  list: (
    <ul className="ak-owe">
      {s.list.map((item, i) => (
        <li key={i}>
          <Photo name={item.photo} alt="" sizes="48px" className="face" />
          <span>
            <b>{item.label}</b>
            <small>{item.note}</small>
          </span>
          <strong>{item.mark}</strong>
        </li>
      ))}
    </ul>
  ),
  day: (
    <div className="ak-day">
      <header>
        <b>{s.day.title}</b>
        <small>{s.day.note}</small>
      </header>
      <ul>
        {s.day.times.map((item, i) => (
          <li key={i} className={item.kind}>
            <time>{item.time}</time>
            <span>{item.text}</span>
            {item.kind?.includes("pk") && <Icon name="check-b" />}
          </li>
        ))}
      </ul>
    </div>
  ),
  text: (
    <div className="ak-sms">
      <header>
        <span className="chip sky">
          <Icon name="chat-circle-dots" />
        </span>
        <span>
          <b>{s.text.label}</b>
          <small>{s.text.note}</small>
        </span>
      </header>
      <p className="bub">{s.text.text}</p>
    </div>
  ),
};
