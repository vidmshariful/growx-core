import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

const items = [
  { note: "What you sell", text: "Gift card, any amount" },
  { note: "Suggested amounts", text: "$50, $100, $140" },
  { note: "Ask for", text: "Name, phone, a short message" },
  { note: "Pay with", text: "Card, Apple Pay, Google Pay" },
  { note: "After they pay", text: "Email the card, text Camille" },
];
const items2 = [{ mark: "$50" }, { kind: "on", mark: "$100" }, { mark: "$140" }];
const items3 = ["Who is it for?", "Your message", "Card number"];

export function PaymentPageScreen() {
  return (
    <AppFrame
      label="An order form for gift cards being set up, with the page a customer sees"
      business="Maison Velune"
      on="Commerce"
      recent={["Invoices", "Funnels", "Emails"]}
      crumb={["Commerce", "Payments", "Order forms"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">Gift cards</b>
        <span className="pl y hm">Live</span>
        <span className="sp" />
        <span className="bt hm">Copy link</span>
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
          <div className="stt">
            <span>
              <b>18</b>sold this week
            </span>
            <span>
              <b>$1,640</b>paid
            </span>
          </div>
        </div>
        <div className="prv">
          <div className="web" style={{}}>
            <div className="wbar">
              {times(3, (i) => (
                <i key={i} />
              ))}
              <span>maisonvelune.example/gift</span>
            </div>
            <div className="lpg">
              <Photo
                name="salon"
                alt=""
                sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
              />
              <div className="lpt" style={{ gap: 11 }}>
                <b>Give someone a good hair day</b>
                <p>Sent by email right away, or on the day you choose.</p>
                <span className="tn">
                  {items2.map((item, i) => (
                    <i key={i} className={item.kind}>
                      {item.mark}
                    </i>
                  ))}
                </span>
                {items3.map((item, i) => (
                  <span key={i} className="fi">
                    {item}
                  </span>
                ))}
                <span className="bt f" style={{ background: "#7A3E48" }}>
                  Pay $100
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
