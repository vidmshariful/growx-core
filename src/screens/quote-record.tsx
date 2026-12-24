import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";

const items = [
  { note: "First name", label: "Joanne" },
  { note: "Last name", label: "Pell" },
  { note: "Email", label: "joanne.pell@example.com" },
  { note: "Phone", label: "(737) 555-0157" },
  { note: "Job", label: "Kitchen remodel, $18,400" },
  { note: "Owner", label: "Ben Oakes" },
];
const list = [
  { label: "Quote 2 sent", note: "Today, 11:20 AM" },
  { label: "Text from Joanne", note: "Today, 8:40 AM" },
  { label: "Quote opened", note: "Mon, 6:12 PM" },
  { label: "Quote 1 sent", note: "Mon, 9:00 AM, $18,400" },
  { label: "Site visit", note: "Fri, 3:00 PM, 12 photos" },
  { label: "Found you on", note: "Google, Oct 29" },
];

export function QuoteRecordScreen() {
  return (
    <AppFrame
      label="The contact record for Joanne Pell: her kitchen job, her messages, a note about the dog and the new quote"
      business="Oakline Remodeling"
      on="CRM"
      recent={["Contacts", "Opportunities", "Tasks"]}
      crumb={["CRM", "Contacts", "Joanne Pell"]}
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
              name="face-3"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Joanne Pell</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>kitchen</span>
            <span>quote-sent</span>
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
                name="face-3"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Joanne Pell</b>
            </span>
            <span>
              <AppIcon name="row-phone" size={17} />
              <AppIcon name="tab-unread" size={17} />
            </span>
          </div>
          <div className="ms" style={{ justifyContent: "flex-start" }}>
            <span className="evt">
              <AppIcon name="cp-documents" size={15} />
              Quote opened, Monday 6:12 PM
            </span>
            <div className="m">
              <p>Hi Ben, the quote looks good. Could we keep the old window?</p>
              <small>Text, Tuesday 8:40 AM</small>
            </div>
            <div className="m me">
              <p>We can. That takes $900 off, and I will send a new version today.</p>
              <small>Ben, Tuesday 8:52 AM</small>
            </div>
            <div className="nt">
              <AppIcon name="cp-notes" size={15} />
              <span>
                <b>Note from Ben</b>Dog called Biscuit. Side gate sticks. She works from home on
                Wednesdays.
              </span>
            </div>
            <span className="evt">
              <AppIcon name="cp-documents" size={15} />
              Quote version 2 sent, $17,500
            </span>
            <span className="evt">
              <AppIcon name="cp-tasks" size={15} />
              Task: call Joanne on Thursday
            </span>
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
