import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "People who found you", label: "1,438", mark: "Up 9%" },
  { note: "Bookings", label: "115", mark: "8% of them" },
  { note: "Money", label: "$46,200", mark: "Up 14%" },
  { note: "Best source", label: "Word of mouth", mark: "32% book" },
];
const items2 = ["Source", "Visits", "Bookings", "Booked", "Money"];
const items3 = [
  {
    kind: "hit",
    items: [
      { kind: "who", text: "Word of mouth" },
      { text: "96" },
      { text: "31" },
      { text: "32%" },
    ],
    label: "$16,900",
  },
  {
    items: [
      { kind: "who", text: "Google search" },
      { text: "412" },
      { text: "38" },
      { text: "9%" },
    ],
    label: "$11,400",
  },
  {
    items: [{ kind: "who", text: "Email" }, { text: "148" }, { text: "21" }, { text: "14%" }],
    label: "$8,200",
  },
  {
    items: [{ kind: "who", text: "The van" }, { text: "54" }, { text: "9" }, { text: "17%" }],
    label: "$5,700",
  },
  {
    items: [{ kind: "who", text: "Instagram" }, { text: "640" }, { text: "12" }, { text: "2%" }],
    label: "$3,100",
  },
  {
    items: [{ kind: "who", text: "Flyers" }, { text: "88" }, { text: "4" }, { text: "5%" }],
    label: "$900",
  },
];

export function LeadSourcesScreen() {
  return (
    <AppFrame
      label="Six sources with visits, bookings and money for each in November"
      business="Northline Plumbing"
      on="Reporting"
      recent={["Reports", "Contacts", "Funnels"]}
      crumb={["Reporting", "Attribution"]}
    >
      <div className="bar">
        <b className="h">Where customers came from</b>
        <span className="sp" />
        <span className="bt hm">
          {"November 2026 "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt hm">
          {"First visit "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
      </div>
      <div className="tl4">
        {items.map((item, i) => (
          <div key={i} className="tl1">
            <small>{item.note}</small>
            <b>{item.label}</b>
            <em className="y">{item.mark}</em>
          </div>
        ))}
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.5fr .8fr .8fr .8fr 1fr" }}>
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items3.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.5fr .8fr .8fr .8fr 1fr" }}
          >
            {item.items.map((sub, j) => (
              <span key={j} className={sub.kind}>
                {sub.text}
              </span>
            ))}
            <span>
              <b>{item.label}</b>
            </span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
