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
  { kind: "b", text: "KP", label: "Kenji Park", note: "Can my son come too?", time: "12:31 PM" },
  { text: "NS", label: "Nathan Shah", note: "Running ten minutes late", time: "10:12 AM" },
];
const items2 = [
  { text: "Hi, I have a new insurance card. Can I change it before Thursday?", note: "2:38 PM" },
  {
    kind: "me",
    text: "Of course, Harper. Send me a photo of both sides and I will update it now.",
    note: "Mia, 2:40 PM",
  },
  { text: "Here you go. Is the visit still covered?", note: "2:41 PM" },
];
const items3 = [
  { note: "First name", label: "Harper" },
  { note: "Last name", label: "Shah" },
  { note: "Phone", label: "(737) 555-0162" },
  { note: "Next visit", label: "Thursday, 10:30 AM" },
  { note: "Assigned to", label: "Mia" },
];

export function InboxTeamScreen() {
  return (
    <AppFrame
      label="The team inbox. Mia answers a question about insurance and leaves a note for the team"
      business="Brightfern Dental"
      on="CRM"
      recent={["Conversations", "Contacts", "Calendars"]}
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
                <Photo name="face-9" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="ch-livechat" size={11} />
                </u>
              </em>
              <span>
                <b>Harper Shah</b>
                <small>Can I change my insurance?</small>
              </span>
              <time>
                2:41 PM<em>1</em>
              </time>
            </li>
            <li>
              <em className="avw">
                <Photo name="face-2" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="tab-unread" size={11} />
                </u>
              </em>
              <span>
                <b>Emily Young</b>
                <small>Re: Your visit on Wednesday</small>
              </span>
              <time>2:20 PM</time>
            </li>
            <li>
              <em className="avw">
                <Photo name="face-1" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-phone" size={11} />
                </u>
              </em>
              <span>
                <b>Noah Johnson</b>
                <small>Voicemail, 0:24</small>
              </span>
              <time>
                1:58 PM<em>1</em>
              </time>
            </li>
            <li>
              <em className="avw">
                <Photo name="face-7" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-sms" size={11} />
                </u>
              </em>
              <span>
                <b>Rosa Medina</b>
                <small>Thank you, see you then</small>
              </span>
              <time>12:43 PM</time>
            </li>
            {list.map((item, i) => (
              <li key={i}>
                <em className="avw">
                  <span className={cx("av", item.kind)}>{item.text}</span>
                  <u>
                    <AppIcon name="card-sms" size={11} />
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
                  <AppIcon name="tab-unread" size={11} />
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
                name="face-9"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Harper Shah</b>
            </span>
            <span>
              <AppIcon name="row-phone" size={17} />
              <AppIcon name="tab-starred" size={17} />
            </span>
          </div>
          <div className="ms">
            <span className="evt">
              <AppIcon name="ch-livechat" size={15} />
              Web chat, 2:38 PM
            </span>
            {items2.map((item, i) => (
              <div key={i} className={cx("m", item.kind)}>
                <p>{item.text}</p>
                <small>{item.note}</small>
              </div>
            ))}
            <div className="nt">
              <AppIcon name="cp-notes" size={15} />
              <span>
                <b>Mia, to the team</b>Checked with the insurer. Covered, no change to the price.
              </span>
            </div>
            <span className="evt">
              <AppIcon name="th-2" size={15} />
              Assigned to Mia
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
              name="face-9"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Harper Shah</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>customer</span>
            <span>insurance</span>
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
