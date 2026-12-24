import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { kind: "on", icon: "nav-sites", label: "A form is sent", note: "From any page on your site" },
  { icon: "cp-appointments", label: "A visit is booked", note: "Or moved, or missed" },
  { icon: "cp-documents", label: "A quote is signed", note: "Or opened, or runs out" },
  { icon: "cp-payments", label: "An invoice is paid", note: "Or is three days late" },
  { icon: "card-tag", label: "A tag is added", note: "To one person or a list" },
  { icon: "card-calendar", label: "It is their birthday", note: "Or any date you keep" },
];
const items2 = [
  { note: "Which form?", text: "Ask for a price" },
  { note: "Only when", text: "What do you need? is Kitchen" },
  { note: "Then", text: "Send a text, make a card, tell Ben" },
];

export function WorkflowBuilderScreen() {
  return (
    <AppFrame
      label="Choosing what starts a new workflow: a form, a booking, a signature, a payment, a tag or a birthday"
      business="Oakline Remodeling"
      on="Automations"
      recent={["Workflows", "Contacts", "Opportunities"]}
      crumb={["Automations", "Workflows", "New workflow"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">New workflow</b>
        <span className="sp" />
        <span className="bt hm">Start from a recipe</span>
        <span className="bt f">Continue</span>
      </div>
      <div className="fw">
        <div
          className="cvs"
          style={{ justifyContent: "flex-start", padding: "26px 30px", gap: 18 }}
        >
          <b className="h" style={{ alignSelf: "flex-start" }}>
            What should start it?
          </b>
          <div className="a-tr">
            {items.map((item, i) => (
              <div key={i} className={cx("nd", item.kind)}>
                <AppIcon name={item.icon} size={18} />
                <span>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="pnl hm">
          <div className="ch">
            <b>A form is sent</b>
            <AppIcon name="cp-close" size={15} />
          </div>
          {items2.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
          <div className="stt">
            <span>
              <b>74</b>last month
            </span>
            <span>
              <b>11</b>matched
            </span>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
