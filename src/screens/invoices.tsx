import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "Paid", label: "$11,679", kind: "y", mark: "4 invoices" },
  { note: "Due", label: "$129", mark: "1 invoice" },
];
const items2 = ["Customer", "Invoice", "Amount", "Sent", "Status"];
const items3 = [
  { kind: "hit", photo: "face-1", text: "Noah Johnson", text2: "INV-0412", label: "$129.00" },
  { photo: "face-3", text: "Aria Hill", text2: "INV-0411", label: "$6,400.00" },
];

export function InvoicesScreen() {
  return (
    <AppFrame
      label="Invoices this month: four paid, one due and one late with a reminder already sent"
      business="Brightfern Dental"
      on="Commerce"
      recent={["Invoices", "Workflows", "Tasks"]}
      crumb={["Commerce", "Payments", "Invoices"]}
    >
      <div className="bar">
        <b className="h">Invoices</b>
        <span className="sp" />
        <span className="bt hm">
          {"This month "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          New invoice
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
        <div className="tl1">
          <small>Late</small>
          <b>$4,200</b>
          <em className="o">Reminder sent</em>
        </div>
        <div className="tl1">
          <small>Average time to pay</small>
          <b>2.4 days</b>
          <em className="y">Was 11 days</em>
        </div>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.4fr 1fr 1fr .8fr 1.2fr" }}>
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items3.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.4fr 1fr 1fr .8fr 1.2fr" }}
          >
            <span className="who">
              <Photo name={item.photo} alt="" sizes="40px" className="av" />
              {item.text}
            </span>
            <span>{item.text2}</span>
            <span>
              <b>{item.label}</b>
            </span>
            <span>Nov 9</span>
            <span className="act">
              <span className="pl y">Paid</span>
            </span>
          </div>
        ))}
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1fr 1fr .8fr 1.2fr" }}>
          <span className="who">
            <span className="av m">OW</span>Owen Wright
          </span>
          <span>INV-0410</span>
          <span>
            <b>$4,200.00</b>
          </span>
          <span>Nov 8</span>
          <span className="act">
            <span className="pl o">Reminder sent</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1fr 1fr .8fr 1.2fr" }}>
          <span className="who">
            <Photo name="face-7" alt="" sizes="40px" className="av" />
            Rosa Medina
          </span>
          <span>INV-0409</span>
          <span>
            <b>$350.00</b>
          </span>
          <span>Nov 8</span>
          <span className="act">
            <span className="pl y">Paid</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1fr 1fr .8fr 1.2fr" }}>
          <span className="who">
            <span className="av b">KP</span>Kenji Park
          </span>
          <span>INV-0408</span>
          <span>
            <b>$129.00</b>
          </span>
          <span>Nov 7</span>
          <span className="act">
            <span className="pl">Due Friday</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1fr 1fr .8fr 1.2fr" }}>
          <span className="who">
            <Photo name="face-2" alt="" sizes="40px" className="av" />
            Emily Young
          </span>
          <span>INV-0407</span>
          <span>
            <b>$4,800.00</b>
          </span>
          <span>Nov 6</span>
          <span className="act">
            <span className="pl y">Paid</span>
          </span>
        </div>
      </div>
    </AppFrame>
  );
}
