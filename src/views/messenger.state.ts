import { slider, useCalc } from "@/lib/behaviour";
import { count, WEEKS } from "@/lib/words";

export const clock = [
  ["New", "6:12 PM", "6:12 PM", "6:13 PM", "6:13 PM", "Answered"],
  ["New", "1:38 PM", "1:38 PM", "1:39 PM", "1:39 PM", "Answered"],
  ["New", "10:20 AM", "10:21 AM", "10:24 AM", "10:24 AM", "Answered"],
];

const sliders = [slider(5, 200, 5, 40), slider(1, 10, 1, 4), slider(1, 10, 1, 7)];

export const useReplyTime = () =>
  useCalc(sliders, ([messages, minutes, inTen]) => {
    const replies = ((messages * inTen) / 10) * WEEKS;
    const hours = Math.max(1, Math.round((replies * minutes) / 60));
    return {
      shown: [String(messages), String(minutes), `${inTen} in 10`],
      big: count(hours, "hour"),
      line: `about ${Math.round(replies)} replies you did not have to type.`,
    };
  });
