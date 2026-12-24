import { slider, useCalc } from "@/lib/behaviour";
import { usd } from "@/lib/ui";
import { WEEKS } from "@/lib/words";

/** The time shown at each step of the three calls in the hero. */
export const clock = [
  ["0:00", "0:03", "0:11", "0:19", "0:26", "0:31"],
  ["0:00", "0:03", "0:12", "0:22", "0:30", "0:36"],
  ["0:00", "0:03", "0:10", "0:18", "0:24", "0:29"],
];

const sliders = [slider(1, 40, 1, 6), slider(1, 10, 1, 3), slider(50, 3000, 50, 250)];

export const useMissedCalls = () =>
  useCalc(sliders, ([calls, inTen, worth]) => {
    const jobs = ((calls * inTen) / 10) * WEEKS;
    const about =
      jobs < 1 ? "less than 1 job" : jobs < 1.5 ? "about 1 job" : `about ${Math.round(jobs)} jobs`;
    return {
      shown: [String(calls), `${inTen} in 10`, usd(worth)],
      big: usd(jobs * worth),
      line: about + ".",
    };
  });
