import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "Delivered", label: "3,641", mark: "98.9%" },
  { note: "Opened", label: "1,966", mark: "54%" },
  { note: "Clicked", label: "437", mark: "12%" },
  { note: "Orders from email", label: "86", mark: "$3,870" },
];
const items2 = ["Campaign", "Date", "Status", "People", "Opened"];
const items3 = [
  {
    kind: "hit",
    text: "Holiday boxes are open",
    text2: "Nov 12",
    kind2: "o",
    text3: "Scheduled",
    text4: "1,240",
    text5: "Not yet",
  },
  {
    text: "Last week for holiday orders",
    text2: "Dec 11",
    text3: "Draft",
    text4: "1,240",
    text5: "Not yet",
  },
  {
    text: "Three breads for soup weather",
    text2: "Nov 3",
    kind2: "y",
    text3: "Sent",
    text4: "1,236",
    text5: "48%",
  },
  {
    text: "We are closed on Monday",
    text2: "Oct 26",
    kind2: "y",
    text3: "Sent",
    text4: "1,229",
    text5: "61%",
  },
  {
    text: "Meet Rosa, our new baker",
    text2: "Oct 13",
    kind2: "y",
    text3: "Sent",
    text4: "1,217",
    text5: "52%",
  },
  {
    text: "Early opening on market day",
    text2: "Sep 29",
    kind2: "y",
    text3: "Sent",
    text4: "1,204",
    text5: "46%",
  },
];

export function EmailResultsScreen() {
  return (
    <AppFrame
      label="Email results for a bakery: 3,641 delivered, 54% opened and 86 orders in 90 days"
      business="Hartley Bakehouse"
      on="Marketing"
      recent={["Emails", "Social Planner", "Funnels"]}
      crumb={["Marketing", "Emails", "Statistics"]}
    >
      <div className="bar">
        <b className="h">Email marketing</b>
        <span className="sp" />
        <span className="bt hm">
          {"Last 90 days "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Create campaign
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
        <div className="tr th" style={{ gridTemplateColumns: "2fr .8fr 1fr .9fr .8fr" }}>
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items3.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "2fr .8fr 1fr .9fr .8fr" }}
          >
            <span className="who">
              <AppIcon name="tab-unread" size={17} />
              {item.text}
            </span>
            <span>{item.text2}</span>
            <span className="act">
              <span className={cx("pl", item.kind2)}>{item.text3}</span>
            </span>
            <span>{item.text4}</span>
            <span>{item.text5}</span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
