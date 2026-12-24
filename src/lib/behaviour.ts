import { useRouter } from "@tanstack/react-router";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type RefObject,
} from "react";
import { shown, times } from "./ui";

const lessMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "motion";
const CHANGED = "motion-changed";

const stopped = () => {
  try {
    return localStorage.getItem(KEY) === "off";
  } catch {
    return false;
  }
};

/** No motion: the device asks for it, or the visitor paused it at the bottom of the page. */
export const wantsStill = () => lessMotion().matches || stopped();

/** Pauses or plays everything that moves, on every page and on the next visit. */
export function setMotion(on: boolean) {
  try {
    if (on) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, "off");
  } catch {
    // Without storage the choice cannot be kept.
  }
  window.dispatchEvent(new Event(CHANGED));
}

const onMotionChange = (tell: () => void) => {
  const device = lessMotion();
  device.addEventListener("change", tell);
  window.addEventListener(CHANGED, tell);
  return () => {
    device.removeEventListener("change", tell);
    window.removeEventListener(CHANGED, tell);
  };
};

/** The same, and the page follows when it changes. */
export const useStill = () => useSyncExternalStore(onMotionChange, wantsStill, () => false);

/** One of several things is chosen: tabs, chips, steps. */
export function usePick(start = 0) {
  const [on, set] = useState(start);
  return {
    on,
    is: (i: number) => on === i,
    show: (i: number) => shown(on === i),
    pick: (i: number) => () => set(i),
  };
}
export type Pick = ReturnType<typeof usePick>;

/** Any number of things are ticked. */
export function useTicks(start: (0 | 1)[]) {
  const [ticks, set] = useState(start.map(Boolean));
  return {
    ticks,
    on: (i: number) => ticks[i],
    show: (i: number) => shown(ticks[i]),
    flip: (i: number) => () => set((now) => now.map((tick, k) => (k === i ? !tick : tick))),
  };
}

/** Monthly or yearly prices. */
export function useBilling() {
  const [yearly, set] = useState(false);
  return {
    yearly,
    className: yearly ? "y" : "",
    toMonthly: () => set(false),
    toYearly: () => set(true),
  };
}
export type Billing = ReturnType<typeof useBilling>;

/** True while the element is on screen. */
export function useSeen<T extends Element>(ref: RefObject<T | null>, share = 0.2) {
  const [seen, set] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([entry]) => set(entry.isIntersecting), {
      threshold: share,
    });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [ref, share]);
  return seen;
}

/**
 * A scene that plays itself once, the first time you reach it: from 0 to the last step, one every `pace`
 * milliseconds. A click takes over. Without motion it stands at the end.
 */
export function useOnce<T extends HTMLElement = HTMLDivElement>(last: number, pace: number) {
  const ref = useRef<T>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [step, set] = useState(last);
  const stop = () => timers.current.forEach(clearTimeout);

  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        if (wantsStill()) return;
        set(0);
        timers.current = times(last, (i) => setTimeout(set, (i + 1) * pace, i + 1));
      },
      { threshold: 0.35 },
    );
    watch.observe(ref.current);
    return () => {
      watch.disconnect();
      stop();
    };
  }, [last, pace]);

  const pick = (i: number) => () => {
    stop();
    set(i);
  };
  return { ref, step, is: (i: number) => step === i, pick };
}

/** After a link, the keyboard and screen readers go on from where the page landed. */
export function useLandingFocus() {
  const router = useRouter();
  useEffect(
    () =>
      router.subscribe("onRendered", ({ pathChanged, hashChanged, toLocation }) => {
        if (!pathChanged && !hashChanged) return;
        const place = toLocation.hash && document.getElementById(toLocation.hash);
        const target = place || document.getElementById("content");
        if (target && target.tabIndex < 0) target.tabIndex = -1;
        target?.focus({ preventScroll: true });
      }),
    [router],
  );
}

/** Playing or paused. People who ask for less motion start paused, and can still press play. */
export function usePlayer() {
  const still = useStill();
  const [playing, set] = useState(true);
  useEffect(() => set(!still), [still]);
  const toggle = useCallback(() => set((now) => !now), []);
  return { playing, toggle };
}
export type Player = ReturnType<typeof usePlayer>;

/** A silent, looping clip that only runs while it is on screen. */
export function useClip() {
  const ref = useRef<HTMLVideoElement>(null);
  const player = usePlayer();
  const seen = useSeen(ref);
  const run = player.playing && seen;
  useEffect(() => {
    if (ref.current) playOrPause(ref.current, run);
  }, [run]);
  return { ref, ...player };
}

export function playOrPause(video: HTMLVideoElement, run: boolean) {
  if (run) void video.play().catch(() => {});
  else video.pause();
}

/** A row of cards that scrolls sideways, with two arrow buttons. */
export function useRail<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const step = (side: number) => () =>
    ref.current?.scrollBy({ left: side * 390, behavior: wantsStill() ? "auto" : "smooth" });
  return { ref, back: step(-1), next: step(1) };
}

/**
 * The short scenes at the top of a role page. Lines appear one by one, then the result, then the next scene.
 * clock[scene] holds the time shown at each step.
 */
export function useScenes(clock: readonly (readonly string[])[]) {
  const box = useRef<HTMLDivElement>(null);
  const player = usePlayer();
  const seen = useSeen(box);
  const [at, setAt] = useState(0);
  const [step, setStep] = useState(99);
  const [done, setDone] = useState(true);
  const [round, setRound] = useState(0);
  const { playing } = player;

  useEffect(() => {
    if (!playing) {
      setStep(99);
      setDone(true);
      return;
    }
    // Out of sight it waits as it is. Its size must not change while you read further down.
    if (!seen) return;
    const lines = clock[at].length - 2;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (go: () => void, ms: number) => timers.push(setTimeout(go, ms));
    setStep(0);
    setDone(false);
    for (let k = 1; k <= lines; k++) later(() => setStep(k), 500 + (k - 1) * 1900);
    later(() => setDone(true), 500 + lines * 1900);
    later(() => setAt((at + 1) % clock.length), 5200 + lines * 1900);
    return () => timers.forEach(clearTimeout);
  }, [playing, seen, at, round, clock]);

  const still = step === 99;
  return {
    ...player,
    box,
    still: still ? "still" : "",
    is: (i: number) => at === i,
    show: (i: number) => shown(at === i),
    pick: (i: number) => () => {
      setAt(i);
      setRound((now) => now + 1);
    },
    time: (i: number) => (done ? clock[i][clock[i].length - 1] : clock[i][step]),
    line: (_scene: number, i: number) => (still ? "" : i < step && i >= step - 3 ? "in" : "off"),
    finished: (_scene: number) => (done ? "" : "off"),
  };
}

/** How long one question takes, in milliseconds: it is typed, then looked up, then there is time to read. */
const ASK = { type: 1350, look: 900, read: 6350, first: 3500 };

/**
 * The Ask AI box. Questions are typed and answered one after the other while it is on screen. A click on a
 * question starts there, a yes to an answer ends the round. Paused, or without motion, the answer is simply there.
 */
export function useAsk<T extends HTMLElement = HTMLDivElement>(count: number, start: number) {
  const box = useRef<T>(null);
  const player = usePlayer();
  const still = useStill();
  const seen = useSeen(box, 0.35);
  const [turn, setTurn] = useState<{ at: number; by: "page" | "clock" | "hand" }>({
    at: start,
    by: "page",
  });
  const [step, setStep] = useState<"type" | "look" | "new" | "answer">("answer");
  const [said, setSaid] = useState(false);
  const { playing } = player;

  useEffect(() => {
    const { at, by } = turn;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (go: () => void, ms: number) => timers.push(setTimeout(go, ms));
    const next = () => setTurn({ at: (at + 1) % count, by: "clock" });
    const asks = playing || (by === "hand" && !still);
    if (!seen || said || !asks || by === "page") {
      setStep("answer");
      if (seen && playing && !said) later(next, ASK.first);
    } else {
      setStep("type");
      later(() => setStep("look"), ASK.type);
      later(() => setStep("new"), ASK.type + ASK.look);
      if (playing) later(next, ASK.type + ASK.look + ASK.read);
    }
    return () => timers.forEach(clearTimeout);
  }, [turn, said, seen, playing, still, count]);

  const ask = (at: number, by: "clock" | "hand") => {
    setSaid(false);
    setTurn({ at, by });
  };
  const is = (i: number) => turn.at === i;
  return {
    box,
    is,
    playing,
    toggle: () => {
      ask(playing ? turn.at : (turn.at + 1) % count, "clock");
      player.toggle();
    },
    pick: (i: number) => () => ask(i, "hand"),
    line: (i: number) => (is(i) ? (step === "type" ? "on ty" : "on") : ""),
    answer: (i: number) =>
      is(i) && step === "new" ? "on ak-go" : is(i) && step === "answer" ? "on" : "",
    looking: step === "look" ? "on" : "",
    said: (i: number) => is(i) && said,
    say: () => setSaid(true),
  };
}
export type Ask = Omit<ReturnType<typeof useAsk>, "box">;

/** For the line that takes the place of a button: whoever pressed it goes on from there. */
export const focusHere = (el: HTMLElement | null) => el?.focus({ preventScroll: true });

type Slider = { min: number; max: number; step: number; start: number };

/** Sliders with an answer under them. read() turns the slider values into the words that are shown. */
export function useCalc(
  sliders: Slider[],
  read: (values: number[]) => { shown: string[]; big: string; line: string },
) {
  const [values, set] = useState(sliders.map((slider) => slider.start));
  const { shown: words, big, line } = read(values);
  return {
    values,
    big,
    line,
    row: (i: number) => ({
      min: sliders[i].min,
      max: sliders[i].max,
      step: sliders[i].step,
      value: values[i],
      shown: words[i],
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        const next = Number(event.target.value);
        set((now) => now.map((value, k) => (k === i ? next : value)));
      },
    }),
  };
}
export type Calc = Omit<ReturnType<typeof useCalc>, "values">;

export const slider = (min: number, max: number, step: number, start: number): Slider => ({
  min,
  max,
  step,
  start,
});
