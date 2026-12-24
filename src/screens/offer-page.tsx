import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { note: "Web address", text: "hartleybakehouse.example/holiday" },
  { note: "Visits this week", text: "412" },
  { note: "Orders this week", text: "58" },
  { note: "After an order", text: "Text a pickup reminder the day before" },
];
const items2 = ["Your name", "Phone number", "Pickup day: Wed, Dec 23"];

export function OfferPageScreen() {
  return (
    <AppFrame
      label="A one page offer for holiday boxes with a short order form, live on the bakery website"
      business="Hartley Bakehouse"
      on="Sites"
      recent={["Funnels", "Social Planner", "Emails"]}
      crumb={["Sites", "Funnels", "Holiday boxes"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Holiday boxes</b>
        <span className="sp" />
        <span className="pl y">Live</span>
        <span className="bt hm">Preview</span>
        <span className="bt f hm">Publish</span>
      </div>
      <div className="two2">
        <div className="set hm">
          <div className="fd">
            <small>Steps</small>
            <div className="stp">
              <span className="on">
                <b>1</b>Order page
              </span>
              <span>
                <b>2</b>Thank you
              </span>
            </div>
          </div>
          {items.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <div className="prv">
          <div className="web">
            <div className="wbar">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>hartleybakehouse.example/holiday</span>
            </div>
            <div className="lpg">
              <Photo
                name="k-bakery"
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              />
              <div className="lpt">
                <b>Your holiday table, baked by us</b>
                <p>
                  One box: a sourdough loaf, six rolls and a pecan pie. $45, ready to pick up warm.
                </p>
                {items2.map((item, i) => (
                  <span key={i} className="fi">
                    {item}
                  </span>
                ))}
                <span className="bt f">Reserve my box</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
