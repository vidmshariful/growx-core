import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  "Contact Name",
  "Contact Number",
  "Date and Time",
  "Duration",
  "Actions Triggered",
  "Summary",
];
const items2 = [
  {
    kind: "hit",
    photo: "face-5",
    text: "Dana Whitlock",
    items: ["(737) 555-0118", "Nov 9, 2:14 PM", "1m 48s"],
    kind2: "y",
    text2: "Appointment booked",
    text3: "New patient, wants a cleaning",
  },
  {
    photo: "face-4",
    text: "Marcus Reed",
    items: ["(737) 555-0126", "Nov 9, 1:02 PM", "0m 52s"],
    text2: "Contact updated",
    text3: "Asked if we take Delta Dental",
  },
];
const items3 = ["(737) 555-0133", "Nov 9, 11:37 AM", "1m 20s"];
const items4 = ["(737) 555-0107", "Nov 8, 6:55 PM", "2m 05s"];
const items5 = [
  {
    text: "NS",
    text2: "Nathan Shah",
    items: ["(737) 555-0149", "Nov 8, 9:21 AM", "1m 11s"],
    kind2: "o",
    text3: "Workflow started",
    text4: "Billing question, wants a call",
  },
  {
    kind: "p",
    text: "HS",
    text2: "Harper Shah",
    items: ["(737) 555-0162", "Nov 7, 5:11 PM", "0m 46s"],
    text3: "Contact updated",
    text4: "Asked the price of whitening",
  },
];
const items6 = [
  {
    photo: "face-6",
    text: "Gavin Thomas",
    items: ["(737) 555-0174", "Nov 7, 4:40 PM", "0m 38s"],
    text2: "Contact updated",
    text3: "Asked about Saturday hours",
  },
  {
    photo: "face-7",
    text: "Rosa Medina",
    items: ["(737) 555-0181", "Nov 7, 1:15 PM", "1m 32s"],
    kind: "y",
    text2: "Appointment booked",
    text3: "Whitening, Thursday morning",
  },
];

export function CallLogScreen() {
  return (
    <AppFrame
      label="The call log: eight calls, each with the caller, the time, how long it took and what the Receptionist did"
      business="Brightfern Dental"
      on="AI"
      recent={["Voice AI", "Conversations", "Calendars"]}
      crumb={["AI", "Voice AI"]}
    >
      <div className="ttl">
        <span>
          <b>AI Agents</b>
          <small className="hm">Create and manage Voice Agents for your Business</small>
        </span>
        <span className="bt hm">Create Folder</span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Create Agent
        </span>
      </div>
      <div className="tabs">
        <span className="on">{"Dashboard & Logs"}</span>
        <span>Agent List</span>
      </div>
      <div className="tab">
        <div className="tr th">
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items2.map((item, i) => (
          <div key={i} className={cx("tr", item.kind)}>
            <span className="who">
              <Photo name={item.photo} alt="" sizes="40px" className="av" />
              {item.text}
            </span>
            {item.items.map((sub, j) => (
              <span key={j}>{sub}</span>
            ))}
            <span className="act">
              <span className={cx("pl", item.kind2)}>{item.text2}</span>
            </span>
            <span>{item.text3}</span>
          </div>
        ))}
        <div className="tr">
          <span className="who">
            <span className="av b">KP</span>Kenji Park
          </span>
          {items3.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
          <span className="act">
            <span className="pl y">Appointment booked</span>
          </span>
          <span>Moved the visit to Friday</span>
        </div>
        <div className="tr">
          <span className="who">
            <Photo name="face-2" alt="" sizes="40px" className="av" />
            Emily Young
          </span>
          {items4.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
          <span className="act">
            <span className="pl y">Appointment booked</span>
          </span>
          <span>Invisalign consult, Wednesday</span>
        </div>
        {items5.map((item, i) => (
          <div key={i} className="tr">
            <span className="who">
              <span className={cx("av", item.kind)}>{item.text}</span>
              {item.text2}
            </span>
            {item.items.map((sub, j) => (
              <span key={j}>{sub}</span>
            ))}
            <span className="act">
              <span className={cx("pl", item.kind2)}>{item.text3}</span>
            </span>
            <span>{item.text4}</span>
          </div>
        ))}
        {items6.map((item, i) => (
          <div key={i} className="tr">
            <span className="who">
              <Photo name={item.photo} alt="" sizes="40px" className="av" />
              {item.text}
            </span>
            {item.items.map((sub, j) => (
              <span key={j}>{sub}</span>
            ))}
            <span className="act">
              <span className={cx("pl", item.kind)}>{item.text2}</span>
            </span>
            <span>{item.text3}</span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
