import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { css, cx } from "@/lib/ui";

const items = [
  { text: "Camille" },
  { text: "Inès" },
  { kind: "hit", text: "Mateo" },
  { text: "Sunny" },
];
const items2 = ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM"];
const days = [
  {
    items: [
      {
        top: "0.0%",
        height: "18.1%",
        label: "Joanne Pell",
        text: "Cut and color",
        mark: "9:00 AM",
      },
      {
        kind: "s",
        top: "25.0%",
        height: "11.9%",
        label: "Mei Reyes",
        text: "Cut",
        mark: "11:00 AM",
      },
      {
        kind: "c",
        top: "50.0%",
        height: "19.4%",
        label: "Olivia Shaw",
        text: "Balayage",
        mark: "1:00 PM",
      },
      { top: "77.5%", height: "9.4%", label: "Lena Ortiz", text: "Blow dry", mark: "3:15 PM" },
    ],
  },
  {
    items: [
      {
        kind: "s",
        top: "6.2%",
        height: "11.9%",
        label: "Ruth Foster",
        text: "Cut",
        mark: "9:30 AM",
      },
      {
        kind: "c",
        top: "22.5%",
        height: "19.4%",
        label: "Nora Green",
        text: "Color",
        mark: "10:45 AM",
      },
      { top: "62.5%", height: "11.9%", label: "Ella Nguyen", text: "Cut", mark: "2:00 PM" },
    ],
  },
  {
    kind: "hit",
    items: [
      { top: "0.0%", height: "11.9%", label: "Omar Hill", text: "Cut and beard", mark: "9:00 AM" },
      { top: "16.3%", height: "9.4%", label: "Carter Ortiz", text: "Cut", mark: "10:15 AM" },
      {
        kind: "hit",
        top: "31.2%",
        height: "11.9%",
        label: "Priya Torres",
        text: "First visit",
        mark: "11:30 AM",
      },
      {
        kind: "s",
        top: "56.2%",
        height: "11.9%",
        label: "Hiro Flores",
        text: "Cut",
        mark: "1:30 PM",
      },
      { top: "75.0%", height: "11.9%", label: "Andre Hall", text: "Cut", mark: "3:00 PM" },
    ],
  },
  {
    items: [
      {
        kind: "c",
        top: "12.5%",
        height: "24.4%",
        label: "Dana Whitlock",
        text: "Bridal trial",
        mark: "10:00 AM",
      },
      {
        kind: "s",
        top: "50.0%",
        height: "11.9%",
        label: "Amelia Park",
        text: "Nails",
        mark: "1:00 PM",
      },
      {
        kind: "s",
        top: "68.8%",
        height: "14.4%",
        label: "Grace Adams",
        text: "Nails",
        mark: "2:30 PM",
      },
    ],
  },
];

export function CalendarTeamScreen() {
  return (
    <AppFrame
      label="One day for a salon with a column for each of four stylists"
      business="Maison Velune"
      on="CRM"
      recent={["Calendars", "Contacts", "Conversations"]}
      crumb={["CRM", "Calendars", "Calendar View"]}
      flat
    >
      <div className="bar" style={{ padding: "16px 20px 14px" }}>
        <span className="bt">Today</span>
        <span className="bt">Thursday, Nov 12</span>
        <span className="bt hm">
          {"Day view "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt g hm">
          {"4 people "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="sp" />
        <span className="bt hm">
          <AppIcon name="filter-funnel" size={14} />
          Manage view
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          New
        </span>
      </div>
      <div className="cal">
        <span className="tz">
          GMT
          <br />
          -06:00
        </span>
        <div className="dh" style={css({ "--n": "4" })}>
          {items.map((item, i) => (
            <span key={i} className={item.kind}>
              {item.text}
            </span>
          ))}
        </div>
        <div className="hrs">
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        <div className="days" style={css({ "--n": "4" })}>
          {days.map((item, i) => (
            <div key={i} className={cx("day1", item.kind)}>
              {item.items.map((sub, j) => (
                <div
                  key={j}
                  className={cx("ev1", sub.kind)}
                  style={{ top: sub.top, height: sub.height }}
                >
                  <b>{sub.label}</b>
                  {sub.text}
                  <u>{sub.mark}</u>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}
