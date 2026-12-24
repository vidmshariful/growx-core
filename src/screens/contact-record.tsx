import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";

const items = [
  { note: "First name", label: "Dana" },
  { note: "Last name", label: "Whitlock" },
  { note: "Email", label: "dana.whitlock@example.com" },
  { note: "Phone", label: "(737) 555-0118" },
  { note: "Contact source", label: "Phone call" },
  { note: "Contact type", label: "Lead" },
];
const items2 = [
  { kind: "d", height: "38%" },
  { kind: "d", height: "62%" },
  { kind: "d", height: "30%" },
  { kind: "d", height: "80%" },
  { kind: "d", height: "54%" },
  { kind: "d", height: "92%" },
  { kind: "d", height: "44%" },
  { kind: "d", height: "70%" },
  { kind: "d", height: "34%" },
  { kind: "d", height: "58%" },
  { kind: "d", height: "88%" },
  { kind: "d", height: "46%" },
  { kind: "d", height: "66%" },
  { kind: "d", height: "28%" },
  { kind: "d", height: "74%" },
  { height: "52%" },
  { height: "96%" },
  { height: "40%" },
  { height: "60%" },
  { height: "82%" },
  { height: "36%" },
  { height: "56%" },
  { height: "72%" },
  { height: "48%" },
  { height: "90%" },
  { height: "32%" },
  { height: "64%" },
  { height: "42%" },
  { height: "78%" },
  { height: "50%" },
  { height: "68%" },
  { height: "38%" },
  { height: "84%" },
  { height: "46%" },
  { height: "58%" },
  { height: "30%" },
  { height: "70%" },
  { height: "54%" },
];
const items3 = [
  { label: "Voice AI", text: "Thursday at 2:30 PM is open. Shall I book it?" },
  { label: "Dana", text: "Please do. Do you take Delta Dental?" },
  { kind: "hm2", label: "Voice AI", text: "Yes, we do. Please bring your card with you." },
];
const list = [
  { label: "Text sent", note: "Nov 9, 2:16 PM" },
  { label: "Appointment booked", note: "Thu, Nov 12, 2:30 PM" },
  { label: "Incoming call", note: "Nov 9, 2:14 PM, 1m 48s" },
  { label: "Contact created", note: "Nov 9, 2:14 PM" },
];

export function ContactRecordScreen() {
  return (
    <AppFrame
      label="The contact record for Dana Whitlock, with the call, a short summary, the transcript and the booked visit"
      business="Brightfern Dental"
      on="CRM"
      recent={["Voice AI", "Conversations", "Calendars"]}
      crumb={["CRM", "Contacts", "Dana Whitlock"]}
      flat
    >
      <div className="cv rec1">
        <div className="cd lf">
          <div className="ch">
            <b>Contact Details</b>
            <small>2/151</small>
          </div>
          <div className="cp">
            <Photo
              name="face-5"
              alt=""
              sizes="44px"
              className="av"
              style={{ width: 44, height: 44 }}
            />
            <b>Dana Whitlock</b>
          </div>
          <div className="tgs">
            <small>Tags</small>
            <span>new-patient</span>
            <span>phone</span>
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
          <div className="fl bx">
            Additional Info
            <AppIcon name="chevron-down-16" size={14} />
          </div>
        </div>
        <div className="ct">
          <div className="ch">
            <span className="who">
              <Photo
                name="face-5"
                alt=""
                sizes="32px"
                className="av"
                style={{ width: 32, height: 32 }}
              />
              <b>Dana Whitlock</b>
            </span>
            <span>
              <AppIcon name="row-phone" size={17} />
            </span>
          </div>
          <div className="ms">
            <span className="dt">Monday, November 9</span>
            <div className="call">
              <div className="top">
                <AppIcon name="phone" size={18} />
                <span>
                  <b>Incoming call</b>
                  <small>2:14 PM, 1m 48s</small>
                </span>
                <span className="pl y">Appointment booked</span>
              </div>
              <div className="snd">
                {items2.map((item, i) => (
                  <i key={i} className={item.kind} style={{ height: item.height }} />
                ))}
                <small>0:42 / 1:48</small>
              </div>
              <div className="sum">
                <b>Summary</b>New patient. Wants a cleaning this week. Booked for Thursday at 2:30
                PM. Has Delta Dental and will bring the card.
              </div>
              <div className="trs">
                <b>Transcript</b>
                {items3.map((item, i) => (
                  <p key={i} className={item.kind}>
                    <b>{item.label}</b>
                    {item.text}
                  </p>
                ))}
              </div>
            </div>
            <div className="m me hm">
              <p>You are booked for Thursday at 2:30 PM. Reply here if you need to change it.</p>
              <small>Workflow, 2:16 PM</small>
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
