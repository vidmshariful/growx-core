import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { note: "Requests sent", label: "64", mark: "After each visit" },
  { note: "Opened", label: "51", kind: "y", mark: "80%" },
  { note: "New reviews", label: "27", kind: "y", mark: "4.9 average" },
  { note: "Reminders", label: "18", mark: "Sent once, after 3 days" },
];
const items2 = ["Contact name", "Visit", "Asked", "Result"];

export function ReviewRequestsScreen() {
  return (
    <AppFrame
      label="Review requests in the app: 64 sent, 51 opened and 27 new reviews in 30 days"
      business="Brightfern Dental"
      on="Marketing"
      recent={["Reputation", "Calendars", "Conversations"]}
      crumb={["Marketing", "Reputation", "Requests"]}
    >
      <div className="bar">
        <b className="h">Review requests</b>
        <span className="sp" />
        <span className="bt hm">
          {"Last 30 days "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="send" size={14} />
          Send Review Request
        </span>
      </div>
      <div className="tl4">
        {items.map((item, i) => (
          <div key={i} className="tl1">
            <small>{item.note}</small>
            <b>{item.label}</b>
            <em className={item.kind}>{item.mark}</em>
          </div>
        ))}
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        <div className="tr hit" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          <span className="who">
            <Photo name="face-1" alt="" sizes="40px" className="av" />
            Noah Johnson
          </span>
          <span>Cleaning</span>
          <span>Today, 11:10 AM</span>
          <span className="act">
            <span className="str">
              {times(5, (i) => (
                <AppIcon key={i} name="tab-starred" size={14} />
              ))}
            </span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          <span className="who">
            <span className="av b">MR</span>Mei Reyes
          </span>
          <span>Invisalign</span>
          <span>Today, 10:35 AM</span>
          <span className="act">
            <span className="pl">Opened</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          <span className="who">
            <Photo name="face-3" alt="" sizes="40px" className="av" />
            Aria Hill
          </span>
          <span>Veneers</span>
          <span>Yesterday, 4:20 PM</span>
          <span className="act">
            <span className="str">
              {times(5, (i) => (
                <AppIcon key={i} name="tab-starred" size={14} />
              ))}
            </span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          <span className="who">
            <span className="av m">OW</span>Owen Wright
          </span>
          <span>Implant consult</span>
          <span>Yesterday, 2:05 PM</span>
          <span className="act">
            <span className="pl o">Reminder set</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          <span className="who">
            <Photo name="face-7" alt="" sizes="40px" className="av" />
            Rosa Medina
          </span>
          <span>Whitening</span>
          <span>Nov 8, 5:15 PM</span>
          <span className="act">
            <span className="str">
              {times(5, (i) => (
                <AppIcon key={i} name="tab-starred" size={14} />
              ))}
            </span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.1fr 1.3fr 1.2fr" }}>
          <span className="who">
            <span className="av">LC</span>Leo Carter
          </span>
          <span>Checkup</span>
          <span>Nov 8, 3:40 PM</span>
          <span className="act">
            <span className="str">
              {times(4, (i) => (
                <AppIcon key={i} name="tab-starred" size={14} />
              ))}
            </span>
          </span>
        </div>
      </div>
    </AppFrame>
  );
}
