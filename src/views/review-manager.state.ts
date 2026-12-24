import { slider, useCalc } from "@/lib/behaviour";
import { count } from "@/lib/words";

export const clock = [
  ["Asking", "Asked", "5 stars", "Replied", "Replied"],
  ["Asking", "Asked", "5 stars", "Replied", "Replied"],
  ["Asking", "Asked", "3 stars", "Drafted", "Your turn"],
];

const sliders = [slider(3, 4.9, 0.1, 4.2), slider(5, 400, 1, 38), slider(3.5, 4.9, 0.1, 4.7)];

/** How many five star reviews lift the rating from here to the goal. */
export const useRating = () =>
  useCalc(sliders, ([now, reviews, goal]) => {
    const need = goal <= now ? 0 : Math.ceil((reviews * (goal - now)) / (5 - goal) - 1e-6);
    const months = Math.max(1, Math.round(need / 8.7));
    return {
      shown: [now.toFixed(1), String(reviews), goal.toFixed(1)],
      big: need.toLocaleString("en-US"),
      line: need
        ? `At two a week that takes about ${count(months, "month")}.`
        : "You are already there. Now keep it that way.",
    };
  });
