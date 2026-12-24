import { useState } from "react";
import { friends, thanks } from "@/content/widgets/reviews";
import { usePick } from "@/lib/behaviour";
import { shown, usd } from "@/lib/ui";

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

/** Pick a customer and see who came through them, and what the thank you is. */
export function useFriends() {
  const chosen = usePick();
  const reward = usePick();
  const sent = friends.filter((friend) => friend.from === chosen.on);
  const spent = sent.reduce((sum, friend) => sum + friend.spent, 0);
  /** True for the chosen one and for everybody below. */
  const isBelow = (i: number): boolean => {
    if (i === chosen.on) return true;
    const { from } = friends[i];
    return from !== undefined && isBelow(from);
  };
  return {
    chosen,
    reward,
    isBelow,
    person: friends[chosen.on],
    count: sent.length || thanks.nobody,
    spent: usd(spent),
    earned: usd(reward.on ? spent * thanks.share : sent.length * thanks.each),
  };
}

/** The line from a friend to the one who sent them, in a picture of 700 by 540. */
export function branch(i: number) {
  const { x, y, from = 0 } = friends[i];
  const at = (px: number, py: number) => `${Math.round(px * 7)} ${Math.round(py * 5.4)}`;
  const start = friends[from];
  const middle = (start.y + y) / 2;
  return `M${at(start.x, start.y)}C${at(start.x, middle)} ${at(x, middle)} ${at(x, y)}`;
}
