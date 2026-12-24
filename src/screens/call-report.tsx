import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "Calls", label: "262", mark: "From 5 numbers" },
  { note: "Picked up", label: "242", kind: "y", mark: "92%" },
];
const items2 = ["Name", "Where it is", "Number", "Calls", "Picked up", "New customers"];
const items3 = [
  {
    kind: "hit",
    text: "Main number",
    text2: "On your website",
    text3: "(737) 555-0100",
    label: "118",
    text4: "109",
    kind2: "y",
    text5: "31 new",
  },
  {
    text: "Google profile",
    text2: "Search and maps",
    text3: "(737) 555-0111",
    label: "76",
    text4: "71",
    kind2: "y",
    text5: "24 new",
  },
  {
    text: "The van",
    text2: "Painted on the side",
    text3: "(737) 555-0122",
    label: "41",
    text4: "37",
    kind2: "y",
    text5: "12 new",
  },
  {
    text: "Front window",
    text2: "Sticker by the door",
    text3: "(737) 555-0133",
    label: "18",
    text4: "17",
    text5: "6 new",
  },
  {
    text: "Spring flyer",
    text2: "2,000 printed",
    text3: "(737) 555-0144",
    label: "9",
    text4: "8",
    kind2: "o",
    text5: "1 new",
  },
];

export function CallReportScreen() {
  return (
    <AppFrame
      label="The call report: five phone numbers, where each one is shown, and how many new customers each one brought"
      business="Brightfern Dental"
      on="Reporting"
      recent={["Reports", "Conversations", "Contacts"]}
      crumb={["Reporting", "Call Report"]}
    >
      <div className="bar">
        <b className="h">Call report</b>
        <span className="sp" />
        <span className="bt hm">
          {"Last 30 days "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Add a number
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
          <small>Average length</small>
          <b>2m 06s</b>
          <em />
        </div>
        <div className="tl1">
          <small>New customers</small>
          <b>74</b>
          <em className="y">28% of calls</em>
        </div>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.3fr 1.3fr 1.2fr .6fr .7fr 1fr" }}>
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items3.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.3fr 1.3fr 1.2fr .6fr .7fr 1fr" }}
          >
            <span className="who">
              <AppIcon name="card-phone" size={17} />
              {item.text}
            </span>
            <span>{item.text2}</span>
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
