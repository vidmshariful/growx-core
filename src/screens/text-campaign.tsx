import { AppFrame } from "@/components/AppFrame";

export function TextCampaignScreen() {
  return (
    <AppFrame
      label="A text to 620 people who ordered a holiday box before, scheduled for Thursday at 11:00 AM"
      business="Hartley Bakehouse"
      on="Marketing"
      recent={["Contacts", "Emails", "Social Planner"]}
      crumb={["Marketing", "Text campaigns", "Holiday boxes"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Text campaign</b>
        <span className="pl o hm">Scheduled</span>
        <span className="sp" />
        <span className="bt hm">Send me a test</span>
        <span className="bt f hm">Save</span>
      </div>
      <div className="two2">
        <div className="set hm">
          <div className="fd">
            <small>Who</small>
            <span>Ordered a holiday box before, 620 people</span>
          </div>
          <div className="fd tall">
            <small>Message</small>
            <span>
              {"Hi "}
              <mark>First name</mark>
              {
                ", holiday boxes are open again. Last year you had the pecan pie. Want the same? Order here: "
              }
              <mark>Order link</mark>. Reply STOP to opt out.
            </span>
          </div>
          <div className="fd">
            <small>When</small>
            <span>Thursday, November 12, 11:00 AM</span>
          </div>
          <div className="fd">
            <small>Quiet hours</small>
            <span>Nothing after 8:00 PM</span>
          </div>
          <div className="stt">
            <span>
              <b>620</b>people
            </span>
            <span>
              <b>1</b>text each
            </span>
          </div>
        </div>
        <div className="prv" style={{ placeItems: "center" }}>
          <div className="c-ph">
            <i />
            <header>
              <span className="av b" style={{ width: 44, height: 44 }}>
                HB
              </span>
              <b>Hartley Bakehouse</b>
            </header>
            <small>Thursday 11:00 AM</small>
            <p>
              Hi Dana, holiday boxes are open again. Last year you had the pecan pie. Want the same?
              Order here: hartleybakehouse.example/box. Reply STOP to opt out.
            </p>
            <p className="me">Same again please, and one more for my mom</p>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
