import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";

const items = ["Contact name", "Last job", "Last visit", "Where it stands", "Channel"];

export function PastCustomersScreen() {
  return (
    <AppFrame
      label="A list of past customers with no job in twelve months, showing who was contacted and who replied"
      business="Oakline Remodeling"
      on="CRM"
      recent={["Contacts", "Opportunities", "Workflows"]}
      crumb={["CRM", "Contacts", "Smart Lists"]}
    >
      <div className="ttl">
        <span>
          <b>Past customers, no job in 12 months</b>
          <small className="hm">A saved list. New names join it by themselves.</small>
        </span>
        <span className="pl y hm">214 contacts</span>
        <span className="bt hm">
          <AppIcon name="conv-import" size={14} />
          Import
        </span>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        <div className="tr hit" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <Photo name="face-2" alt="" sizes="40px" className="av" />
            Ruth Foster
          </span>
          <span>Deck stain</span>
          <span>Mar 2025</span>
          <span className="act">
            <span className="pl y">Replied, wants a visit</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <span className="av b">CO</span>Carter Ortiz
          </span>
          <span>Fence repair</span>
          <span>Jan 2025</span>
          <span className="act">
            <span className="pl">Text sent</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <Photo name="face-3" alt="" sizes="40px" className="av" />
            Amelia Park
          </span>
          <span>Kitchen remodel</span>
          <span>Nov 2024</span>
          <span className="act">
            <span className="pl y">Booked, Nov 18</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <span className="av m">LT</span>Leo Taylor
          </span>
          <span>Gutter work</span>
          <span>Oct 2024</span>
          <span className="act">
            <span className="pl">Text sent</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <Photo name="face-9" alt="" sizes="40px" className="av" />
            Natalie Foster
          </span>
          <span>New front door</span>
          <span>Sep 2024</span>
          <span className="act">
            <span className="pl y">Asked for a price</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <span className="av p">HF</span>Hiro Flores
          </span>
          <span>Bathroom</span>
          <span>Aug 2024</span>
          <span className="act">
            <span className="pl">Email sent</span>
          </span>
          <span>
            <AppIcon name="tab-unread" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <Photo name="face-7" alt="" sizes="40px" className="av" />
            Olivia Williams
          </span>
          <span>Porch repair</span>
          <span>Jul 2024</span>
          <span className="act">
            <span className="pl o">Said no thanks</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.5fr 1.2fr 1fr 1.5fr .5fr" }}>
          <span className="who">
            <span className="av">HR</span>Henry Rivera
          </span>
          <span>Window trim</span>
          <span>Jun 2024</span>
          <span className="act">
            <span className="pl">Text sent</span>
          </span>
          <span>
            <AppIcon name="card-sms" size={15} />
          </span>
        </div>
      </div>
    </AppFrame>
  );
}
