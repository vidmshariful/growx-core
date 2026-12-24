import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { text: "08 Sun" },
  { kind: "on", text: "09 Mon" },
  { text: "10 Tue" },
  { text: "11 Wed" },
  { kind: "hit", text: "12 Thu" },
  { text: "13 Fri" },
  { text: "14 Sat" },
];
const items2 = ["8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM"];
const days = [
  {
    kind: "on",
    items: [
      { top: "16.6%", height: "11.9%", label: "Noah Johnson", text: "Cleaning", mark: "9:20 AM" },
      {
        kind: "s",
        top: "33.4%",
        height: "11.9%",
        label: "Mei Reyes",
        text: "Consult",
        mark: "10:40 AM",
      },
      {
        kind: "s",
        top: "65.6%",
        height: "11.9%",
        label: "Aria Hill",
        text: "Veneers",
        mark: "1:15 PM",
      },
      {
        kind: "c",
        top: "87.5%",
        height: "10.7%",
        label: "Owen Wright",
        text: "Implant consult",
        mark: "3:00 PM",
      },
    ],
  },
  {
    items: [
      {
        kind: "c",
        top: "16.6%",
        height: "11.9%",
        label: "Owen Johnson",
        text: "Urgent visit",
        mark: "9:20 AM",
      },
      { top: "33.4%", height: "11.9%", label: "Leo Carter", text: "Checkup", mark: "10:40 AM" },
      { top: "81.2%", height: "11.9%", label: "Aria Sullivan", text: "Cleaning", mark: "2:30 PM" },
    ],
  },
  {
    items: [
      { top: "12.5%", height: "11.9%", label: "Grace Adams", text: "Checkup", mark: "9:00 AM" },
      {
        kind: "s",
        top: "37.5%",
        height: "11.9%",
        label: "Emily Young",
        text: "Invisalign",
        mark: "11:00 AM",
      },
      {
        kind: "c",
        top: "68.8%",
        height: "15.7%",
        label: "Sophia Diaz",
        text: "Crown",
        mark: "1:30 PM",
      },
    ],
  },
  {
    kind: "hit",
    items: [
      { top: "9.4%", height: "11.9%", label: "Samuel Davis", text: "Checkup", mark: "8:45 AM" },
      {
        kind: "s",
        top: "31.2%",
        height: "14.4%",
        label: "Rosa Medina",
        text: "Whitening",
        mark: "10:30 AM",
      },
      {
        kind: "hit",
        top: "81.2%",
        height: "11.9%",
        label: "Dana Whitlock",
        text: "Cleaning",
        mark: "2:30 PM",
      },
    ],
  },
  {
    items: [
      {
        top: "18.8%",
        height: "11.9%",
        label: "Kenji Park",
        text: "Checkup",
        mark: "9:30 AM",
        kind: "",
      },
      { top: "43.8%", height: "11.9%", label: "Mia Wright", text: "Cleaning", mark: "11:30 AM" },
    ],
  },
];

export function CalendarWeekScreen() {
  return (
    <AppFrame
      label="The week calendar. A new cleaning for Dana Whitlock has been added on Thursday at 2:30 PM"
      business="Brightfern Dental"
      on="CRM"
      recent={["Voice AI", "Conversations", "Calendars"]}
      crumb={["CRM", "Calendars", "Calendar View"]}
      flat
    >
      <div className="bar" style={{ padding: "16px 20px 14px" }}>
        <span className="bt">Today</span>
        <span className="bt">Nov 8 to 14, 2026</span>
        <span className="bt hm">
          {"Week view "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt g hm">
          {"Meetings "}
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
        <div className="dh">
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
        <div className="days">
          <div className="day1 off" />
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
          <div className="day1 off" />
          <div className="pov" style={{ left: "73%", top: "63%" }}>
            <span className="who">
              <Photo name="face-5" alt="" sizes="40px" className="av" />
              Dana Whitlock
            </span>
            <p>
              <AppIcon name="cp-appointments" size={15} />
              Thu, Nov 12, 2:30 PM
            </p>
            <p>
              <AppIcon name="user-circle" size={15} />
              Cleaning, new patient
            </p>
            <span className="pl y" style={{ justifySelf: "start" }}>
              Confirmed
            </span>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
