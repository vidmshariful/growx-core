import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { AppFrame } from "@/components/AppFrame";

const items = [{ kind: "on", mark: "Warm" }, { mark: "Playful" }, { mark: "Short" }];

export function NewPostScreen() {
  return (
    <AppFrame
      label="A new post about holiday boxes, written in a warm tone, with a preview and an approve button"
      business="Hartley Bakehouse"
      on="Marketing"
      recent={["Social Planner", "Emails", "Funnels"]}
      crumb={["Marketing", "Social Planner", "New post"]}
      flat
    >
      <div className="bar" style={{ padding: "14px 20px", borderBottom: "1px solid var(--gl)" }}>
        <b className="h">New post</b>
        <span className="sp" />
        <span className="bt hm">Save draft</span>
        <span className="bt f">Approve and schedule</span>
      </div>
      <div className="two2 cps">
        <div className="set hm">
          <div className="fd">
            <small>Post to</small>
            <span className="sw">
              <AppLogo name="facebook" alt="" className="lg" />
              <AppLogo name="instagram" alt="" className="lg" />
            </span>
          </div>
          <div className="fd">
            <small>What is it about?</small>
            <span>Holiday boxes. Order by December 18.</span>
          </div>
          <div className="fd">
            <small>Tone</small>
            <span className="tn">
              {items.map((item, i) => (
                <i key={i} className={item.kind}>
                  {item.mark}
                </i>
              ))}
            </span>
          </div>
          <div className="fd tall">
            <small>Written for you</small>
            <span>
              The oven goes on at 4 AM so your table does not have to. Holiday boxes are open: a
              sourdough loaf, six rolls and a pecan pie. Order by December 18 and pick up any
              morning that week.
            </span>
          </div>
          <div className="fd">
            <small>When</small>
            <span>Wednesday, November 11, 12:00 PM</span>
          </div>
        </div>
        <div className="prv">
          <div className="pst">
            <div className="cwh lt">
              <span className="av b" style={{ width: 36, height: 36 }}>
                HB
              </span>
              <span>
                <b>Hartley Bakehouse</b>
                <small>Wednesday at 12:00 PM</small>
              </span>
            </div>
            <Photo
              name="k-bakery"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <p>
              The oven goes on at 4 AM so your table does not have to. Holiday boxes are open: a
              sourdough loaf, six rolls and a pecan pie. Order by December 18.
            </p>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
