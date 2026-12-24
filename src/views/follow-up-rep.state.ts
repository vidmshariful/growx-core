import { slider, useCalc } from "@/lib/behaviour";
import { usd } from "@/lib/ui";
import { count } from "@/lib/words";

export const clock = [
  ["Day 0", "Day 1", "Day 4", "Day 9", "Day 9", "Day 9"],
  ["Day 0", "Day 2", "Day 2", "Day 2", "Day 2", "Day 2"],
  ["Day 0", "Day 1", "Day 5", "Day 5", "Day 5", "Day 5"],
];

const sliders = [slider(1, 60, 1, 20), slider(1, 10, 1, 6), slider(100, 15000, 100, 900)];

export const useOpenQuotes = () =>
  useCalc(sliders, ([quotes, inTen, worth]) => {
    const open = (quotes * inTen) / 10;
    return {
      shown: [String(quotes), `${inTen} in 10`, usd(worth)],
      big: usd(open * worth),
      line: `about ${count(Math.round(open), "quote")} every month.`,
    };
  });
