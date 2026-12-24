import { useEffect, useState } from "react";
import { usePlayer } from "@/lib/behaviour";

/** Where each event sits on the line of the day, in percent, and its time. */
const events: [number, string][] = [
  [0, "6:00 AM"],
  [7.5, "7:12 AM"],
  [9.4, "7:30 AM"],
  [13, "8:05 AM"],
  [18.8, "9:00 AM"],
  [32.3, "11:10 AM"],
  [41.7, "12:40 PM"],
  [43.8, "1:00 PM"],
  [51.4, "2:14 PM"],
  [56.2, "3:00 PM"],
  [63.6, "4:10 PM"],
  [71.9, "5:30 PM"],
  [81.2, "7:00 PM"],
  [91.7, "8:40 PM"],
  [94.8, "9:10 PM"],
];

export function useClock() {
  const player = usePlayer();
  const [at, set] = useState(8);
  useEffect(() => {
    if (!player.playing) return;
    const tick = setInterval(() => set((now) => (now + 1) % events.length), 1700);
    return () => clearInterval(tick);
  }, [player.playing]);
  return {
    ...player,
    left: events[at][0] + "%",
    time: events[at][1],
    now: (i: number) => (i === at ? "now" : ""),
  };
}
