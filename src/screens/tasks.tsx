import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  {
    note: "Done today",
    items: [
      {
        kind: "dn1",
        label: "Reminder texts for Tuesday",
        note: "12 people, 8:00 AM",
        mark: "Workflow",
      },
      {
        kind: "dn1",
        label: "Tag and assign 6 new contacts",
        note: "From calls and web chat",
        mark: "Workflow",
      },
      {
        kind: "dn1",
        label: "Send estimate to Omar Hill",
        note: "Signed at 11:42 AM",
        mark: "Workflow",
      },
      { kind: "dn1", label: "Nudge on invoice INV-0410", note: "Text and email", mark: "Workflow" },
      {
        kind: "dn1",
        label: "No-show, new time offered",
        note: "Gavin picked Thursday, 9:00 AM",
        mark: "Workflow",
      },
    ],
  },
  {
    note: "For a person",
    items: [
      { label: "Call Priya about her review", note: "Due today", mark: "Elena", kind: "" },
      { label: "Approve the holiday hours text", note: "Due tomorrow", mark: "Elena" },
      { label: "Order gloves and masks", note: "Due Friday", mark: "Mia" },
    ],
  },
];

export function TasksScreen() {
  return (
    <AppFrame
      label="Today in tasks: five routine jobs already done by workflows, and three left for a person"
      business="Brightfern Dental"
      on="CRM"
      recent={["Tasks", "Workflows", "Calendars"]}
      crumb={["CRM", "Contacts", "Tasks"]}
    >
      <div className="bar">
        <b className="h">Tasks</b>
        <span className="pl y hm">5 of 8 done</span>
        <span className="sp" />
        <span className="bt hm">
          {"Today "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Add task
        </span>
      </div>
      <div className="tks">
        {items.map((item, i) => (
          <div key={i} className="tkg">
            <small>{item.note}</small>
            {item.items.map((sub, j) => (
              <div key={j} className={cx("tk", sub.kind)}>
                <i />
                <span>
                  <b>{sub.label}</b>
                  <small>{sub.note}</small>
                </span>
                <em>{sub.mark}</em>
              </div>
            ))}
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
