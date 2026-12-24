import { useMatches } from "@tanstack/react-router";
import { useEffect } from "react";
import { useStill } from "./behaviour";

/** Every block in a section rises into place when you reach it. The first screen has its own start. */
const BLOCKS =
  "main section:not(.hero, .nf, .lg-s) .wrap > *, .logos > *, .dome, .ix-ms > li, .hero .wrap > *";

/** These hold cards or lines that rise one after the other, instead of all at once. */
const GROUPS = [
  ".head, .rowh, .two, .l, .cta > .t",
  ".bento, .how, .story, .wall, .plans, .acc, .gd, .q3, .fx, .twop, .duo",
  ".miss, .pile, .onep, .r6, .tln, .cx-3, .cx-near, .ix-nu, .ca-wy, .ws-an, .py-w, .rp-q",
  ".mf-b, .mf-x, .ct-w, .ct-q, .ab-ru, .ab-fa, .nf-d, .ak-w, .ak-r, .ak-g",
  ".jc-w, .so-dm, .pa-3, .rf-w",
].join();

/** Moved by the scroll itself, or by the start of the page. */
const LEAVE = ".skybg, .copy, .mh, .ct-t, .ca-top, .phone, .day, .ix-th > *, .hero .plans";

/** Small scenes. What is inside comes one by one, the way it happens on a real day. */
const PLAY = [
  // Home
  ".recep .viz, .off .viz, .msgs, .steps3, .bars, .wk, .ask ul, .nums, .phone .tr",
  // A note on a photo, and small pictures in a card
  ".ov, .ov1, .ntf, .mc, .mu, .ab-ev:not(:has(.ab-ct))",
  // Pictures of the app
  ".gx .dn svg, .gx .vals, .gx .wb:has(.fn), .gx .al",
  // Tables, tabs, steps and lists of parts
  ".tbl tbody, .jobs, .path, .rail, .hand, .sheet dl, .mates ul, .cx-case dl",
  // The six roles
  ".stat3, .nine, .fu, .ba, .outs, .pass ol",
  // How it works, Pricing, About, Book a demo, Contact
  ".us2 ul, .rdl, .lns, .chg ol, .mtr, .sul, .ab-six, .ab-ct, .ab-no ul, .bd-ru, .ct-st ul",
  // The parts of the platform
  ".sw9, .oldp ul, .newp ul, .ph3s, .lg12, .mv ul, .ix-nu figcaption",
  ".ca-rm ol, .ca-tl .cl, .ca-wh ul, .pi-tb, .pi-sb, .qt ul, .pi-ow ol, .ws-an .cl, .ws-qr ul",
  ".dots, .cg-r ol, .cg-r .end, .cg-m .rw, .au-n ol, .au-r, .rv-l ul, .rv-b ol",
  ".py-l .sl, .py-f ol, .rp-f ol, .hm1, .rp-q .sb, .rp-q .mb",
  ".ig-d .old, .ig-d dl, .ig-t ul, .ig-st, .mf-c ol, .mf-p .gr, .mf-m .sc ul",
  // Ask AI
  ".ak-w .tk, .ak-card ul, .ak-v .cd ul, .ak-wk ol, .ak-me, .ak-at ul",
  // Jobs and crews, social messages, referrals
  ".jc-c .tx ul, .jc-z ul, .jc-m, .jc-v ol, .so-dm .am ul, .so-ch, .mf-rf ul",
  // First screens that start below the edge of a phone
  ".hero :is(.rg0, .prc.plans, .pi-bd, .cg-3, .rp-b, .ig-w, .mf-i, .ab-day)",
].join();

/** Numbers that count up when their scene plays. */
const COUNT = ".nums b, .stat3 b, .ab-ct b, .cg-r .end b, .cx-case dd";

/**
 * Motion for every page. A page is complete without it: only what is still below the screen is hidden,
 * and only until you get there. How it moves is in src/styles/motion.css.
 */
export function useMotion() {
  const still = useStill();
  const page = useMatches({ select: (matches) => matches.at(-1)?.id });

  useEffect(() => {
    const page = document.documentElement;
    page.toggleAttribute("data-still", still);
    page.toggleAttribute("data-glide", !still);
  }, [still]);

  useEffect(() => {
    if (still) return;
    const stopRise = arrive(blocks(), "rise", 8, (el, i) =>
      el.style.setProperty("--i", String(Math.min(i, 5))),
    );
    const stopPlay = arrive(document.querySelectorAll(PLAY), "play", 14, (el) => {
      number(el);
      el.querySelectorAll<HTMLElement>(COUNT).forEach(countUp);
    });
    return () => {
      stopRise();
      stopPlay();
    };
  }, [still, page]);
}

const blocks = () =>
  [...document.querySelectorAll(BLOCKS)]
    .flatMap((el) => (el.matches(GROUPS) ? [...el.children] : [el]))
    .filter((el) => !el.matches(PLAY) && !el.matches(LEAVE));

/** Marks elements "wait", then "go" once they are `up` percent above the bottom of the screen. */
function arrive(
  elements: Iterable<Element>,
  kind: "rise" | "play",
  up: number,
  go: (el: HTMLElement, i: number) => void,
) {
  const marked: HTMLElement[] = [];
  const clear = (el: HTMLElement) => delete el.dataset[kind];
  const watch = new IntersectionObserver(
    (entries) =>
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          const el = entry.target as HTMLElement;
          watch.unobserve(el);
          go(el, i);
          el.dataset[kind] = "go";
          // Done. Otherwise it would play again each time a tab brings it back.
          setTimeout(clear, 6000, el);
        }),
    { rootMargin: `0px 0px -${up}% 0px` },
  );
  // First read where everything is, then mark it. What you already see stays as it is.
  [...elements]
    .filter((el) => el.getBoundingClientRect().top >= window.innerHeight)
    .forEach((element) => {
      const el = element as HTMLElement;
      marked.push(el);
      el.dataset[kind] = "wait";
      watch.observe(el);
    });
  return () => {
    watch.disconnect();
    marked.forEach(clear);
  };
}

/** Tells every part of a scene its place in the row, and how many there are. */
function number(scene: HTMLElement) {
  const parts = scene.querySelectorAll<HTMLElement>(":scope > *, :scope svg > rect");
  scene.style.setProperty("--of", String(scene.children.length));
  parts.forEach((part) =>
    part.style.setProperty("--k", String([...part.parentElement!.children].indexOf(part))),
  );
}

/** Counts a number up to what is written there: "31", "48s", "4.9" and "$1,395" all work. */
function countUp(el: HTMLElement, i: number) {
  const node = el.firstChild;
  const text = node?.nodeValue ?? "";
  const [, before, digits, after] = /^(\D*)(\d[\d.,]*)(.*)$/.exec(text) ?? [];
  if (!node || !digits) return;
  const end = Number(digits.replaceAll(",", ""));
  const places = digits.split(".")[1]?.length ?? 0;
  const read = { minimumFractionDigits: places, maximumFractionDigits: places };
  const start = performance.now() + i * 160;
  let last = text;
  const step = (now: number) => {
    // Something else has changed the number since: leave it.
    if (node.nodeValue !== last) return;
    const p = Math.min(1, Math.max(0, (now - start) / 1200));
    const value = (end * (1 - (1 - p) ** 3)).toLocaleString("en-US", read);
    last = p < 1 ? before + value + after : text;
    node.nodeValue = last;
    if (p < 1) requestAnimationFrame(step);
  };
  step(start);
}
