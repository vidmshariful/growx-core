import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { site } from "@/content/site";

const list = [
  { fill: "var(--brand-2)", text: "Open 50" },
  { fill: "var(--brand-71)", text: "Won 7" },
  { fill: "var(--brand-90b)", text: "Lost 3" },
];
const vals = [
  { text: "Open", width: "88%", note: "$74.4K" },
  { text: "Won", width: "14%", note: "$12.1K" },
  { text: "Lost", width: "9%", note: "$7.9K" },
];
const items = [
  { width: "100%", mark: "New Lead", note: "38" },
  { width: "74%", mark: "Contacted", note: "28" },
  { width: "50%", mark: "Appointment Booked", note: "19" },
  { width: "27%", mark: "Exam Completed", note: "10" },
  { width: "14%", mark: "Treatment Presented", note: "5" },
];

export function DashboardScreen() {
  return (
    <AppFrame
      label={`The ${site.brand.name} dashboard for a dental office: 60 opportunities, $94.45K in total value and today's appointments`}
      business="Brightfern Dental"
      on="Dashboard"
      recent={["Conversations", "Opportunities", "Calendars"]}
      crumb={["Dashboard"]}
    >
      <div className="bar">
        <span className="bt">
          {"Dashboard "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt g hm">
          <AppIcon name="plus" size={14} />
          New
        </span>
        <span className="sp" />
        <span className="bt">
          <AppIcon name="cp-appointments" size={15} />
          {"Last 30 days "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt hm">Dashboard summary</span>
        <span className="bt hm">
          <AppIcon name="edit-pen" size={14} />
          Edit dashboard
        </span>
      </div>
      <div className="gr">
        <div className="w ph1">
          <div className="hd">
            <span>
              <b>Opportunity status</b>
              <small>(Status change)</small>
            </span>
            <AppIcon name="filter-lines" size={16} />
          </div>
          <div className="wb">
            <span className="sel hm">
              All pipelines
              <AppIcon name="chevron-down-16" size={14} />
            </span>
            <div className="rowd">
              <div className="dn" style={{ width: 132, height: 132 }}>
                <svg viewBox="0 0 132 132" style={{ transform: "rotate(-90deg)" }}>
                  <circle
                    cx="66.0"
                    cy="66.0"
                    r="58.5"
                    fill="none"
                    stroke="var(--brand-2)"
                    strokeWidth="15"
                    strokeDasharray="304.3 367.6"
                    strokeDashoffset="0.0"
                  />
                  <circle
                    cx="66.0"
                    cy="66.0"
                    r="58.5"
                    fill="none"
                    stroke="var(--brand-71)"
                    strokeWidth="15"
                    strokeDasharray="40.9 367.6"
                    strokeDashoffset="-306.3"
                  />
                  <circle
                    cx="66.0"
                    cy="66.0"
                    r="58.5"
                    fill="none"
                    stroke="var(--brand-90b)"
                    strokeWidth="15"
                    strokeDasharray="16.4 367.6"
                    strokeDashoffset="-349.2"
                  />
                </svg>
                <b>60</b>
              </div>
              <ul className="key">
                {list.map((item, i) => (
                  <li key={i}>
                    <i style={{ background: item.fill }} />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="w">
          <div className="hd">
            <span>
              <b>Opportunity value</b>
              <small>(Status change)</small>
            </span>
            <AppIcon name="filter-lines" size={16} />
          </div>
          <div className="wb">
            <span className="sel hm">
              All pipelines
              <AppIcon name="chevron-down-16" size={14} />
            </span>
            <div className="vals">
              {vals.map((item, i) => (
                <div key={i} className="br">
                  <span>{item.text}</span>
                  <em>
                    <i style={{ width: item.width }} />
                  </em>
                  <small>{item.note}</small>
                </div>
              ))}
            </div>
            <p className="tot">
              <small>Total revenue</small>
              <b>$94.45K</b>
            </p>
          </div>
        </div>
        <div className="w">
          <div className="hd">
            <span>
              <b>Conversion rate</b>
              <small>(Status change)</small>
            </span>
            <AppIcon name="filter-lines" size={16} />
          </div>
          <div className="wb">
            <span className="sel hm">
              All pipelines
              <AppIcon name="chevron-down-16" size={14} />
            </span>
            <div className="cen">
              <div className="dn" style={{ width: 132, height: 132 }}>
                <svg viewBox="0 0 132 132" style={{ transform: "rotate(-90deg)" }}>
                  <circle
                    cx="66.0"
                    cy="66.0"
                    r="58.5"
                    fill="none"
                    stroke="var(--brand-2)"
                    strokeWidth="15"
                    strokeDasharray="41.0 367.6"
                    strokeDashoffset="0.0"
                  />
                  <circle
                    cx="66.0"
                    cy="66.0"
                    r="58.5"
                    fill="none"
                    stroke="var(--brand-95c)"
                    strokeWidth="15"
                    strokeDasharray="322.6 367.6"
                    strokeDashoffset="-43.0"
                  />
                </svg>
                <b>11.7%</b>
              </div>
              <p className="tot">
                <small>Won revenue</small>
                <b>$12.12K</b>
              </p>
            </div>
          </div>
        </div>
        <div className="w wide">
          <div className="hd">
            <span>
              <b>Funnel</b>
              <small>(Status change)</small>
            </span>
            <AppIcon name="filter-lines" size={16} />
          </div>
          <div className="wb">
            <span className="sel hm">
              New Patient Pipeline
              <AppIcon name="chevron-down-16" size={14} />
            </span>
            {items.map((item, i) => (
              <div key={i} className="fn">
                <i style={{ width: item.width }}>{item.mark}</i>
                <small>{item.note}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="w ph1">
          <div className="hd">
            <span>
              <b>Appointments</b>
              <small>Today</small>
            </span>
            <AppIcon name="filter-lines" size={16} />
          </div>
          <ul className="al">
            <li>
              <Photo name="face-1" alt="" sizes="40px" className="av" />
              <span>
                <b>Noah Johnson</b>
                <small>Cleaning and checkup</small>
              </span>
              <time>9:20 AM</time>
            </li>
            <li>
              <span className="av b">MR</span>
              <span>
                <b>Mei Reyes</b>
                <small>Invisalign consult</small>
              </span>
              <time>10:40 AM</time>
            </li>
            <li>
              <Photo name="face-3" alt="" sizes="40px" className="av" />
              <span>
                <b>Aria Hill</b>
                <small>Veneers, follow-up</small>
              </span>
              <time>1:15 PM</time>
            </li>
            <li>
              <span className="av m">OW</span>
              <span>
                <b>Owen Wright</b>
                <small>Implant consult</small>
              </span>
              <time>3:00 PM</time>
            </li>
          </ul>
        </div>
      </div>
    </AppFrame>
  );
}
