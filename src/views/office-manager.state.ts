import { useTicks } from "@/lib/behaviour";
import { count, WEEKS } from "@/lib/words";

export const clock = [
  ["7:59 AM", "8:00 AM", "8:05 AM", "9:40 AM", "11:15 AM", "11:15 AM"],
  ["8:59 AM", "9:00 AM", "9:30 AM", "1:10 PM", "3:45 PM", "3:45 PM"],
  ["7:59 AM", "8:00 AM", "8:10 AM", "10:20 AM", "2:00 PM", "2:00 PM"],
];

/** Minutes a week for each job in the list. */
const minutes = [60, 45, 40, 50, 30, 35, 25, 20];

export function useHours() {
  const jobs = useTicks([1, 1, 1, 0, 1, 0, 0, 1]);
  const week = minutes.reduce((sum, m, i) => sum + (jobs.ticks[i] ? m : 0), 0);
  return {
    ...jobs,
    big: count(Math.round((week * WEEKS) / 60), "hour"),
    line: week ? `back every month, about ${week} minutes a week` : "Tick a job to start",
  };
}
