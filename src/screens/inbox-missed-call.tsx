import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { icon: "tab-unread", text: "Unread" },
  { kind: "on", icon: "tab-all", text: "All" },
  { icon: "tab-recent", text: "Recent" },
  { icon: "tab-starred", text: "Starred" },
];
const list = [
  {
    kind: "y",
    text: "AS",
    label: "Aria Sullivan",
    note: "Tuesday afternoon works best",
    time: "5:25 PM",
  },
  {
    kind: "b",
    text: "KP",
    label: "Kenji Park",
    note: "Can I move my appointment?",
    time: "5:22 PM",
  },
];
const list2 = [
  { photo: "face-2", label: "Emily Young", note: "Interested in Invisalign", time: "5:20 PM" },
  { photo: "face-6", label: "Gavin Thomas", note: "Are you open on Saturdays?", time: "5:18 PM" },
];
const items2 = ["row-phone", "tab-starred", "tab-unread"];
const items3 = [
  {
    kind: "me",
    text: "Sorry we missed you. This is Brightfern Dental. Would you like to book a visit? Just reply here.",
    note: "Workflow, 5:58 PM",
  },
  { text: "Hi, I cracked a tooth last night. Anything tomorrow?", note: "6:01 PM" },
  {
    kind: "me",
    text: "9:20 AM is open tomorrow. Shall I save it for you?",
    note: "Conversation AI, 6:02 PM",
  },
  { text: "Yes please, that works", note: "6:03 PM" },
];
const items4 = [
  { note: "First name", label: "Owen" },
  { note: "Last name", label: "Johnson" },
  { note: "Phone", label: "(737) 555-0195" },
  { note: "Contact source", label: "Phone call" },
  { note: "Contact type", label: "Lead" },
];

export function InboxMissedCallScreen() {
  return (
    <AppFrame
      label="The inbox. A missed call gets a text back, the customer replies, and a visit is booked for Tuesday at 9:20 AM"
      business="Brightfern Dental"
      on="CRM"
      recent={["Voice AI", "Conversations", "Calendars"]}
      crumb={["CRM", "Conversations", "Inbox"]}
      flat
    >
      <div className="cv">
        <div className="cl">
          <div className="ch">
            <b>Team inbox</b>
            <span>
              <AppIcon name="filter-lines" size={17} />
              <AppIcon name="sort" size={17} />
            </span>
          </div>
          <div className="tb">
            {items.map((item, i) => (
              <span key={i} className={item.kind}>
                <AppIcon name={item.icon} size={16} />
                {item.text}
              </span>
            ))}
          </div>
          <ul>
            <li className="on">
              <span className="av m">OJ</span>
              <span>
                <b>Owen Johnson</b>
                <small>Yes please, that works</small>
              </span>
              <time>6:03 PM</time>
            </li>
            <li>
              <span className="av">LC</span>
              <span>
                <b>Leo Carter</b>
                <small>Also, do you take Cigna?</small>
              </span>
              <time>
                5:31 PM<em>2</em>
              </time>
            </li>
            {list.map((item, i) => (
              <li key={i}>
                <span className={cx("av", item.kind)}>{item.text}</span>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <time>{item.time}</time>
              </li>
            ))}
            {list2.map((item, i) => (
              <li key={i}>
                <Photo name={item.photo} alt="" sizes="40px" className="av" />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <time>{item.time}</time>
              </li>
            ))}
            <li>
              <span className="av p">HS</span>
              <span>
                <b>Harper Shah</b>
                <small>How much is whitening?</small>
              </span>
              <time>5:11 PM</time>
            </li>
          </ul>
        </div>
        <div className="ct">
          <div className="ch">
            <span className="who">
              <span className="av m" style={{ width: 32, height: 32 }}>
                OJ
              </span>
              <b>Owen Johnson</b>
            </span>
            <span>
              {items2.map((item, i) => (
                <AppIcon key={i} name={item} size={17} />
              ))}
            </span>
          </div>
          <div className="ms">
            <span className="evt o">
              <AppIcon name="row-phone" size={15} />
              Missed call, 5:58 PM
            </span>
            {items3.map((item, i) => (
              <div key={i} className={cx("m", item.kind)}>
                <p>{item.text}</p>
                <small>{item.note}</small>
              </div>
            ))}
            <span className="evt">
              <AppIcon name="cp-appointments" size={15} />
              Appointment booked: Tuesday, 9:20 AM
            </span>
          </div>
          <div className="cm">
            <AppIcon name="card-sms" size={17} />
            <span>Type a message</span>
            <em>
              <AppIcon name="send" size={15} />
            </em>
          </div>
        </div>
        <div className="cd">
          <div className="ch">
            <b>Contact Details</b>
            <AppIcon name="cp-close" size={15} />
          </div>
          <div className="cp">
            <span className="av m" style={{ width: 44, height: 44 }}>
              OJ
            </span>
            <b>Owen Johnson</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>new-lead</span>
            <span>missed-call</span>
          </div>
          {items4.map((item, i) => (
            <div key={i} className="fl">
              <small>{item.note}</small>
              <b>{item.label}</b>
            </div>
          ))}
          <div className="fl bx">
            General Info
            <AppIcon name="chevron-down-16" size={14} />
          </div>
          <div className="fl bx">
            Additional Info
            <AppIcon name="chevron-down-16" size={14} />
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
