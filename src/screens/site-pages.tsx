import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  { note: "Visits", label: "5,125", mark: "Up 12%" },
  { note: "Calls from the site", label: "131", mark: "Tapped the button" },
  { note: "Forms sent", label: "74", mark: "Went to the inbox" },
];
const items2 = ["Page", "Address", "Visits", "Got in touch", "Status", "Changed"];
const items3 = [
  {
    kind: "hit",
    icon: "nav-sites",
    text: "Home",
    text2: "/",
    label: "2,140",
    text3: "3.1%",
    text4: "Nov 2",
  },
  {
    icon: "nav-sites",
    text: "Water heaters",
    text2: "/water-heaters",
    label: "862",
    text3: "5.4%",
    text4: "Oct 19",
  },
  {
    icon: "nav-sites",
    text: "Drains and leaks",
    text2: "/drains",
    label: "614",
    text3: "4.8%",
    text4: "Oct 19",
  },
  {
    icon: "nav-sites",
    text: "Prices",
    text2: "/prices",
    label: "588",
    text3: "6.2%",
    text4: "Nov 2",
  },
  {
    icon: "nav-sites",
    text: "Areas we cover",
    text2: "/areas",
    label: "297",
    text3: "2.7%",
    text4: "Sep 8",
  },
  {
    icon: "nav-blogs",
    text: "Blog: five signs a pipe will burst",
    text2: "/blog/pipe-signs",
    label: "451",
    text3: "1.9%",
    text4: "Nov 6",
  },
  {
    icon: "nav-sites",
    text: "Winter offer",
    text2: "/winter",
    label: "173",
    text3: "9.8%",
    text4: "Nov 10",
  },
];

export function SitePagesScreen() {
  return (
    <AppFrame
      label="Seven website pages with visits, calls, forms and chats in the last 30 days"
      business="Northline Plumbing"
      on="Sites"
      recent={["Funnels", "Conversations", "Reports"]}
      crumb={["Sites", "Websites", "Northline Plumbing"]}
    >
      <div className="bar">
        <b className="h">northline.example</b>
        <span className="pl y hm">7 pages</span>
        <span className="sp" />
        <span className="bt hm">
          {"Last 30 days "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          New page
        </span>
      </div>
      <div className="tl4">
        {items.map((item, i) => (
          <div key={i} className="tl1">
            <small>{item.note}</small>
            <b>{item.label}</b>
            <em className="y">{item.mark}</em>
          </div>
        ))}
        <div className="tl1">
          <small>Chats started</small>
          <b>96</b>
          <em />
        </div>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "2fr 1.3fr .7fr .9fr .7fr .8fr" }}>
          {items2.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items3.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "2fr 1.3fr .7fr .9fr .7fr .8fr" }}
          >
            <span className="who">
              <AppIcon name={item.icon} size={17} />
              {item.text}
            </span>
            <span>{item.text2}</span>
            <span>
              <b>{item.label}</b>
            </span>
            <span>{item.text3}</span>
            <span className="act">
              <span className="pl y">Live</span>
            </span>
            <span>{item.text4}</span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
