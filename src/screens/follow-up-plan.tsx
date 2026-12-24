import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";

export function FollowUpPlanScreen() {
  return (
    <AppFrame
      label="The follow-up plan in the app: a text after one day, an email three days later, and it stops when the customer replies"
      business="Oakline Remodeling"
      on="Automations"
      recent={["Workflows", "Opportunities", "Conversations"]}
      crumb={["Automations", "Workflows", "Quote follow-up"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Quote follow-up</b>
        <span className="sp" />
        <span className="pl y">Published</span>
        <span className="bt hm">Test workflow</span>
        <span className="bt f hm">Save</span>
      </div>
      <div className="fw">
        <div className="cvs">
          <div className="nd g">
            <AppIcon name="cp-documents" size={18} />
            <span>
              <b>Quote sent</b>
              <small>Starts when a quote goes out</small>
            </span>
          </div>
          <u />
          <div className="nd">
            <AppIcon name="cp-appointments" size={18} />
            <span>
              <b>Wait 1 day</b>
              <small>Skips Sundays</small>
            </span>
          </div>
          <u />
          <div className="nd on">
            <AppIcon name="card-sms" size={18} />
            <span>
              <b>Text message</b>
              <small>Did the quote make sense?</small>
            </span>
          </div>
          <u />
          <div className="nd">
            <AppIcon name="cp-appointments" size={18} />
            <span>
              <b>Wait 3 days</b>
            </span>
          </div>
          <u />
          <div className="nd">
            <AppIcon name="tab-unread" size={18} />
            <span>
              <b>Email</b>
              <small>A photo of a job like theirs</small>
            </span>
          </div>
          <u />
          <div className="nd y">
            <AppIcon name="reply" size={18} />
            <span>
              <b>They reply</b>
              <small>Stop, and tell Ben</small>
            </span>
          </div>
          <span className="end">END</span>
        </div>
        <div className="pnl hm">
          <div className="ch">
            <b>Text message</b>
            <AppIcon name="cp-close" size={15} />
          </div>
          <div className="fd">
            <small>Action name</small>
            <span>First nudge</span>
          </div>
          <div className="fd tall">
            <small>Message</small>
            <span>
              {"Hi "}
              <mark>First name</mark>
              {", it is Ben at Oakline. Did the quote for your "}
              <mark>Project</mark>
              {" make sense? Happy to go through it or change anything."}
            </span>
          </div>
          <div className="fd">
            <small>Send between</small>
            <span>9:00 AM and 6:00 PM</span>
          </div>
          <div className="fd">
            <small>Stop if</small>
            <span>They reply, book or say stop</span>
          </div>
          <div className="stt">
            <span>
              <b>128</b>sent
            </span>
            <span>
              <b>71</b>replied
            </span>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
