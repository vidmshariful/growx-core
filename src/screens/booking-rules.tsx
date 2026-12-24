import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "Length", text: "1 hour 30 minutes" },
  { note: "Gap after each visit", text: "15 minutes" },
  { note: "Earliest booking", text: "4 hours from now" },
  { note: "Latest booking", text: "60 days ahead" },
  { note: "Per day", text: "6 at most" },
];
const items2 = [{ kind: "on", mark: "Camille" }, { kind: "on", mark: "Inès" }, { mark: "Mateo" }];
const items3 = ["Day", "Hours", "Break", "Open"];
const items4 = [
  { kind: "hit", label: "Monday", text: "Closed", text2: "Closed all day", text3: "Off" },
  {
    label: "Tuesday",
    text: "9:00 AM to 5:00 PM",
    text2: "12:00 to 12:30",
    kind2: "y",
    text3: "14 times open",
  },
  {
    label: "Wednesday",
    text: "9:00 AM to 5:00 PM",
    text2: "12:00 to 12:30",
    kind2: "y",
    text3: "14 times open",
  },
  {
    label: "Thursday",
    text: "11:00 AM to 8:00 PM",
    text2: "3:00 to 3:30",
    kind2: "y",
    text3: "16 times open",
  },
  {
    label: "Friday",
    text: "9:00 AM to 5:00 PM",
    text2: "12:00 to 12:30",
    kind2: "y",
    text3: "14 times open",
  },
  {
    label: "Saturday",
    text: "9:00 AM to 3:00 PM",
    text2: "No break",
    kind2: "y",
    text3: "11 times open",
  },
  { label: "Sunday", text: "Closed", text2: "Closed all day", text3: "Off" },
];

export function BookingRulesScreen() {
  return (
    <AppFrame
      label="Booking rules for one service: length, gap, notice, who does it, and the hours for each day"
      business="Maison Velune"
      on="CRM"
      recent={["Calendars", "Contacts", "Conversations"]}
      crumb={["CRM", "Calendars", "Cut and color"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Cut and color</b>
        <span className="pl y hm">Taking bookings</span>
        <span className="sp" />
        <span className="bt hm">Copy booking link</span>
        <span className="bt f">Save</span>
      </div>
      <div className="two2">
        <div className="set hm">
          {items.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
          <div className="fd">
            <small>Who does it</small>
            <span className="tn">
              {items2.map((item, i) => (
                <i key={i} className={item.kind}>
                  {item.mark}
                </i>
              ))}
            </span>
          </div>
        </div>
        <div
          style={{ padding: "18px 20px", display: "flex", flexDirection: "column", minHeight: 0 }}
        >
          <div className="tab tb2">
            <div className="tr th" style={{ gridTemplateColumns: "1fr 1.5fr 1.3fr 1.1fr" }}>
              {items3.map((item, i) => (
                <span key={i}>{item}</span>
              ))}
            </div>
            {items4.map((item, i) => (
              <div
                key={i}
                className={cx("tr", item.kind)}
                style={{ gridTemplateColumns: "1fr 1.5fr 1.3fr 1.1fr" }}
              >
                <b>{item.label}</b>
                <span>{item.text}</span>
                <span>{item.text2}</span>
                <span className="act">
                  <span className={cx("pl", item.kind2)}>{item.text3}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
