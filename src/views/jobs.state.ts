import { useRef, useState } from "react";
import { crewWords, day, dayWords as words, drive } from "@/content/widgets/jobs";
import { usePick, useTicks } from "@/lib/behaviour";
import { css } from "@/lib/ui";

const SPAN = day.closes - day.opens;
const NOBODY = -1;

/** 14.5 is "2:30". */
const clock = (t: number) =>
  `${((Math.floor(t) + 11) % 12) + 1}:${String(Math.round((t % 1) * 60)).padStart(2, "0")}`;

/** Where something is on the board, as a share of the day. */
const place = (from: number, to: number) =>
  css({
    "--s": ((from - day.opens) / SPAN).toFixed(4),
    "--d": ((to - from) / SPAN).toFixed(4),
  });

/** The day board: pick a job that waits, then a time that is free. */
export function useBoard() {
  const [picked, setPicked] = useState(0);
  /** Job number to slot number. */
  const [given, setGiven] = useState<Record<number, number>>({});
  const [last, setLast] = useState(NOBODY);
  const list = useRef<HTMLUListElement>(null);

  const slotOf = (job: number) =>
    given[job] === undefined ? undefined : day.waiting[job].slots[given[job]];

  /** Nobody is in two places at once. */
  const isFree = (job: number, slot: number) => {
    const { crew, from } = day.waiting[job].slots[slot];
    const to = from + day.waiting[job].hours;
    const clash = (other: { crew: number; from: number; to: number }) =>
      other.crew === crew && other.from < to && other.to > from;
    const others = day.waiting.flatMap((other, i) => {
      const at = i === job ? undefined : slotOf(i);
      return at ? [{ ...at, to: at.from + other.hours }] : [];
    });
    return ![...day.booked, ...others].some(clash);
  };

  const takeBack = (job: number) => {
    const { [job]: _, ...rest } = given;
    setGiven(rest);
    setPicked(job);
    setLast(NOBODY);
  };
  const give = (job: number, slot: number) => {
    const next = { ...given, [job]: slot };
    setGiven(next);
    setLast(job);
    setPicked(day.waiting.findIndex((_, i) => next[i] === undefined));
  };

  const done = Object.keys(given).length;
  const firstName = (job: number) => day.waiting[job].who.split(" ")[0];
  const at = last === NOBODY ? undefined : slotOf(last);
  const news = at && words.given(day.crew[at.crew].name, clock(at.from), firstName(last));

  return {
    list,
    hours: Array.from({ length: SPAN }, (_, i) => ({
      style: css({ "--s": (i / SPAN).toFixed(4) }),
      label: ((day.opens + i + 11) % 12) + 1,
      half: day.opens + i < 12 ? " AM" : " PM",
    })),
    place,
    waiting: words.jobs(day.waiting.length - done),
    total: words.total(day.booked.length + done, day.crew.length),
    say:
      done === day.waiting.length
        ? `${news ?? ""} ${words.full}`.trim()
        : (news ?? words.pick(firstName(Math.max(picked, 0)))),
    started: done > 0,
    reset: () => {
      setGiven({});
      setPicked(0);
      setLast(NOBODY);
      // The button goes away, so the keyboard goes on from the first job.
      list.current?.querySelector("button")?.focus({ preventScroll: true });
    },
    job: (job: number) => {
      const slot = slotOf(job);
      return {
        done: Boolean(slot),
        picked: picked === job,
        note: slot ? `${day.crew[slot.crew].name}, ${clock(slot.from)}` : day.waiting[job].wish,
        pick: () => takeBack(job),
      };
    },
    slot: (job: number, slot: number) => {
      const { crew, from } = day.waiting[job].slots[slot];
      const { name } = day.crew[crew];
      const isIn = given[job] === slot;
      const isOpen = given[job] === undefined && picked === job && isFree(job, slot);
      return {
        className: isIn ? "in" : isOpen ? "op" : "no",
        style: place(from, from + day.waiting[job].hours),
        time: clock(from),
        label: isIn
          ? words.take(day.waiting[job].label, name, clock(from))
          : words.give(name, clock(from)),
        press: () => (isIn ? takeBack(job) : give(job, slot)),
      };
    },
  };
}

/** Two ways to drive the same five stops. The best one is there first. */
export function useDrive() {
  const { on, is, pick } = usePick(1);
  return {
    is,
    pick,
    way: drive.ways[on],
    number: (stop: number) => drive.ways[on].order.indexOf(stop) + 1,
  };
}

/** The crew's phone: tick the list, then the invoice can go. */
export function useVisit() {
  const { ticks, on, flip } = useTicks([1, 1, 0, 0]);
  const [sent, setSent] = useState(false);
  const left = ticks.filter((tick) => !tick).length;
  return {
    on,
    flip,
    sent,
    waits: left > 0,
    button: left ? crewWords.left(left) : crewWords.finish,
    finish: () => {
      if (!left) setSent(true);
    },
    again: () => {
      ticks.forEach((_, i) => flip(i)());
      setSent(false);
    },
  };
}
