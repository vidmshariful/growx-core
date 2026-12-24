import { AppIcon } from "@/components/Icon";
import { Photo } from "@/components/Photo";
import { AppLogo } from "@/components/Logo";
import { AppFrame } from "@/components/AppFrame";

const items = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function SocialPlannerScreen() {
  return (
    <AppFrame
      label="The social planner for a bakery with nine posts planned across three weeks"
      business="Hartley Bakehouse"
      on="Marketing"
      recent={["Social Planner", "Emails", "Funnels"]}
      crumb={["Marketing", "Social Planner", "Calendar"]}
    >
      <div className="bar">
        <span className="bt">
          {"November 2026 "}
          <AppIcon name="chevron-down-16" size={14} />
        </span>
        <span className="pl y hm">9 posts planned</span>
        <span className="sp" />
        <span className="bt hm">
          <AppLogo name="facebook" alt="" className="lg" />
          <AppLogo name="instagram" alt="" className="lg" />2 accounts
        </span>
        <span className="bt f">
          <AppIcon name="plus" size={14} />
          New post
        </span>
      </div>
      <div className="pln">
        <div className="pdh">
          {items.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        <div className="pgr">
          <div className="pc wkd">
            <small>1</small>
          </div>
          <div className="pc">
            <small>2</small>
            <Photo
              name="k-bakery"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Sourdough is back</b>
            <u>
              <AppLogo name="instagram" alt="" className="lg" />
              7:30 AM
            </u>
          </div>
          <div className="pc">
            <small>3</small>
          </div>
          <div className="pc">
            <small>4</small>
            <Photo
              name="k-dish"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Weekend brunch</b>
            <u>
              <AppLogo name="facebook" alt="" className="lg" />
              9:00 AM
            </u>
          </div>
          <div className="pc">
            <small>5</small>
          </div>
          <div className="pc">
            <small>6</small>
            <Photo
              name="r-cafe"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Table for two?</b>
            <u>
              <AppLogo name="instagram" alt="" className="lg" />
              8:00 AM
            </u>
          </div>
          <div className="pc wkd">
            <small>7</small>
          </div>
          <div className="pc wkd">
            <small>8</small>
          </div>
          <div className="pc">
            <small>9</small>
            <Photo
              name="m-barista"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Meet the morning crew</b>
            <u>
              <AppLogo name="facebook" alt="" className="lg" />
              7:30 AM
            </u>
          </div>
          <div className="pc">
            <small>10</small>
          </div>
          <div className="pc hit">
            <small>11</small>
            <Photo
              name="k-bakery"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Order your holiday box</b>
            <u>
              <AppLogo name="instagram" alt="" className="lg" />
              12:00 PM
            </u>
          </div>
          <div className="pc">
            <small>12</small>
          </div>
          <div className="pc">
            <small>13</small>
            <Photo
              name="florist"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Flowers from next door</b>
            <u>
              <AppLogo name="instagram" alt="" className="lg" />
              9:30 AM
            </u>
          </div>
          <div className="pc wkd">
            <small>14</small>
          </div>
          <div className="pc wkd">
            <small>15</small>
          </div>
          <div className="pc">
            <small>16</small>
            <Photo
              name="k-dish"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>New winter menu</b>
            <u>
              <AppLogo name="facebook" alt="" className="lg" />
              8:00 AM
            </u>
          </div>
          <div className="pc">
            <small>17</small>
          </div>
          <div className="pc">
            <small>18</small>
            <Photo
              name="r-cafe"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Thank you for 200 reviews</b>
            <u>
              <AppLogo name="instagram" alt="" className="lg" />
              10:00 AM
            </u>
          </div>
          <div className="pc">
            <small>19</small>
          </div>
          <div className="pc">
            <small>20</small>
            <Photo
              name="k-bakery"
              alt=""
              sizes="(max-width: 640px) 105vw, (max-width: 1100px) 50vw, 400px"
            />
            <b>Last day for holiday orders</b>
            <u>
              <AppLogo name="facebook" alt="" className="lg" />
              7:30 AM
            </u>
          </div>
          <div className="pc wkd">
            <small>21</small>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
