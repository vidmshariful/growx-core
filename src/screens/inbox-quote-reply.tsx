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
  { photo: "face-5", label: "Dana Whitlock", note: "Friday is good" },
  { photo: "face-9", label: "Grace Adams", note: "Still thinking about it" },
];
const list2 = [
  {
    kind: "b",
    text: "TM",
    icon: "card-sms",
    label: "Theo Marsh",
    note: "Can you match a price?",
    time: "Mon",
  },
  {
    kind: "p",
    text: "PT",
    icon: "tab-unread",
    label: "Priya Torres",
    note: "Got the quote, thanks",
    time: "Sun",
  },
];
const items2 = [
  {
    kind: "me",
    text: "Hi Andre, it is Ben at Oakline. Did the quote for your basement make sense? Happy to change anything.",
    note: "Workflow, Monday 9:00 AM",
  },
  {
    text: "It did, thanks. It is a bit more than we planned. Could we do it in two parts?",
    note: "10:12 AM",
  },
  {
    kind: "me",
    text: "Yes, we do that often. We can finish the main room first and leave the bathroom for spring. Would a quick call with Ben help?",
    note: "Conversation AI, 10:12 AM",
  },
  { text: "Yes, tomorrow after 4", note: "10:14 AM" },
];
const items3 = [
  { note: "First name", label: "Andre" },
  { note: "Last name", label: "Hall" },
  { note: "Phone", label: "(737) 555-0163" },
  { note: "Quote", label: "Basement finish, $14,200" },
  { note: "Stage", label: "Following up" },
];

export function InboxQuoteReplyScreen() {
  return (
    <AppFrame
      label="The inbox. A customer replies to a follow-up text, asks to split the job, and a call is booked"
      business="Oakline Remodeling"
      on="CRM"
      recent={["Opportunities", "Workflows", "Conversations"]}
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
                <Photo name="face-6" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-sms" size={11} />
                </u>
              </em>
              <span>
                <b>Andre Hall</b>
                <small>Could we do it in two parts?</small>
              </span>
              <time>10:14 AM</time>
            </li>
            <li>
              <em className="avw">
                <Photo name="face-1" alt="" sizes="40px" className="av" />
                <u>
                  <AppIcon name="card-sms" size={11} />
                </u>
              </em>
              <span>
                <b>Omar Hill</b>
                <small>Yes, call me today</small>
              </span>
              <time>
                9:52 AM<em>1</em>
              </time>
            </li>
            <li>
              <em className="avw">
                <span className="av m">LO</span>
                <u>
                  <AppIcon name="tab-unread" size={11} />
                </u>
              </em>
              <span>
                <b>Lena Ortiz</b>
                <small>Re: Your new windows</small>
              </span>
              <time>9:20 AM</time>
            </li>
            {list.map((item, i) => (
              <li key={i}>
                <em className="avw">
                  <Photo name={item.photo} alt="" sizes="40px" className="av" />
                  <u>
                    <AppIcon name="card-sms" size={11} />
                  </u>
                </em>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <time>Mon</time>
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
          </ul>
        </div>
        <div className="ct">
          <div className="ch">
            <span className="who">
              <Photo
                name="face-6"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Andre Hall</b>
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
              Call booked: Tuesday, 4:30 PM
            </span>
            <span className="evt o">
              <AppIcon name="cp-workflows" size={15} />
              Follow-up stopped, he replied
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
              name="face-6"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Andre Hall</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>quote-sent</span>
            <span>basement</span>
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
