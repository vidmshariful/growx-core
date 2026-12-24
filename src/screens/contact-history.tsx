import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";

const items = [
  { note: "First name", label: "Harper" },
  { note: "Last name", label: "Shah" },
  { note: "Email", label: "harper.shah@example.com" },
  { note: "Phone", label: "(737) 555-0162" },
  { note: "Customer since", label: "March 2024" },
  { note: "Paid to date", label: "$1,284" },
];
const list = [
  { label: "Web chat", note: "Today, 2:38 PM" },
  { label: "Visit booked", note: "Thu, Nov 12, 10:30 AM" },
  { label: "Invoice paid", note: "May 12, $129" },
  { label: "Visit done", note: "May 12, Cleaning" },
  { label: "Email opened", note: "May 2, Spring reminder" },
  { label: "Contact created", note: "Mar 4, 2024" },
];

export function ContactHistoryScreen() {
  return (
    <AppFrame
      label="The contact record for Harper Shah: details, every message and note, and what happened when"
      business="Brightfern Dental"
      on="CRM"
      recent={["Contacts", "Opportunities", "Tasks"]}
      crumb={["CRM", "Contacts", "Harper Shah"]}
      flat
    >
      <div className="cv rec1">
        <div className="cd lf">
          <div className="ch">
            <b>Contact Details</b>
            <small>12/388</small>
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
          {items.map((item, i) => (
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
              <AppIcon name="tab-unread" size={17} />
            </span>
          </div>
          <div className="ms" style={{ justifyContent: "flex-start" }}>
            <span className="evt">
              <AppIcon name="cp-appointments" size={15} />
              Visit done: Cleaning, May 12
            </span>
            <div className="m me">
              <p>Lovely to see you today, Harper. Your next cleaning is due in November.</p>
              <small>Mia, May 12, 3:10 PM</small>
            </div>
            <div className="nt">
              <AppIcon name="cp-notes" size={15} />
              <span>
                <b>Note from Elena</b>Sensitive on the lower left. Use the softer brush, and allow
                ten extra minutes.
              </span>
            </div>
            <span className="evt">
              <AppIcon name="cp-payments" size={15} />
              Paid $129 from a text, May 12
            </span>
            <div className="m">
              <p>Hi, I have a new insurance card. Can I change it before Thursday?</p>
              <small>Web chat, 2:38 PM</small>
            </div>
            <div className="m me">
              <p>Of course, Harper. Send me a photo and I will update it now.</p>
              <small>Mia, 2:40 PM</small>
            </div>
          </div>
        </div>
        <div className="cd">
          <div className="ch">
            <b>Activity</b>
            <AppIcon name="cp-close" size={15} />
          </div>
          <ul className="log">
            {list.map((item, i) => (
              <li key={i}>
                <b>{item.label}</b>
                <small>{item.note}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppFrame>
  );
}
