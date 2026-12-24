import { css } from "@/lib/ui";
import { readouts } from "@/content/widgets/reports";

/** Each source: visits, bookings, money. */
const sources = [
  [412, 38, 11400],
  [96, 31, 16900],
  [640, 12, 3100],
  [148, 21, 8200],
  [54, 9, 5700],
  [88, 4, 900],
];
const MONEY = 2;

/** Its place in the list, and how long its bar is. */
export function rowStyle(by: number, source: number) {
  const values = sources.map((row) => row[by]);
  const place = values.filter((value) => value > values[source]).length;
  return css({
    "--r": place,
    "--w": ((values[source] / Math.max(...values)) * 100).toFixed(1) + "%",
  });
}

export const rowValue = (by: number, source: number) =>
  (by === MONEY ? "$" : "") + sources[source][by].toLocaleString("en-US");

export const readout = (by: number) => readouts[by];
