import { useState } from "react";
import { usePick } from "@/lib/behaviour";
import { shown } from "@/lib/ui";

/** Each review in the list: which site it came from, and whether it needs an answer. */
const list = [
  { from: 1, waiting: false },
  { from: 2, waiting: true },
  { from: 1, waiting: false },
  { from: 3, waiting: false },
  { from: 1, waiting: true },
  { from: 2, waiting: false },
];
const ALL = 0;
const WAITING = 4;

export function useReviewFilter() {
  const [on, set] = useState(ALL);
  return {
    is: (i: number) => on === i,
    pick: (i: number) => () => set(i),
    show: (i: number) =>
      shown(on === ALL || (on === WAITING ? list[i].waiting : list[i].from === on)),
  };
}

const looks = ["", "rose", "dark"];

/** Colors of the review wall. */
export function useLook() {
  const look = usePick();
  return { ...look, className: looks[look.on] };
}
