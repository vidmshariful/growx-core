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
    photo: "face-2",
    icon: "tab-unread",
    label: "Emily Young",
    note: "Thanks for the details",
    time: "11:58 AM",
  },
  {
    photo: "face-4",
    icon: "card-sms",
    label: "Marcus Reed",
    note: "Do you take Delta Dental?",
    time: "11:20 AM",
  },
];
const list2 = [
  {
    kind: "p",
    text: "HS",
    icon: "ch-livechat",
    label: "Harper Shah",
    note: "How much is whitening?",
    time: "10:47 AM",
  },
  {
    text: "NS",
    icon: "card-sms",
    label: "Nathan Shah",
    note: "Got it, thank you",
    time: "10:12 AM",
  },
];
const items2 = [
  { text: "Hi, do you do whitening? And is there anything on Thursday?", note: "12:40 PM" },
  {
    kind: "me",
    text: "Hi Rosa. Yes, whitening takes about an hour. Thursday at 10:30 AM is open. Shall I save it for you?",
    note: "Conversation AI, 12:40 PM",
  },
  { text: "Yes please. Anything I need to do before?", note: "12:42 PM" },
  {
    kind: "me",
    text: "Just brush as normal. We will text you a reminder.",
    note: "Conversation AI, 12:42 PM",
  },
  { text: "Perfect, see you then", note: "12:43 PM" },
];
const items3 = [
  { note: "First name", label: "Rosa" },
  { note: "Last name", label: "Medina" },
  { note: "Phone", label: "(737) 555-0181" },
  { note: "Contact source", label: "Text message" },
  { note: "Contact type", label: "Lead" },
];

export function InboxTextScreen() {
  return (
    <AppFrame
      label="The inbox. A customer texts about whitening, gets an answer and books Thursday at 10:30 AM"
      business="Brightfern Dental"
      on="CRM"
      recent={["Conversations", "Chat Widget", "Calendars"]}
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
              <em className="avw">
                <Photo name="face-7" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-sms" size={11} />
                </u>
              </em>
              <span>
                <b>Rosa Medina</b>
                <small>Perfect, see you then</small>
              </span>
              <time>12:43 PM</time>
            </li>
            <li>
              <em className="avw">
                <span className="av b">KP</span>
                <u>
                  <AppIcon name="ch-livechat" size={11} />
                </u>
              </em>
              <span>
                <b>Kenji Park</b>
                <small>Can I bring my son too?</small>
              </span>
              <time>
                12:31 PM<em>1</em>
              </time>
            </li>
            {list.map((item, i) => (
              <li key={i}>
                <em className="avw">
                  <Photo name={item.photo} alt="" sizes="40px" className="av" />
                  <u>
                    <AppIcon name={item.icon} size={11} />
                  </u>
                </em>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <time>{item.time}</time>
              </li>
            ))}
            {list2.map((item, i) => (
              <li key={i}>
                <em className="avw">
                  <span className={cx("av", item.kind)}>{item.text}</span>
                  <u>
                    <AppIcon name={item.icon} size={11} />
                  </u>
                </em>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <time>{item.time}</time>
              </li>
            ))}
            <li>
              <em className="avw">
                <Photo name="face-3" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-sms" size={11} />
                </u>
              </em>
              <span>
                <b>Aria Hill</b>
                <small>Is parking free?</small>
              </span>
              <time>9:36 AM</time>
            </li>
          </ul>
        </div>
        <div className="ct">
          <div className="ch">
            <span className="who">
              <Photo
                name="face-7"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Rosa Medina</b>
            </span>
            <span>
              <AppIcon name="row-phone" size={17} />
              <AppIcon name="tab-starred" size={17} />
            </span>
          </div>
          <div className="ms">
            {items2.map((item, i) => (
              <div key={i} className={cx("m", item.kind)}>
                <p>{item.text}</p>
                <small>{item.note}</small>
              </div>
            ))}
            <span className="evt">
              <AppIcon name="cp-appointments" size={15} />
              Appointment booked: Thursday, 10:30 AM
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
            <Photo
              name="face-7"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Rosa Medina</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>new-lead</span>
            <span>whitening</span>
          </div>
          {items3.map((item, i) => (
            <div key={i} className="fl">
              <small>{item.note}</small>
              <b>{item.label}</b>
            </div>
          ))}
          <div className="fl bx">
            General Info
            <AppIcon name="chevron-down-16" size={14} />
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
