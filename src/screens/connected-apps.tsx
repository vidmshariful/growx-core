import { AppIcon } from "@/components/Icon";
import { AppLogo } from "@/components/Logo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = ["App", "Account", "What moves", "Last update", "Status"];
const items2 = [
  {
    kind: "hit",
    logo: "google-calendar",
    text: "Google Calendar",
    items: ["nico@northline.example", "Both ways", "2 minutes ago"],
    kind2: "y",
    text2: "Connected",
  },
  {
    logo: "google-gmail",
    text: "Gmail",
    items: ["office@northline.example", "Both ways", "Just now"],
    kind2: "y",
    text2: "Connected",
  },
  {
    logo: "stripe-s",
    text: "Stripe",
    items: ["Northline Plumbing LLC", "Payments in", "2:14 PM"],
    kind2: "y",
    text2: "Connected",
  },
  {
    logo: "quickbooks",
    text: "QuickBooks",
    items: ["Northline books", "Invoices out", "1:00 PM"],
    kind2: "y",
    text2: "Connected",
  },
  {
    logo: "facebook",
    text: "Facebook",
    items: ["Northline Plumbing page", "Posts and reviews", "Today, 9:00 AM"],
    kind2: "y",
    text2: "Connected",
  },
  {
    logo: "slack-icon",
    text: "Slack",
    items: ["#new-jobs", "Alerts out", "11:20 AM"],
    kind2: "y",
    text2: "Connected",
  },
  {
    logo: "zoom-icon",
    text: "Zoom",
    items: ["Not signed in", "Video links", "Never"],
    text2: "Connect",
  },
];

export function ConnectedAppsScreen() {
  return (
    <AppFrame
      label="Six connected apps with the account, what moves and when each was last updated"
      business="Northline Plumbing"
      on=""
      recent={["Contacts", "Invoices", "Workflows"]}
      crumb={["Settings", "Integrations"]}
    >
      <div className="bar">
        <b className="h">Connected apps</b>
        <span className="pl y hm">6 working</span>
        <span className="sp" />
        <span className="bt hm">API keys</span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Add an app
        </span>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.3fr 1.6fr 1.2fr 1fr .8fr" }}>
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items2.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.3fr 1.6fr 1.2fr 1fr .8fr" }}
          >
            <span className="who">
              <AppLogo name={item.logo} alt="" className="lg" />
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
      </div>
    </AppFrame>
  );
}
