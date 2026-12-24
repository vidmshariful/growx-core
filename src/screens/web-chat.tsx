import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { fill: "var(--brand)", kind: "on" },
  { fill: "var(--sky-t)" },
  { fill: "var(--peach-t)" },
  { fill: "var(--butter-t)" },
];
const items2 = [
  { note: "Position", text: "Bottom right" },
  { note: "Who replies first", text: "Conversation AI" },
  { note: "Passed to", text: "Elena Marsh" },
];
const items3 = [
  { text: "Hi, how can we help?" },
  { kind: "me", text: "Do you see kids? My son is 6." },
  { text: "We do. A first visit for kids is 30 minutes. Is Saturday morning good for you?" },
  { kind: "me", text: "Saturday works" },
];

export function WebChatScreen() {
  return (
    <AppFrame
      label="The website chat set up in the app, with a preview of it answering a parent on the dental website"
      business="Brightfern Dental"
      on="Sites"
      recent={["Chat Widget", "Conversations", "Calendars"]}
      crumb={["Sites", "Chat Widget"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Website chat</b>
        <span className="sp" />
        <span className="bt hm">Get code</span>
        <span className="bt f">Save</span>
      </div>
      <div className="two2">
        <div className="set hm">
          <div className="fd">
            <small>Widget name</small>
            <span>Brightfern website</span>
          </div>
          <div className="fd tall">
            <small>Welcome message</small>
            <span>Hi, how can we help? Ask about prices, hours or booking.</span>
          </div>
          <div className="fd">
            <small>Color</small>
            <span className="sw">
              {items.map((item, i) => (
                <i key={i} style={{ background: item.fill }} className={item.kind} />
              ))}
            </span>
          </div>
          {items2.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <div className="prv">
          <div className="web">
            <div className="wbar">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>brightferndental.example</span>
            </div>
            <div className="wph">
              <Photo
                name="v-dental"
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              />
              <div>
                <b>A calmer trip to the dentist</b>
                <small>Family dentistry, open six days a week</small>
              </div>
            </div>
            <div className="cw">
              <div className="cwh">
                <Photo name="face-elena" alt="" sizes="40px" className="av" />
                <span>
                  <b>Brightfern Dental</b>
                  <small>Replies in seconds</small>
                </span>
              </div>
              <div className="cwm">
                {items3.map((item, i) => (
                  <p key={i} className={item.kind}>
                    {item.text}
                  </p>
                ))}
              </div>
              <div className="cwi">
                Type a message
                <em>
                  <AppIcon name="send" size={14} />
                </em>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
