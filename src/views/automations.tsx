import { type ComponentType } from "react";
import { Icon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { SiteLink } from "@/components/SiteLink";
import { FollowUpPlanScreen } from "@/screens/follow-up-plan";
import { WorkflowsScreen } from "@/screens/workflows";
import { WorkflowLogScreen } from "@/screens/workflow-log";
import { WorkflowBuilderScreen } from "@/screens/workflow-builder";
import { automations as c } from "@/content/pages/automations";
import { cx, lines } from "@/lib/ui";
import { DemoCta } from "@/sections/DemoCta";
import { Faq } from "@/sections/Faq";
import { NearbyParts } from "@/sections/NearbyParts";
import { OwnerStory } from "@/sections/OwnerStory";
import { PartJobs } from "@/sections/PartJobs";
import { useRule } from "./automations.state";
import "@/styles/platform.css";
import "@/styles/pages/automations.css";

const screens: Record<string, ComponentType> = {
  "follow-up-plan": FollowUpPlanScreen,
  "workflow-builder": WorkflowBuilderScreen,
  "workflow-log": WorkflowLogScreen,
  workflows: WorkflowsScreen,
};

export function AutomationsPage() {
  return (
    <div className="crm">
      <Hero />
      <Build />
      <Night />
      <Ready />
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
  return (
    <section className="hero au-hero" id="top">
      <div className="skybg">
        <Photo
          name={c.hero.photo}
          alt=""
          sizes="(max-width: 640px) 350vw, (max-width: 1100px) 160vw, 1440px"
          eager
        />
      </div>
      <div className="wrap">
        <div className="copy">
          <span className="tag">
            <span className="chip peach">
              <Icon name="lightning" />
            </span>
            {c.hero.tag}
          </span>
          <h1>{lines(c.hero.title)}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="acts">
            <SiteLink className="btn b1" to="demo">
              {c.hero.button}
            </SiteLink>
            <a className="btn b2" href="#build">
              <Icon name="pencil-simple" />
              {c.hero.button2}
            </a>
          </div>
        </div>
        <div className="au-c">
          <svg className="ln" viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true">
            <path
              className="b"
              d="M170 210H440M440 210H660M660 210C740 210 740 95 830 95H1040M660 210C740 210 740 325 830 325H1040"
            />
            <path className="g" d="M170 210H660C740 210 740 95 830 95H1040" />
          </svg>
          {c.hero.items.map((item, i) => (
            <div key={i} className={cx("n", item.kind)}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
            </div>
          ))}
          <i className="lb y">{c.hero.mark}</i>
          <i className="lb x">{c.hero.mark2}</i>
          {c.hero.items2.map((item, i) => (
            <div key={i} className={cx("n", item.kind)}>
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
              <span>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Build() {
  const rule = useRule();
  return (
    <section className="sec" id="build">
      <div className="wrap">
        <div className="head">
          <span className="tag">
            <span className="chip mint">
              <Icon name="pencil-simple" />
            </span>
            {c.build.tag}
          </span>
          <h2>{lines(c.build.title)}</h2>
          <p className="lead">{c.build.lead}</p>
        </div>
        <div className="au-b">
          <p className="se">
            {c.build.text}
            <b>{rule.when}</b>
            {", "}
            <b>{rule.wait}</b> <b>{rule.then}</b>.
          </p>
          <div className="gr">
            <fieldset>
              <legend>{c.build.legend}</legend>
              {c.build.buttons.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={rule.isWhen(i)}
                  onClick={rule.pickWhen(i)}
                >
                  <Icon name={item.icon} />
                  {item.button}
                </button>
              ))}
            </fieldset>
            <fieldset>
              <legend>{c.build.legend2}</legend>
              {c.build.buttons2.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={rule.isWait(i)}
                  onClick={rule.pickWait(i)}
                >
                  {item}
                </button>
              ))}
            </fieldset>
            <fieldset>
              <legend>{c.build.legend3}</legend>
              {c.build.buttons3.map((item, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={rule.isThen(i)}
                  onClick={rule.pickThen(i)}
                >
                  <Icon name={item.icon} />
                  {item.button}
                </button>
              ))}
            </fieldset>
            <div className="pv">
              <p className="tp">{rule.label}</p>
              <div className={rule.show("text")}>
                <small>
                  {c.build.note}
                  {rule.who}
                </small>
                <p className="bub">{rule.message}</p>
              </div>
              <div className={cx(rule.show("email"), "em")}>
                <small>
                  {c.build.note2}
                  {rule.who}
                </small>
                <p>{rule.message}</p>
              </div>
              <div className={cx(rule.show("me"), "me1")}>
                <Icon name="bell-ringing" />
                <p>
                  <b>{c.build.label}</b>
                  {rule.message}
                </p>
              </div>
              <div className={cx(rule.show("task"), "me1")}>
                <Icon name="check-square" />
                <p>
                  <b>{c.build.label2}</b>
                  {rule.message}
                </p>
              </div>
              <p className="st">
                <Icon name="hand-palm" />
                {rule.stop}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Night() {
  return (
    <section className="sec" id="night" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="au-n">
          <Photo
            name={c.night.photo}
            alt=""
            sizes="(max-width: 640px) 450vw, (max-width: 1100px) 165vw, 1200px"
          />
          <div className="hd">
            <h2>{lines(c.night.title)}</h2>
            <p>{c.night.text}</p>
          </div>
          <ol>
            {c.night.list.map((item, i) => (
              <li key={i}>
                <time>{item.time}</time>
                <span className={cx("chip", item.tone)}>
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Ready() {
  return (
    <section className="sec" id="ready">
      <div className="wrap">
        <div className="two">
          <h2>{c.ready.title}</h2>
          <p className="lead">{c.ready.lead}</p>
        </div>
        <ul className="au-r">
          {c.ready.list.map((item, i) => (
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
              <span className={cx("chip", item.tone)}>
                <Icon name={item.icon} />
              </span>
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
