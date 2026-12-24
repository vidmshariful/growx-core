import { AppIcon } from "@/components/Icon";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = ["Name", "Kind", "Price", "Sold, 30 days", "Money"];
const items2 = [
  { kind: "hit", text: "Cut", text2: "Service", label: "$70.00", text3: "124", label2: "$8,680" },
  { text: "Cut and color", text2: "Service", label: "$140.00", text3: "61", label2: "$8,540" },
  { text: "Bridal trial", text2: "Service", label: "$180.00", text3: "7", label2: "$1,260" },
  { text: "Gift card", text2: "Any amount", label: "from $50", text3: "18", label2: "$1,640" },
  {
    text: "Color safe shampoo",
    text2: "Product, 14 left",
    label: "$24.00",
    text3: "33",
    label2: "$792",
  },
  {
    text: "Ten visits, one price",
    text2: "Package",
    label: "$620.00",
    text3: "4",
    label2: "$2,480",
  },
];

export function PriceListScreen() {
  return (
    <AppFrame
      label="Six things a salon sells, with prices, how many were sold and the money each brought in"
      business="Maison Velune"
      on="Commerce"
      recent={["Invoices", "Calendars", "Reports"]}
      crumb={["Commerce", "Products"]}
    >
      <div className="bar">
        <b className="h">What you sell</b>
        <span className="sp" />
        <span className="bt hm">Coupons</span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Add an item
        </span>
      </div>
      <div className="tab tb2">
        <div className="tr th" style={{ gridTemplateColumns: "1.6fr 1.3fr .9fr .9fr .9fr" }}>
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {items2.map((item, i) => (
          <div
            key={i}
            className={cx("tr", item.kind)}
            style={{ gridTemplateColumns: "1.6fr 1.3fr .9fr .9fr .9fr" }}
          >
            <span className="who">
              <AppIcon name="cp-payments" size={17} />
              {item.text}
            </span>
            <span>{item.text2}</span>
            <span>
              <b>{item.label}</b>
            </span>
            <span>{item.text3}</span>
            <span>
              <b>{item.label2}</b>
            </span>
          </div>
        ))}
      </div>
    </AppFrame>
  );
}
