import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppFrame } from "@/components/AppFrame";
import { times } from "@/lib/ui";

export function ReviewRepliesScreen() {
  return (
    <AppFrame
      label="Three reviews with a reply written for each. The three star review waits for approval before it is posted"
      business="Brightfern Dental"
      on="Marketing"
      recent={["Reputation", "Conversations", "Calendars"]}
      crumb={["Marketing", "Reputation", "Reviews"]}
    >
      <div className="bar">
        <b className="h">Reviews</b>
        <span className="sp" />
        <span className="bt hm">
          {"All sources "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="bt hm">
          {"Newest first "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
      </div>
      <div className="rvl">
        <div className="rv1">
          <Photo
            name="face-1"
            alt=""
            sizes="38px"
            className="av"
            style={{ width: 38, height: 38 }}
          />
          <div>
            <div className="rvh">
              <b>Noah Johnson</b>
              <span className="str">
                {times(5, (i) => (
                  <AppIcon key={i} name="tab-starred" size={14} />
                ))}
              </span>
              <small>1 hour ago</small>
              <span className="pl y">Posted</span>
            </div>
            <p>
              In and out in 40 minutes, and nobody made me feel bad about my flossing. The new front
              desk is great.
            </p>
            <div className="rpl">
              <small>
                <AppIcon name="reply" size={14} />
                Reply drafted for you
              </small>
              <p>
                Thank you, Noah. Forty minutes is what we aim for, and no flossing lectures is a
                promise. See you in May.
              </p>
            </div>
          </div>
        </div>
        <div className="rv1 hit">
          <span className="av p" style={{ width: 38, height: 38 }}>
            PT
          </span>
          <div>
            <div className="rvh">
              <b>Priya Torres</b>
              <span className="str">
                {times(3, (i) => (
                  <AppIcon key={i} name="tab-starred" size={14} />
                ))}
              </span>
              <small>3 hours ago</small>
              <span className="pl o">Waiting for you</span>
            </div>
            <p>Good dentist, but I waited twenty five minutes past my time.</p>
            <div className="rpl">
              <small>
                <AppIcon name="reply" size={14} />
                Reply drafted for you
              </small>
              <p>
                Thank you for telling us, Priya. That wait was too long and we are sorry. Elena
                would like to call you and put it right.
              </p>
              <span className="rbt">
                <span className="bt f">Post reply</span>
                <span className="bt">Edit</span>
              </span>
            </div>
          </div>
        </div>
        <div className="rv1">
          <Photo
            name="face-3"
            alt=""
            sizes="38px"
            className="av"
            style={{ width: 38, height: 38 }}
          />
          <div>
            <div className="rvh">
              <b>Aria Hill</b>
              <span className="str">
                {times(5, (i) => (
                  <AppIcon key={i} name="tab-starred" size={14} />
                ))}
              </span>
              <small>Yesterday</small>
              <span className="pl y">Posted</span>
            </div>
            <p>My veneers look natural and they explained every step. Worth it.</p>
            <div className="rpl">
              <small>
                <AppIcon name="reply" size={14} />
                Reply drafted for you
              </small>
              <p>Thank you, Aria. Natural was the goal. Enjoy the new smile.</p>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
