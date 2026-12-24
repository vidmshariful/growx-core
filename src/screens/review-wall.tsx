import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { note: "Widget name", text: "Home page reviews" },
  { note: "Layout", text: "Three cards" },
  { note: "Show reviews with", text: "4 stars and up" },
  { note: "Order", text: "Newest first" },
];
const items2 = [
  { fill: "#fff", boxShado: "inset 0 0 0 1px var(--line-2)", kind: "on" },
  { fill: "var(--brand)" },
  { fill: "var(--sky)" },
  { fill: "var(--butter)" },
];
const items3 = [
  {
    text: "In and out in 40 minutes, and nobody made me feel bad about my flossing.",
    photo: "face-1",
    text2: "Noah Johnson",
  },
  {
    text: "My veneers look natural and they explained every step.",
    photo: "face-3",
    text2: "Aria Hill",
  },
  {
    text: "Booked by text at lunch, whiter teeth by Thursday.",
    photo: "face-7",
    text2: "Rosa Medina",
  },
];

export function ReviewWallScreen() {
  return (
    <AppFrame
      label="A review wall for the website, set up in the app, with a preview showing three patient reviews and a 4.9 rating"
      business="Brightfern Dental"
      on="Marketing"
      recent={["Reputation", "Funnels", "Conversations"]}
      crumb={["Marketing", "Reputation", "Widgets"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Website review wall</b>
        <span className="sp" />
        <span className="bt hm">Get code</span>
        <span className="bt f">Save</span>
      </div>
      <div className="two2">
        <div className="set hm">
          {items.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
          <div className="fd">
            <small>Card color</small>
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
            <small>Updates</small>
            <span>By itself, when a new review comes in</span>
          </div>
        </div>
        <div className="prv">
          <div className="web">
            <div className="wbar">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>brightferndental.example</span>
            </div>
            <div className="wrv">
              <div className="wrh">
                <b>What our patients say</b>
                <span>
                  <span className="str">
                    {times(5, (i) => (
                      <AppIcon key={i} name="tab-starred" size={14} />
                    ))}
                  </span>
                  <b>4.9</b>
                  {" from 116 reviews"}
                </span>
              </div>
              <div className="wrg">
                {items3.map((item, i) => (
                  <div key={i}>
                    <span className="str">
                      {times(5, (j) => (
                        <AppIcon key={j} name="tab-starred" size={14} />
                      ))}
                    </span>
                    <p>{item.text}</p>
                    <span className="who">
                      <Photo
                        name={item.photo}
                        alt=""
                        sizes="30px"
                        className="av"
                        style={{ width: 30, height: 30 }}
                      />
                      {item.text2}
                    </span>
                  </div>
                ))}
              </div>
              <Photo
                name="dentist"
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              />
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
