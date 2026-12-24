import { crowdMessages as words } from "@/content/widgets/campaigns";
import { useOnce, useTicks } from "@/lib/behaviour";
import { css, cx } from "@/lib/ui";

/** Forty dots stand for the whole list. Each one says which of the five filters it fits. */
const people =
  "10011 01010 11100 10011 11011 11010 10011 10000 11110 10000 11010 11001 11001 11101 00101 01011 00001 10010 11011 11011 10011 01100 11001 00011 10101 00110 11001 10111 11111 11000 00111 00010 10001 10000 00010 01001 01011 00001 00001 01011".split(
    " ",
  );
const PER_DOT = 31;

/** Who gets the message: tick filters, and see how many people are left. */
export function useCrowd() {
  const filters = useTicks([0, 1, 0, 0, 0]);
  const [regular, holiday, away, near, reader] = filters.ticks;
  const fits = people.map((person) => filters.ticks.every((on, i) => !on || person[i] === "1"));
  const left = fits.filter(Boolean).length;
  return {
    ...filters,
    count: (left * PER_DOT).toLocaleString("en-US"),
    dot: (i: number) => (fits[i] ? "" : "no"),
    message: !left
      ? words.nobody
      : away
        ? words.away
        : holiday
          ? words.holiday
          : regular
            ? words.regular
            : near
              ? words.near
              : reader
                ? words.reader
                : words.everyone,
  };
}

/** The same four ads, first by clicks and then by jobs, once, so the point lands by itself. */
export function usePaid(ads: { clicks: number; jobs: number }[]) {
  const { ref, step, is, pick } = useOnce(1, 2300);
  const score = ads.map((ad) => (step ? ad.jobs : ad.clicks));
  const best = Math.max(...score);
  return {
    ref,
    step,
    is,
    pick,
    card: (i: number) => {
      const place = score.filter((other) => other > score[i]).length;
      return {
        rank: place + 1,
        className: cx(place === 0 && "top", step ? "bj" : "bc"),
        style: css({
          "--i": place,
          "--x": place % 2,
          "--y": Math.floor(place / 2),
          "--w": Math.max(4, (score[i] / best) * 100).toFixed(1) + "%",
        }),
      };
    },
  };
}
