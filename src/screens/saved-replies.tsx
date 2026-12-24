import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";

const items = [
  { kind: "on", text: "Prices for a cleaning", note: "Used 41 times" },
  { text: "Where to park", note: "Used 38 times" },
  { text: "What to bring first time", note: "Used 33 times" },
  { text: "We take your insurance", note: "Used 29 times" },
  { text: "Moving a visit", note: "Used 22 times" },
  { text: "Holiday hours", note: "Used 9 times" },
];
const items2 = ["Text", "Email", "Web chat"];

export function SavedRepliesScreen() {
  return (
    <AppFrame
      label="Saved replies: six ready answers, with the one for cleaning prices open"
      business="Brightfern Dental"
      on="CRM"
      recent={["Conversations", "Contacts", "Calendars"]}
      crumb={["CRM", "Conversations", "Saved replies"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Saved replies</b>
        <span className="sp" />
        <span className="bt hm">
          {"All folders "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f">
          <AppIcon name="plus" size={14} />
          New reply
        </span>
      </div>
      <div className="two2">
        <div className="set hm" style={{ gap: 8 }}>
          {items.map((item, i) => (
            <div key={i} className="stp">
              <span
                className={item.kind}
                style={{ display: "grid", gap: 1, justifyItems: "start" }}
              >
                {item.text}
                <small style={{ color: "var(--gt)", fontWeight: 400 }}>{item.note}</small>
              </span>
            </div>
          ))}
        </div>
        <div className="prv" style={{ placeItems: "center" }}>
          <div
            className="pst"
            style={{ width: 430, padding: "22px 24px", display: "grid", gap: 16 }}
          >
            <div className="fd">
              <small>Name</small>
              <span>Prices for a cleaning</span>
            </div>
            <div className="fd tall">
              <small>Message</small>
              <span>
                {"Hi "}
                <mark>First name</mark>
                {
                  ", a cleaning is $129 and takes about 50 minutes. That covers the exam. If you like, pick a time here: "
                }
                <mark>Booking link</mark>
              </span>
            </div>
            <div className="fd">
              <small>Works in</small>
              <span className="tn">
                {items2.map((item, i) => (
                  <i key={i} className="on">
                    {item}
                  </i>
                ))}
              </span>
            </div>
            <div className="stt">
              <span>
                <b>41</b>times used
              </span>
              <span>
                <b>27</b>booked after
              </span>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
