import { useEffect, useRef, useState } from "react";
import { playOrPause, usePlayer, useSeen, wantsStill } from "@/lib/behaviour";

const SCENES = 4;
const SECONDS = 7;

/** The film of a normal day: four clips, one after the other, only while it is on screen. */
export function useDay() {
  const box = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const player = usePlayer();
  const seen = useSeen(box, 0.25);
  const [at, setAt] = useState(0);
  const run = player.playing && seen;

  useEffect(() => {
    videos.current.forEach((video, i) => video && playOrPause(video, run && i === at));
    if (!run) return;
    const next = setTimeout(() => setAt((at + 1) % SCENES), SECONDS * 1000);
    return () => clearTimeout(next);
  }, [run, at]);

  return {
    ...player,
    box,
    auto: run ? "auto" : "",
    is: (i: number) => at === i,
    show: (i: number) => (at === i ? "on" : ""),
    pick: (i: number) => () => setAt(i),
    video: (i: number) => (el: HTMLVideoElement | null) => {
      videos.current[i] = el;
    },
  };
}

/** The customer story opens over the page. Escape or Close brings you back to the button. */
export function useStory() {
  const [isOpen, set] = useState(false);
  const back = useRef<HTMLElement | null>(null);
  return {
    isOpen,
    still: isOpen && wantsStill(),
    open: () => {
      back.current = document.activeElement as HTMLElement;
      set(true);
    },
    close: () => {
      set(false);
      back.current?.focus();
    },
  };
}
export type Story = ReturnType<typeof useStory>;
