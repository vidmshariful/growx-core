import { useState } from "react";
import { slider, useCalc } from "@/lib/behaviour";
import { shown, usd } from "@/lib/ui";
import { count } from "@/lib/words";

/** Three questions that point to a plan. Answers: more than one location, whole team, quotes. */
export function useFit() {
  const [answers, set] = useState([0, 1, 0]);
  const plan = answers[0] ? 2 : answers[1] || answers[2] ? 1 : 0;
  return {
    is: (question: number, answer: number) => answers[question] === answer,
    pick: (question: number, answer: number) => () =>
      set((now) => now.map((value, k) => (k === question ? answer : value))),
    show: (i: number) => shown(plan === i),
  };
}

const sliders = [
  slider(0, 200, 5, 65),
  slider(0, 150, 5, 45),
  slider(0, 200, 5, 60),
  slider(0, 300, 5, 95),
  slider(0, 20, 1, 8),
];

/** What separate tools cost today. */
export const useToolBill = () =>
  useCalc(sliders, ([phone, booking, email, reviews, hours]) => ({
    shown: [...[phone, booking, email, reviews].map(usd), count(hours, "hour")],
    big: usd(phone + booking + email + reviews),
    line: `${count(Math.round(hours * 4.33), "hour")} of your own time.`,
  }));
