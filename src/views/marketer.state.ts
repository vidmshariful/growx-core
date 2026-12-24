import { slider, useCalc } from "@/lib/behaviour";
import { count, WEEKS } from "@/lib/words";

export const clock = [
  ["New", "Got it", "Post", "Email", "Approved", "Approved"],
  ["New", "Idea", "Post", "Text", "Approved", "Approved"],
  ["New", "Idea", "Page", "Posts", "Approved", "Approved"],
];

const sliders = [slider(1, 10, 1, 4), slider(10, 90, 5, 35), slider(0, 8, 1, 2)];

export const usePostTime = () =>
  useCalc(sliders, ([posts, minutes, extra]) => {
    const hours = (posts * minutes * WEEKS) / 60 + extra;
    const evenings = Math.max(1, Math.round(hours / 3));
    return {
      shown: [String(posts), String(minutes), String(extra)],
      big: count(Math.max(1, Math.round(hours)), "hour"),
      line: `about ${count(evenings, "evening")} of three hours.`,
    };
  });
