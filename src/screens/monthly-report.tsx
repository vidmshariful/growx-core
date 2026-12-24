import { AppFrame } from "@/components/AppFrame";

const items = [
  { note: "Booked visits", label: "307", kind: "y", mark: "Up 12%" },
  { note: "New patients", label: "58", kind: "y", mark: "Up 9" },
  { note: "Revenue", label: "$94.4K", kind: "y", mark: "Up 7%" },
  { note: "Hours of admin saved", label: "31", mark: "Estimate" },
];
const items2 = [
  { note: "62", height: "62%", mark: "Week 1" },
  { note: "78", height: "78%", mark: "Week 2" },
  { note: "71", height: "71%", mark: "Week 3" },
  { note: "96", height: "96%", mark: "Week 4" },
];
const list = [
  { label: "Reminders sent", note: "No-shows down to 3%", time: "214" },
  { label: "New contacts filed", note: "All tagged and assigned", time: "151" },
  { label: "Invoices sent", note: "61 paid", time: "64" },
  { label: "Documents signed", note: "2 still open", time: "18" },
  { label: "Messages answered", note: "31 passed to you", time: "388" },
];

export function MonthlyReportScreen() {
  return (
    <AppFrame
      label="The November report: 307 booked visits, 58 new patients and a list of the admin that got done"
      business="Brightfern Dental"
      on="Reporting"
      recent={["Reports", "Workflows", "Invoices"]}
      crumb={["Reporting", "Reports", "November report"]}
    >
      <div className="bar">
        <b className="h">November report</b>
        <span className="sp" />
        <span className="pl hm">Emailed Dec 1, 8:00 AM</span>
        <span className="bt hm">Download</span>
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
      <div className="gr2">
        <div className="w hm">
          <div className="hd">
            <span>
              <b>Visits booked</b>
              <small>By week</small>
            </span>
          </div>
          <div className="wb cb">
            {items2.map((item, i) => (
              <span key={i}>
                <small>{item.note}</small>
                <i style={{ height: item.height }} />
                <u>{item.mark}</u>
              </span>
            ))}
          </div>
        </div>
        <div className="w">
          <div className="hd">
            <span>
              <b>Work that got done</b>
              <small>November</small>
            </span>
          </div>
          <ul className="al dnl">
            {list.map((item, i) => (
              <li key={i}>
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
                <time>{item.time}</time>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AppFrame>
  );
}
