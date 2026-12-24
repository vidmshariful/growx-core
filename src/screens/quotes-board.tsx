import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { cx } from "@/lib/ui";

const items = [
  {
    kind: "b",
    text: "TM",
    text2: "Theo Marsh",
    text3: "Deck repair",
    label: "$3,900",
    mark: "2 days",
  },
  {
    kind: "p",
    text: "PT",
    text2: "Priya Torres",
    text3: "Bathroom",
    label: "$9,600",
    mark: "Today",
  },
  { text: "LT", text2: "Leo Taylor", text3: "Stair rail", label: "$1,850", mark: "Today" },
];
const items2 = [
  {
    kind: "hit",
    label: "Following up",
    note: "6 open ",
    mark: "$32,750",
    photo: "face-6",
    text: "Andre Hall",
    text2: "Basement finish",
    label2: "$14,200",
    mark2: "Text 2 of 3",
    kind2: "m",
    text3: "LO",
    text4: "Lena Ortiz",
    text5: "New windows",
    label3: "$7,350",
    mark3: "Email sent",
    photo2: "face-9",
    text6: "Grace Adams",
    text7: "Back porch",
    label4: "$5,800",
    mark4: "Text 1 of 3",
    kind3: "p",
    text8: "HF",
    text9: "Hiro Flores",
    text10: "Bathroom fan",
    label5: "$1,200",
    mark5: "Text 3 of 3",
  },
  {
    label: "Replied",
    note: "4 open ",
    mark: "$26,100",
    photo: "face-1",
    text: "Omar Hill",
    text2: "Kitchen island",
    label2: "$6,200",
    mark2: "Call today",
    text3: "RF",
    text4: "Ruth Foster",
    text5: "Garage door",
    label3: "$2,900",
    mark3: "Has a question",
    photo2: "face-5",
    text6: "Dana Whitlock",
    text7: "Full bathroom",
    label4: "$12,500",
    mark4: "Visit Friday",
    kind3: "b",
    text8: "CO",
    text9: "Carter Ortiz",
    text10: "Fence",
    label5: "$4,500",
    mark5: "Asked for a photo",
  },
];
const items3 = [
  { photo: "face-7", text: "Nora Green", text2: "Front steps", label: "$4,100" },
  { photo: "face-2", text: "Ella Nguyen", text2: "Back door", label: "$2,700" },
];

export function QuotesBoardScreen() {
  return (
    <AppFrame
      label="The quotes pipeline for a remodeling company: quotes sent, being followed up, replied and won"
      business="Oakline Remodeling"
      on="CRM"
      recent={["Opportunities", "Workflows", "Conversations"]}
      crumb={["CRM", "Opportunities", "Opportunity List"]}
    >
      <div className="bar">
        <span className="bt">
          {"Quotes pipeline "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="pl y hm">24 opportunities</span>
        <span className="sp" />
        <span className="bt hm">
          <AppIcon name="filter-funnel" size={14} />
          Filters
        </span>
        <span className="bt f hm">
          <AppIcon name="plus" size={14} />
          Add opportunity
        </span>
      </div>
      <div className="kb">
        <div className="co">
          <div className="coh">
            <b>Quote sent</b>
            <small>
              {"9 open "}
              <u>$41,200</u>
            </small>
          </div>
          <div className="cr2">
            <span className="who">
              <Photo
                name="face-3"
                alt=""
                sizes="28px"
                className="av"
                style={{ width: 28, height: 28 }}
              />
              Joanne Pell
            </span>
            <p>
              Kitchen remodel<b>$18,400</b>
            </p>
            <em>
              <AppIcon name="cp-activity" size={13} />1 day
            </em>
          </div>
          {items.map((item, i) => (
            <div key={i} className="cr2">
              <span className="who">
                <span className={cx("av", item.kind)} style={{ width: 28, height: 28 }}>
                  {item.text}
                </span>
                {item.text2}
              </span>
              <p>
                {item.text3}
                <b>{item.label}</b>
              </p>
              <em>
                <AppIcon name="cp-activity" size={13} />
                {item.mark}
              </em>
            </div>
          ))}
        </div>
        {items2.map((item, i) => (
          <div key={i} className={cx("co", item.kind)}>
            <div className="coh">
              <b>{item.label}</b>
              <small>
                {item.note}
                <u>{item.mark}</u>
              </small>
            </div>
            <div className="cr2">
              <span className="who">
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="28px"
                  className="av"
                  style={{ width: 28, height: 28 }}
                />
                {item.text}
              </span>
              <p>
                {item.text2}
                <b>{item.label2}</b>
              </p>
              <em>
                <AppIcon name="cp-activity" size={13} />
                {item.mark2}
              </em>
            </div>
            <div className="cr2">
              <span className="who">
                <span className={cx("av", item.kind2)} style={{ width: 28, height: 28 }}>
                  {item.text3}
                </span>
                {item.text4}
              </span>
              <p>
                {item.text5}
                <b>{item.label3}</b>
              </p>
              <em>
                <AppIcon name="cp-activity" size={13} />
                {item.mark3}
              </em>
            </div>
            <div className="cr2">
              <span className="who">
                <Photo
                  name={item.photo2}
                  alt=""
                  sizes="28px"
                  className="av"
                  style={{ width: 28, height: 28 }}
                />
                {item.text6}
              </span>
              <p>
                {item.text7}
                <b>{item.label4}</b>
              </p>
              <em>
                <AppIcon name="cp-activity" size={13} />
                {item.mark4}
              </em>
            </div>
            <div className="cr2">
              <span className="who">
                <span className={cx("av", item.kind3)} style={{ width: 28, height: 28 }}>
                  {item.text8}
                </span>
                {item.text9}
              </span>
              <p>
                {item.text10}
                <b>{item.label5}</b>
              </p>
              <em>
                <AppIcon name="cp-activity" size={13} />
                {item.mark5}
              </em>
            </div>
          </div>
        ))}
        <div className="co">
          <div className="coh">
            <b>Won</b>
            <small>
              {"5 open "}
              <u>$38,600</u>
            </small>
          </div>
          <div className="cr2">
            <span className="who">
              <Photo
                name="face-8"
                alt=""
                sizes="28px"
                className="av"
                style={{ width: 28, height: 28 }}
              />
              Samuel Davis
            </span>
            <p>
              Kitchen remodel<b>$21,000</b>
            </p>
            <em>
              <AppIcon name="cp-activity" size={13} />
              Starts Mon
            </em>
          </div>
          <div className="cr2">
            <span className="who">
              <span className="av b" style={{ width: 28, height: 28 }}>
                MR
              </span>
              Mei Reyes
            </span>
            <p>
              Laundry room<b>$8,300</b>
            </p>
            <em>
              <AppIcon name="cp-activity" size={13} />
              Deposit paid
            </em>
          </div>
          {items3.map((item, i) => (
            <div key={i} className="cr2">
              <span className="who">
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="28px"
                  className="av"
                  style={{ width: 28, height: 28 }}
                />
                {item.text}
              </span>
              <p>
                {item.text2}
                <b>{item.label}</b>
              </p>
              <em>
                <AppIcon name="cp-activity" size={13} />
                Signed
              </em>
            </div>
          ))}
        </div>
      </div>
    </AppFrame>
  );
}
