import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { fill: "var(--brand)" },
  { fill: "#7A3E48", kind: "on" },
  { fill: "var(--sky-t)" },
  { fill: "var(--butter-t)" },
];
const items2 = [
  { note: "Ask for", text: "Name, phone, notes" },
  { note: "After booking", text: "Text a confirmation" },
  { note: "Deposit", text: "$25 on color services" },
];
const items3 = [
  { mark: "9:30 AM" },
  { mark: "11:00 AM" },
  { kind: "on", mark: "1:15 PM" },
  { mark: "2:45 PM" },
  { mark: "4:00 PM" },
  { mark: "5:30 PM" },
];

export function BookingPageScreen() {
  return (
    <AppFrame
      label="The booking page for a salon in its own color, with six open times"
      business="Maison Velune"
      on="Sites"
      recent={["Calendars", "Funnels", "Conversations"]}
      crumb={["Sites", "Booking page"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Booking page</b>
        <span className="sp" />
        <span className="pl y">Live</span>
        <span className="bt hm">Preview</span>
        <span className="bt f hm">Publish</span>
      </div>
      <div className="two2">
        <div className="set hm">
          <div className="fd">
            <small>Web address</small>
            <span>maisonvelune.example/book</span>
          </div>
          <div className="fd">
            <small>Headline</small>
            <span>Book your chair</span>
          </div>
          <div className="fd">
            <small>Color</small>
            <span className="sw">
              {items.map((item, i) => (
                <i key={i} style={{ background: item.fill }} className={item.kind} />
              ))}
            </span>
          </div>
          {items2.map((item, i) => (
            <div key={i} className="fd">
              <small>{item.note}</small>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
        <div className="prv">
          <div className="web" style={{}}>
            <div className="wbar">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>maisonvelune.example/book</span>
            </div>
            <div className="lpg">
              <Photo
                name="salon"
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              />
              <div className="lpt" style={{ gap: 14 }}>
                <b>Book your chair</b>
                <p>Cut and color with Camille. 1 hour 30 minutes, from $140.</p>
                <div className="ca-sl">
                  {items3.map((item, i) => (
                    <i key={i} className={item.kind}>
                      {item.mark}
                    </i>
                  ))}
                </div>
                <span className="fi">Your name</span>
                <span className="fi">Phone number</span>
                <span className="bt f" style={{ background: "#7A3E48" }}>
                  Book Thursday, 1:15 PM
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
