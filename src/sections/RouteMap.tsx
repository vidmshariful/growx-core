import { Icon } from "@/components/Icon";
import { drive } from "@/content/widgets/jobs";
import { cx } from "@/lib/ui";

/** A drawn town of 1200 by 560. The colors are in src/styles/pages/jobs.css. */
const PARKS = [
  "897,341 992,337 1011,432 894,427",
  "599,108 694,95 714,190 597,185",
  "118,122 265,108 283,324 136,329",
];
const STREETS = [
  "-47,-15 104,-20 263,-25 434,-30 563,-34 714,-38 843,-42 994,-46 1113,-50 1224,-53",
  "-28,101 101,105 282,91 431,86 582,91 711,78 862,74 991,79 1132,66 1221,63",
  "-30,221 121,216 280,220 451,206 580,202 731,207 860,194 1011,190 1130,195 1241,183",
  "-10,351 119,346 300,341 449,336 600,332 729,328 880,324 1009,320 1150,316 1239,313",
  "-13,471 138,475 297,461 468,456 597,461 748,448 877,444 1028,449 1147,436 1258,433",
  "8,615 137,610 318,614 467,600 618,596 747,601 898,588 1027,584 1168,589 1257,577",
  "-47,-15 -28,101 -30,221 -10,351 -13,471 8,615",
  "104,-20 101,105 121,216 119,346 138,475 137,610",
  "263,-25 282,91 280,220 300,341 297,461 318,614",
  "434,-30 431,86 451,206 449,336 468,456 467,600",
  "563,-34 582,91 580,202 600,332 597,461 618,596",
  "714,-38 711,78 731,207 729,328 748,448 747,601",
  "843,-42 862,74 860,194 880,324 877,444 898,588",
  "994,-46 991,79 1011,190 1009,320 1028,449 1027,584",
  "1113,-50 1132,66 1130,195 1150,316 1147,436 1168,589",
  "1224,-53 1221,63 1241,183 1239,313 1258,433 1257,577",
];
const BRIDGES = [
  "711,78 862,74 991,79",
  "731,207 860,194 1011,190",
  "729,328 880,324 1009,320",
  "748,448 877,444 1028,449",
];
/** What the van drives: as booked, and in the best order. */
const WAYS = [
  "468,456 449,336 451,206 580,202 600,332 729,328 880,324 1009,320 1011,190 860,194 731,207 711,78 862,74 991,79 1132,66 1130,195 1150,316 1147,436 1028,449 877,444 748,448 597,461 468,456",
  "468,456 449,336 451,206 580,202 582,91 711,78 862,74 991,79 1132,66 1130,195 1150,316 1009,320 1028,449 877,444 748,448 597,461 468,456",
];

export function RouteMap({ way, number }: { way: number; number: (stop: number) => number }) {
  return (
    <div className="mp">
      <div className="mi">
        <svg viewBox="0 0 1200 560" aria-hidden="true">
          {PARKS.map((points) => (
            <polygon key={points} points={points} />
          ))}
          {STREETS.map((points) => (
            <polyline key={points} className="rd" points={points} />
          ))}
          <path d="M905 -20C880 70 975 130 950 235S840 330 830 420 900 520 880 590" />
          {BRIDGES.map((points) => (
            <polyline key={points} className="rd" points={points} />
          ))}
        </svg>
        {WAYS.map((points, i) => (
          <svg
            key={i}
            className={cx("wy", i ? "b" : "a", way === i && "on")}
            viewBox="0 0 1200 560"
            aria-hidden="true"
          >
            <polyline className="u" points={points} />
            <polyline className="o" pathLength="1" points={points} />
          </svg>
        ))}
        {drive.stops.map((stop, i) => (
          <span key={i} className="pn" style={{ left: stop.x, top: stop.y }}>
            <b>{number(i)}</b>
          </span>
        ))}
        <span className="pn sp" style={{ left: drive.shop.x, top: drive.shop.y }}>
          <Icon name="house-line" />
        </span>
      </div>
    </div>
  );
}
