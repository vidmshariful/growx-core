import { Fragment, type ReactNode } from "react";
import { AppIcon } from "./Icon";
import { Logo } from "./Logo";
import { Photo } from "./Photo";

const menu = [
  ["Dashboard", "nav-dashboard"],
  ["AI", "nav-ai"],
  ["CRM", "nav-crm"],
  ["Automations", "nav-automations"],
  ["Marketing", "nav-marketing"],
  ["Sites", "nav-sites"],
  ["Reporting", "nav-reporting"],
  ["Commerce", "nav-commerce"],
  ["Client Apps", "nav-client-apps"],
];

const recentIcons: Record<string, string> = {
  Conversations: "nav-conversations",
  Opportunities: "rec-list",
  Calendars: "cp-appointments",
  "Voice AI": "cp-ai",
  "Chat Widget": "ch-livechat",
  Workflows: "rec-workflows",
  Contacts: "user-circle",
  Reputation: "tab-starred",
  Reports: "nav-reporting",
  Funnels: "nav-sites",
  "Social Planner": "nav-marketing",
  Emails: "tab-unread",
  Tasks: "cp-tasks",
  Invoices: "cp-payments",
};

/** The demo businesses in the app pictures: initials, and who is signed in. */
const businesses: Record<string, [string, string]> = {
  "Brightfern Dental": ["BD", "face-elena"],
  "Oakline Remodeling": ["OR", "face-ben"],
  "Hartley Bakehouse": ["HB", "face-sam"],
  "Maison Velune": ["MV", "face-2"],
  "Northline Plumbing": ["NP", "face-nico"],
  "Copper Kettle Coffee": ["CK", "face-theo"],
};

function MenuItem({ name, icon, on }: { name: string; icon: string; on?: boolean }) {
  return (
    <span className={on ? "a on" : "a"}>
      <AppIcon name={icon} />
      {name}
    </span>
  );
}

/** The frame around every picture of the app: menu on the left, bar on top. Screen readers hear one sentence. */
export function AppFrame(props: {
  label: string;
  business: string;
  on: string;
  recent: string[];
  crumb: string[];
  flat?: boolean;
  children: ReactNode;
}) {
  const [initials, face] = businesses[props.business];
  const last = props.crumb.length - 1;
  return (
    <div className="gx" role="img" aria-label={props.label}>
      <div className="side">
        <div className="lgo">
          <Logo alt="" />
          <AppIcon name="sidebar-collapse" />
        </div>
        <div className="swt">
          <i>{initials}</i>
          <b>{props.business}</b>
          <AppIcon name="chevron-down-16" size={14} />
        </div>
        <div className="rec">
          <span>Recents</span>
          <span>View all</span>
        </div>
        <div className="menu">
          {props.recent.map((name) => (
            <MenuItem key={name} name={name} icon={recentIcons[name]} />
          ))}
        </div>
        <div className="rule" />
        <div className="menu">
          {menu.map(([name, icon]) => (
            <MenuItem key={name} name={name} icon={icon} on={name === props.on} />
          ))}
        </div>
        <div className="foot">
          <div className="rule" />
          <div className="menu">
            <MenuItem name="Settings" icon="nav-settings" />
          </div>
        </div>
      </div>
      <div className="mn">
        <div className="tp">
          <span className="crumb">
            {props.crumb.map((name, i) => (
              <Fragment key={name}>
                {i > 0 && (
                  <>
                    {" "}
                    <u>/</u>{" "}
                  </>
                )}
                {i === last ? <b>{name}</b> : name}
              </Fragment>
            ))}
          </span>
          <span className="find">
            <AppIcon name="search" />
            Search<u>⌘K</u>
          </span>
          <span className="ask">
            <AppIcon name="ask-ai" />
            Ask AI
          </span>
          <AppIcon name="phone" />
          <AppIcon name="rocket" />
          <AppIcon name="bell" />
          <AppIcon name="info" />
          <Photo name={face} alt="" sizes="32px" />
        </div>
        <div className={props.flat ? "pg flat" : "pg"}>{props.children}</div>
      </div>
    </div>
  );
}
