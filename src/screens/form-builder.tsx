import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { label: "1", mark: "Name", note: "Short answer, required" },
  { label: "2", mark: "Phone", note: "Phone number, required" },
  { kind: "on", label: "3", mark: "What do you need?", note: "Pick one, required" },
  { label: "4", mark: "Add a photo", note: "File" },
  { label: "5", mark: "When suits you?", note: "Date" },
];
const items2 = [
  { text: "Your name" },
  { text: "Phone number" },
  { boxShado: "0 0 0 2px var(--g)", color: "var(--brand-29)", text: "Water heater" },
  { text: "Add a photo" },
  { text: "When suits you?" },
];

export function FormBuilderScreen() {
  return (
    <AppFrame
      label="A form with five questions being set up, and how it looks on a plumbing website"
      business="Northline Plumbing"
      on="Sites"
      recent={["Funnels", "Conversations", "Opportunities"]}
      crumb={["Sites", "Forms", "Ask for a price"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Ask for a price</b>
        <span className="pl y hm">Live on 3 pages</span>
        <span className="sp" />
        <span className="bt hm">Preview</span>
        <span className="bt f">Save</span>
      </div>
      <div className="two2">
        <div className="set hm">
          <div className="fd">
            <small>Questions</small>
            <div className="stp">
              {items.map((item, i) => (
                <span key={i} className={item.kind}>
                  <b>{item.label}</b>
                  <i>
                    {item.mark}
                    <small
                      style={{
                        display: "block",
                        color: "var(--gt)",
                        fontWeight: 400,
                        fontStyle: "normal",
                      }}
                    >
                      {item.note}
                    </small>
                  </i>
                </span>
              ))}
            </div>
          </div>
          <span className="bt hm">
            <AppIcon name="plus" size={14} />
            Add a question
          </span>
          <div className="fd">
            <small>After they send it</small>
            <span>Text Nico, and thank them</span>
          </div>
        </div>
        <div className="prv">
          <div className="web" style={{}}>
            <div className="wbar">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>northline.example/price</span>
            </div>
            <div className="lpg">
              <div className="lpt" style={{ gap: 11 }}>
                <b>Tell us what is dripping</b>
                <p>We reply with a price range the same day.</p>
                {items2.map((item, i) => (
                  <span
                    key={i}
                    className="fi"
                    style={{ boxShadow: item.boxShado, color: item.color }}
                  >
                    {item.text}
                  </span>
                ))}
                <span className="bt f" style={{ background: "#0D4F8B" }}>
                  Ask for a price
                </span>
              </div>
              <Photo
                name="o-plumber"
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              />
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
