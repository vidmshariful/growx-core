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
    note: "Insurance and first visit",
    time: "1:05 PM",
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
    kind: "b",
    text: "KP",
    icon: "ch-livechat",
    label: "Kenji Park",
    note: "Can I bring my son too?",
    time: "12:31 PM",
  },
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
  { note: "First name", label: "Marcus" },
  { note: "Last name", label: "Reed" },
  { note: "Phone", label: "(737) 555-0126" },
  { note: "Assigned to", label: "Elena Marsh" },
  { note: "Contact type", label: "Customer" },
];

export function InboxHandoverScreen() {
  return (
    <AppFrame
      label="The inbox. A billing question is passed to Elena with a note, and she replies herself"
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
                <Photo name="face-4" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="ch-livechat" size={11} />
                </u>
              </em>
              <span>
                <b>Marcus Reed</b>
                <small>I was charged twice</small>
              </span>
              <time>
                2:18 PM<em>1</em>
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
                name="face-4"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Marcus Reed</b>
            </span>
            <span>
              <AppIcon name="row-phone" size={17} />
              <AppIcon name="tab-starred" size={17} />
            </span>
          </div>
          <div className="ms">
            <span className="evt">
              <AppIcon name="ch-livechat" size={15} />
              Web chat, 2:16 PM
            </span>
            <div className="m">
              <p>I think I was charged twice for my last visit.</p>
              <small>2:16 PM</small>
            </div>
            <div className="m me">
              <p>
                I am sorry about that, Marcus. Billing is one for the team, so I am passing this to
                Elena now. She will reply here.
              </p>
              <small>Conversation AI, 2:16 PM</small>
            </div>
            <span className="evt o">
              <AppIcon name="th-2" size={15} />
              Assigned to Elena Marsh
            </span>
            <div className="nt">
              <AppIcon name="cp-notes" size={15} />
              <span>
                <b>Note for Elena</b>Marcus thinks the November 3 visit was billed twice. Phone
                number is on file.
              </span>
            </div>
            <div className="m me">
              <p>
                Hi Marcus, Elena here. You are right, and I have fixed it. The refund shows in a few
                days.
              </p>
              <small>Elena, 2:24 PM</small>
            </div>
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
              name="face-4"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Marcus Reed</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>customer</span>
            <span>billing</span>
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
