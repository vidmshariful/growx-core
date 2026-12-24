import { useState } from "react";
import { noGap, slotWords as words } from "@/content/widgets/calendar";
import { slider, useCalc } from "@/lib/behaviour";
import { shown } from "@/lib/ui";
import { count } from "@/lib/words";

/** The little booking page: a day, a time, and what lands in the owner's calendar. */
export function useSlot() {
  const [day, setDay] = useState(2);
  const [time, setTime] = useState(2);
  const [booked, setBooked] = useState(false);
  const when = `${words.days[day]} at ${words.times[time]}`;
  return {
    isDay: (i: number) => day === i,
    pickDay: (i: number) => () => setDay(i),
    isTime: (i: number) => time === i,
    pickTime: (i: number) => () => setTime(i),
    when,
    button: words.book + when,
    book: () => setBooked(true),
    reset: () => setBooked(false),
    panel: (i: number) => shown(booked === (i === 1)),
    okClass: booked ? "in" : "",
  };
}

/** Everything below is in minutes after midnight. The picture runs from 8 AM to 7 PM. */
const FROM = 8 * 60;
const TO = 19 * 60;
const LUNCH = [12 * 60, 13 * 60];
const TAKEN = [
  [10 * 60, 11 * 60],
  [15 * 60, 16 * 60],
];

const place = (from: number, minutes: number) => ({
  top: (((from - FROM) / (TO - FROM)) * 100).toFixed(2) + "%",
  height: ((minutes / (TO - FROM)) * 100).toFixed(2) + "%",
});

const clock = (t: number) =>
  `${((Math.floor(t / 60) + 11) % 12) + 1}:${String(t % 60).padStart(2, "0")}`;

function duration(minutes: number) {
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.floor(minutes / 60);
  return minutes % 60 ? `${count(hours, "hour")} ${minutes % 60}` : count(hours, "hour");
}

/** Every start time that fits around the visits already booked. */
function openTimes(start: number, end: number, length: number, gap: number, lunch: boolean) {
  const busy = [...TAKEN.map(([from, to]) => [from - gap, to + gap]), ...(lunch ? [LUNCH] : [])];
  const open: number[] = [];
  let t = start;
  while (t + length <= end) {
    const hit = busy.find(([from, to]) => t < to && t + length > from);
    if (hit) t = hit[1];
    else {
      open.push(t);
      t += length + gap;
    }
  }
  return open;
}

const sliders = [slider(30, 120, 15, 45), slider(0, 30, 5, 10), slider(8, 11, 1, 8)];

export function useRules() {
  const [lunch, setLunch] = useState(true);
  const [late, setLate] = useState(false);
  const { row, values } = useCalc(sliders, ([length, gap, start]) => ({
    shown: [duration(length), gap ? `${gap} minutes` : noGap, `${start}:00 AM`],
    big: "",
    line: "",
  }));
  const [length, gap, start] = values;
  const end = late ? TO : 17 * 60;
  const open = openTimes(start * 60, end, length, gap, lunch);
  return {
    row,
    lunch,
    flipLunch: () => setLunch((now) => !now),
    lunchClass: shown(lunch),
    late,
    flipLate: () => setLate((now) => !now),
    closedStyle: { ...place(end, TO - end), display: late ? "none" : undefined },
    count: open.length,
    slotClass: (i: number) => shown(i < open.length),
    slotTime: (i: number) => (i < open.length ? clock(open[i]) : ""),
    slotStyle: (i: number) => (i < open.length ? place(open[i], length) : undefined),
  };
}
