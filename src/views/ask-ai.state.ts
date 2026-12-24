import { useRef, useState } from "react";
import { steps as words } from "@/content/widgets/ask-ai";
import { cx } from "@/lib/ui";

/** The card with three steps: take out what you do not want, then say yes. */
export function useSteps(count: number) {
  const all = () => Array.from({ length: count }, () => true);
  const card = useRef<HTMLDivElement>(null);
  const [ticks, setTicks] = useState(all);
  const [done, setDone] = useState(false);
  const ticked = ticks.filter(Boolean).length;
  return {
    card,
    done,
    none: ticked === 0,
    title: done ? words.allDone : words.ready,
    note: done ? words.where : words.count[ticked],
    button: words.button[ticked],
    result: words.done[ticked],
    on: (i: number) => ticks[i],
    look: (i: number) => cx(!ticks[i] && "no", done && "did"),
    flip: (i: number) => () => {
      if (!done) setTicks(ticks.map((tick, k) => (k === i ? !tick : tick)));
    },
    say: () => setDone(ticked > 0),
    again: () => {
      setTicks(all);
      setDone(false);
      card.current?.querySelector("button")?.focus({ preventScroll: true });
    },
  };
}
