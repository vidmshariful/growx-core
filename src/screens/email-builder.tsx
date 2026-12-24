import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";

const items = ["Photo", "Text", "Button", "Two columns", "Spacer", "Social links"];
const items2 = [
  { fill: "#7A3B12", kind: "on" },
  { fill: "#F3E3CF" },
  { fill: "#2F4A36" },
  { fill: "#fff", boxShado: "inset 0 0 0 1px var(--line-2)" },
];

export function EmailBuilderScreen() {
  return (
    <AppFrame
      label="An email being built from blocks: a photo, a headline, a line of text and a button"
      business="Hartley Bakehouse"
      on="Marketing"
      recent={["Emails", "Contacts", "Social Planner"]}
      crumb={["Marketing", "Emails", "Holiday boxes"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Holiday boxes are open</b>
        <span className="sp" />
        <span className="bt hm">Send me a test</span>
        <span className="bt f hm">Choose who gets it</span>
      </div>
      <div className="two2">
        <div className="set hm">
          <div className="fd">
            <small>Subject</small>
            <span>Your holiday table, baked by us</span>
          </div>
          <div className="fd">
            <small>Preview line</small>
            <span>Order by December 18, pick up warm</span>
          </div>
          <div className="fd">
            <small>Add a block</small>
            <div className="c-bk">
              {items.map((item, i) => (
                <span key={i}>
                  <b>+</b>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="fd">
            <small>Colors</small>
            <span className="sw">
              {items2.map((item, i) => (
                <i
                  key={i}
                  style={{ background: item.fill, boxShadow: item.boxShado }}
                  className={item.kind}
                />
              ))}
            </span>
          </div>
          <div className="fd">
            <small>From</small>
            <span>Sam at Hartley Bakehouse</span>
          </div>
        </div>
        <div className="prv" style={{ placeItems: "start center", overflow: "hidden" }}>
          <div className="pst c-em">
            <div className="c-hd">Hartley Bakehouse</div>
            <Photo
              name="k-bakery"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              style={{ height: 210 }}
            />
            <strong className="h5">Your holiday table, baked by us</strong>
            <p>
              One box holds a sourdough loaf, six rolls and a pecan pie. $45, ready to pick up warm.
            </p>
            <span className="bt f" style={{ background: "#7A3B12" }}>
              Reserve my box
            </span>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
