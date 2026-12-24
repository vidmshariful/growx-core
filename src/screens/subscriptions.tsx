import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "Active", label: "42", mark: "3 new this month" },
  { note: "Every month", label: "$1,338", mark: "Comes in by itself" },
];
const items2 = [
  { note: "Card runs out soon", label: "2", kind: "o", mark: "A text went out" },
  { note: "Paused", label: "1", mark: "Back in March" },
];
const items3 = ["Customer", "Plan", "Each month", "Next payment", "Status"];
const items4 = [
  { kind: "hit", photo: "face-4", text: "Marcus Reed" },
  { photo: "face-9", text: "Grace Adams" },
];
const items5 = [
  {
    kind: "p",
    text: "HF",
    text2: "Hiro Flores",
    text3: "Yearly care plan",
    label: "$29.00",
    text4: "Dec 8",
    kind2: "y",
    text5: "Active",
  },
  {
    kind: "m",
    text: "KP",
    text2: "Kenji Park",
    text3: "Care plan plus filters",
    label: "$44.00",
    text4: "Paused",
    text5: "Back in March",
  },
];

export function SubscriptionsScreen() {
  return (
    <AppFrame
      label="Forty two customers on a monthly care plan, with the next payment date for each"
      business="Northline Plumbing"
      on="Commerce"
      recent={["Invoices", "Contacts", "Workflows"]}
      crumb={["Commerce", "Payments", "Subscriptions"]}
    >
      <div className="bar">
        <b className="h">Subscriptions</b>
        <span className="sp" />
        <span className="bt hm">
          {"All plans "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          New subscription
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
        {items2.map((item, i) => (
          <div key={i} className="tl1">
            <small>{item.note}</small>
            <b>{item.label}</b>
            <em className={item.kind}>{item.mark}</em>
          </div>
        ))}
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.4fr 1.3fr .8fr .9fr 1.2fr" }}>
          {items3.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items4.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.4fr 1.3fr .8fr .9fr 1.2fr" }}
          >
            <span className="who">
              <Photo name={item.photo} alt="" sizes="40px" className="av" />
              {item.text}
            </span>
            <span>Yearly care plan</span>
            <span>
              <b>$29.00</b>
            </span>
            <span>Dec 1</span>
            <span className="act">
              <span className="pl y">Active</span>
            </span>
          </div>
        ))}
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.3fr .8fr .9fr 1.2fr" }}>
          <span className="who">
            <span className="av b">LC</span>Leo Carter
          </span>
          <span>Care plan plus filters</span>
          <span>
            <b>$44.00</b>
          </span>
          <span>Dec 3</span>
          <span className="act">
            <span className="pl y">Active</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.4fr 1.3fr .8fr .9fr 1.2fr" }}>
          <span className="who">
            <Photo name="face-7" alt="" sizes="40px" className="av" />
            Nora Green
          </span>
          <span>Yearly care plan</span>
          <span>
            <b>$29.00</b>
          </span>
          <span>Dec 4</span>
          <span className="act">
            <span className="pl o">Card runs out soon</span>
          </span>
        </div>
        {items5.map((item, i) => (
          <div
            key={i}
            className="tr"
            style={{ gridTemplateColumns: "1.4fr 1.3fr .8fr .9fr 1.2fr" }}
          >
            <span className="who">
              <span className={cx("av", item.kind)}>{item.text}</span>
              {item.text2}
            </span>
            <span>{item.text3}</span>
            <span>
              <b>{item.label}</b>
            </span>
            <span>{item.text4}</span>
            <span className="act">
              <span className={cx("pl", item.kind2)}>{item.text5}</span>
            </span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
