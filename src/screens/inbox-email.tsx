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
    kind: "on",
    photo: "face-2",
    icon: "tab-unread",
    label: "Emily Young",
    note: "Insurance and first visit",
    time: "4:05 PM",
  },
  {
    photo: "face-7",
    icon: "card-sms",
    label: "Rosa Medina",
    note: "Perfect, see you then",
    time: "12:43 PM",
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
  { note: "First name", label: "Emily" },
  { note: "Last name", label: "Young" },
  { note: "Email", label: "emily.young@example.com" },
  { note: "Contact source", label: "Email" },
  { note: "Contact type", label: "Lead" },
];

export function InboxEmailScreen() {
  return (
    <AppFrame
      label="The inbox. An email about insurance is answered a minute later, and a visit is booked"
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
            {list.map((item, i) => (
              <li key={i} className={item.kind}>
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
              <time>12:31 PM</time>
            </li>
            <li>
              <em className="avw">
                <Photo name="face-4" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-sms" size={11} />
                </u>
              </em>
              <span>
                <b>Marcus Reed</b>
                <small>Do you take Delta Dental?</small>
              </span>
              <time>11:20 AM</time>
            </li>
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
                name="face-2"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Emily Young</b>
            </span>
            <span>
              <AppIcon name="row-phone" size={17} />
              <AppIcon name="tab-starred" size={17} />
            </span>
          </div>
          <div className="ms">
            <span className="evt">
              <AppIcon name="tab-unread" size={15} />
              Email, 4:02 PM
            </span>
            <div className="m ml">
              <div className="mlb">
                <b>Insurance and first visit</b>
                <p>
                  Hello, I am looking for a new dentist. Do you take Cigna, and what should I bring
                  to a first visit?
                </p>
              </div>
              <small>4:02 PM</small>
            </div>
            <div className="m ml me">
              <div className="mlb">
                <b>Re: Insurance and first visit</b>
                <p>
                  Hi Emily, yes, we take Cigna. Please bring your insurance card and a list of any
                  medicines. A first visit takes about an hour. You can pick a time that suits you
                  with the button below.<i>Choose a time</i>
                </p>
              </div>
              <small>Conversation AI, 4:03 PM</small>
            </div>
            <span className="evt">
              <AppIcon name="cp-appointments" size={15} />
              Appointment booked: Wednesday, 11:00 AM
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
              name="face-2"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Emily Young</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>new-patient</span>
            <span>cigna</span>
          </div>
          {items2.map((item, i) => (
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
