import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";

const items = [
  { note: "Customer", text: "Joanne Pell" },
  { note: "Valid until", text: "December 4, 2026" },
  { note: "Deposit when signed", text: "30%, $5,250" },
  { note: "Sign with", text: "Name and date, on any phone" },
];
const items2 = [
  { text: "Take out old kitchen", mark: "1", label: "$1,800" },
  { text: "Cabinets, fitted", mark: "14", label: "$7,350" },
  { text: "Counter, white oak", mark: "22 sq ft", label: "$3,960" },
  { text: "Sink and tap", mark: "1", label: "$890" },
  { text: "Electrics and lights", mark: "1", label: "$2,100" },
  { text: "Paint and finish", mark: "1", label: "$1,400" },
];

export function EstimateScreen() {
  return (
    <AppFrame
      label="An estimate for a kitchen remodel, $17,500, opened by the customer and waiting for a signature"
      business="Oakline Remodeling"
      on="Commerce"
      recent={["Opportunities", "Invoices", "Contacts"]}
      crumb={["Commerce", "Documents", "Estimate 0148"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Estimate 0148</b>
        <span className="pl o hm">Waiting for signature</span>
        <span className="sp" />
        <span className="bt hm">Download</span>
        <span className="bt f">
          <AppIcon name="send" size={14} />
          Send again
        </span>
      </div>
      <div className="two2">
        <div className="set hm">
          {items.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
          <div className="fd">
            <small>What happened</small>
            <ul className="log" style={{ padding: 0 }}>
              <li>
                <b>Sent by text</b>
                <small>Today, 11:20 AM</small>
              </li>
              <li>
                <b>Opened</b>
                <small>Today, 11:34 AM</small>
              </li>
            </ul>
          </div>
        </div>
        <div className="prv" style={{ placeItems: "start center", overflow: "hidden" }}>
          <div className="pst p-doc">
            <header>
              <b>Oakline Remodeling</b>
              <span>Estimate 0148</span>
            </header>
            <strong className="h5">Kitchen remodel for Joanne Pell</strong>
            {items2.map((item, i) => (
              <p key={i}>
                <span>{item.text}</span>
                <i>{item.mark}</i>
                <b>{item.label}</b>
              </p>
            ))}
            <footer>
              <span>Total</span>
              <b>$17,500</b>
            </footer>
            <div className="p-sg">
              <small>Sign here</small>
              <u />
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
