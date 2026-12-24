import { useTicks } from "@/lib/behaviour";
import { ready as words } from "@/content/widgets/how-it-works";

/** The checklist of things to bring to the setup call. */
export function useReady() {
  const list = useTicks([1, 1, 0, 1, 0, 1, 0, 0]);
  const count = list.ticks.filter(Boolean).length;
  return {
    ...list,
    count,
    angle: count * 45 + "deg",
    line: count < 3 ? words.few : count < 6 ? words.some : count < 8 ? words.most : words.all,
  };
}
