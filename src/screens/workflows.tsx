import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = ["Name", "What it does", "Status", "Total", "Active now"];
const items2 = [
  {
    kind: "hit",
    icon: "card-calendar",
    text: "Appointment reminders",
    text2: "Sends a text and an email before each visit",
    text3: "412",
    text4: "38",
  },
  {
    icon: "user-circle",
    text: "New contact setup",
    text2: "Adds tags, owner and welcome text",
    text3: "151",
    text4: "6",
  },
  {
    icon: "cp-payments",
    text: "Invoice reminders",
    text2: "Nudges on day 3, 7 and 14",
    text3: "64",
    text4: "9",
  },
  {
    icon: "cp-documents",
    text: "Quote to signature",
    text2: "Sends it, then checks it was signed",
    text3: "47",
    text4: "5",
  },
  {
    icon: "card-calendar",
    text: "No-show follow-up",
    text2: "Offers a new time the same day",
    text3: "22",
    text4: "3",
  },
  {
    icon: "cp-documents",
    text: "Birthday message",
    text2: "One text on the day",
    text3: "96",
    text4: "0",
  },
  {
    icon: "nav-reporting",
    text: "Monthly report",
    text2: "First of the month, 8:00 AM",
    text3: "11",
    text4: "1",
  },
];

export function WorkflowsScreen() {
  return (
    <AppFrame
      label="Seven routine jobs running as workflows: reminders, new contacts, invoices, signatures, no-shows, birthdays and the monthly report"
      business="Brightfern Dental"
      on="Automations"
      recent={["Workflows", "Tasks", "Invoices"]}
      crumb={["Automations", "Workflows"]}
    >
      <div className="bar">
        <b className="h">Workflows</b>
        <span className="pl y hm">7 running</span>
        <span className="sp" />
        <span className="bt hm">
          <AppIcon name="filter-funnel" size={14} />
          Filters
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Create workflow
        </span>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.5fr 2.2fr 1fr .7fr .7fr" }}>
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items2.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.5fr 2.2fr 1fr .7fr .7fr" }}
          >
            <span className="who">
              <AppIcon name={item.icon} size={18} />
              {item.text}
            </span>
            <span>{item.text2}</span>
            <span className="act">
              <span className="pl y">Published</span>
            </span>
            <span>{item.text3}</span>
            <span>{item.text4}</span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
