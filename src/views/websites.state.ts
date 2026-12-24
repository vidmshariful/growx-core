import { useTicks } from "@/lib/behaviour";
import { formAdvice as words } from "@/content/widgets/websites";

/** Seconds it takes to fill in each field of the form. */
const seconds = [4, 7, 5, 9, 14, 20, 12, 10];
const all = seconds.reduce((a, b) => a + b, 0);

export function useFields() {
  const fields = useTicks([1, 1, 1, 0, 0, 0, 0, 0]);
  const total = seconds.reduce((sum, s, i) => sum + (fields.ticks[i] ? s : 0), 0);
  return {
    ...fields,
    time: total ? `${total} seconds` : words.nothing,
    barStyle: { width: ((total / all) * 100).toFixed(1) + "%" },
    tone: total > 45 ? "bad" : total > 22 ? "so" : "ok",
    advice: !total ? words.empty : total > 45 ? words.long : total > 22 ? words.fine : words.short,
  };
}
