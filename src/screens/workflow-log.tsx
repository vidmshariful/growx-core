import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = ["Contact", "Workflow", "Last step", "When", "Status"];
const items2 = [
  {
    kind: "hit",
    photo: "face-3",
    text: "Joanne Pell",
    items: ["Quote follow-up", "Text sent", "Today, 9:00 AM"],
    kind2: "y",
    text2: "Done",
  },
  {
    photo: "face-5",
    text: "Dana Whitlock",
    items: ["New lead welcome", "Email sent", "Today, 7:42 AM"],
    kind2: "y",
    text2: "Done",
  },
  {
    photo: "face-1",
    text: "Omar Hill",
    items: ["Quote follow-up", "Waiting 3 days", "Next: Friday"],
    text2: "Waiting",
  },
];
const items3 = [
  {
    kind: "b",
    text: "TM",
    text2: "Theo Marsh",
    items: ["Invoice reminder", "Paid, so it stopped", "Yesterday, 6:15 PM"],
    kind2: "o",
    text3: "Stopped",
  },
  {
    kind: "p",
    text: "PT",
    text2: "Priya Torres",
    items: ["Site visit reminder", "Text sent", "Yesterday, 2:00 PM"],
    kind2: "y",
    text3: "Done",
  },
];
const items4 = ["New lead welcome", "Replied, so it stopped", "Yesterday, 1:20 PM"];
const items5 = ["Six month check-in", "Email sent", "Yesterday, 9:00 AM"];

export function WorkflowLogScreen() {
  return (
    <AppFrame
      label="A list of every automation step that ran, for whom, and when it stopped"
      business="Oakline Remodeling"
      on="Automations"
      recent={["Workflows", "Conversations", "Contacts"]}
      crumb={["Automations", "Workflows", "History"]}
    >
      <div className="bar">
        <b className="h">What ran</b>
        <span className="sp" />
        <span className="bt hm">
          {"All workflows "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt hm">
          {"Last 7 days "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
      </div>
      <div className="tl4">
        <div className="tl1">
          <small>Steps run</small>
          <b>486</b>
          <em>In 7 days</em>
        </div>
        <div className="tl1">
          <small>Texts and emails</small>
          <b>212</b>
          <em />
        </div>
        <div className="tl1">
          <small>Stopped by a reply</small>
          <b>39</b>
          <em className="y">Handed to a person</em>
        </div>
        <div className="tl1">
          <small>Errors</small>
          <b>0</b>
          <em className="y" />
        </div>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.3fr 1.3fr 1.5fr 1.3fr .8fr" }}>
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items2.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.3fr 1.3fr 1.5fr 1.3fr .8fr" }}
          >
            <span className="who">
              <Photo name={item.photo} alt="" sizes="40px" className="av" />
              {item.text}
            </span>
            {item.items.map((sub, j) => (
              <span key={j}>{sub}</span>
            ))}
            <span className="act">
              <span className={cx("pl", item.kind2)}>{item.text2}</span>
            </span>
          </div>
        ))}
        {items3.map((item, i) => (
          <div
            key={i}
            className="tr"
            style={{ gridTemplateColumns: "1.3fr 1.3fr 1.5fr 1.3fr .8fr" }}
          >
            <span className="who">
              <span className={cx("av", item.kind)}>{item.text}</span>
              {item.text2}
            </span>
            {item.items.map((sub, j) => (
              <span key={j}>{sub}</span>
            ))}
            <span className="act">
              <span className={cx("pl", item.kind2)}>{item.text3}</span>
            </span>
          </div>
        ))}
        <div className="tr" style={{ gridTemplateColumns: "1.3fr 1.3fr 1.5fr 1.3fr .8fr" }}>
          <span className="who">
            <Photo name="face-9" alt="" sizes="40px" className="av" />
            Grace Adams
          </span>
          {items4.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
          <span className="act">
            <span className="pl o">Stopped</span>
          </span>
        </div>
        <div className="tr" style={{ gridTemplateColumns: "1.3fr 1.3fr 1.5fr 1.3fr .8fr" }}>
          <span className="who">
            <span className="av m">LO</span>Lena Ortiz
          </span>
          {items5.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
          <span className="act">
            <span className="pl y">Done</span>
          </span>
        </div>
      </div>
    </AppFrame>
  );
}
