import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { note: "Average rating", label: "4.9", mark: "Up from 4.3" },
  { note: "Total reviews", label: "116", mark: "Was 12 in May" },
  { note: "Replies", label: "100%", mark: "Within a day" },
];
const items2 = [
  { note: "9", height: "33%", mark: "Jun" },
  { note: "12", height: "44%", mark: "Jul" },
  { note: "15", height: "56%", mark: "Aug" },
  { note: "19", height: "70%", mark: "Sep" },
  { note: "22", height: "81%", mark: "Oct" },
  { note: "27", height: "100%", mark: "Nov" },
];
const items3 = [
  { text: "5 star", width: "93%", note: "108" },
  { text: "4 star", width: "4%", note: "5" },
  { text: "3 star", width: "2%", note: "2" },
  { text: "2 star", width: "1%", note: "1" },
  { text: "1 star", width: "0%", note: "0" },
];

export function ReputationScreen() {
  return (
    <AppFrame
      label="The reputation overview: a 4.9 rating, 116 reviews and more new reviews every month since June"
      business="Brightfern Dental"
      on="Marketing"
      recent={["Reputation", "Reports", "Conversations"]}
      crumb={["Marketing", "Reputation", "Overview"]}
    >
      <div className="bar">
        <b className="h">Reputation overview</b>
        <span className="sp" />
        <span className="bt hm">
          {"Last 6 months "}
          <AppIcon name="chevron-down-16" size={14} />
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
          <small>Waiting for you</small>
          <b>1</b>
          <em className="o">3 stars, Priya</em>
        </div>
      </div>
      <div className="gr2">
        <div className="w">
          <div className="hd">
            <span>
              <b>New reviews</b>
              <small>Each month</small>
            </span>
          </div>
          <div className="wb cb">
            {items2.map((item, i) => (
              <span key={i}>
                <small>{item.note}</small>
                <i style={{ height: item.height }} />
                <u>{item.mark}</u>
              </span>
            ))}
          </div>
        </div>
        <div className="w hm">
          <div className="hd">
            <span>
              <b>Star ratings</b>
              <small>All 116 reviews</small>
            </span>
          </div>
          <div className="wb">
            <div className="big2">
              <b>4.9</b>
              <span className="str">
                {times(5, (i) => (
                  <AppIcon key={i} name="tab-starred" size={14} />
                ))}
              </span>
            </div>
            {items3.map((item, i) => (
              <div key={i} className="br">
                <span>{item.text}</span>
                <em>
                  <i style={{ width: item.width }} />
                </em>
                <small>{item.note}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
