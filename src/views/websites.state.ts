import { useState } from "react";
import { useTicks } from "@/lib/behaviour";
import { formAdvice as words } from "@/content/widgets/websites";
import { basket as startBasket, shelf, shopWords } from "@/content/widgets/shop";
import { usd } from "@/lib/ui";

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

/** The little shop. The shelf counts down, and leaving without paying brings a friendly text. */
export function useShop() {
  const [basket, setBasket] = useState(startBasket);
  const [sold, setSold] = useState(shelf.map(() => 0));
  const [panel, setPanel] = useState<"basket" | "ordered" | "left">("basket");

  const count = basket.reduce((sum, n) => sum + n, 0);
  const total = usd(basket.reduce((sum, n, i) => sum + n * shelf[i].price, 0));
  const first = basket.findIndex((n) => n > 0);

  /** One more or one less. After an order or a break it starts a new basket. */
  const change = (item: number, by: 1 | -1) => () => {
    const start = panel === "ordered" ? shelf.map(() => 0) : basket;
    const top = shelf[item].stock - sold[item];
    setBasket(start.map((n, i) => (i === item ? Math.max(0, Math.min(top, n + by)) : n)));
    setPanel("basket");
  };

  return {
    panel,
    total,
    count: panel === "ordered" ? 0 : count,
    pay: shopWords.pay(total),
    paid: shopWords.paid(total),
    reminder: first < 0 ? "" : shopWords.reminder(shopWords.andMore(shelf[first].short, count - 1)),
    item: (i: number) => {
      const inBasket = panel === "ordered" ? 0 : basket[i];
      const left = shelf[i].stock - sold[i] - inBasket;
      return {
        inBasket,
        isLow: left <= 3,
        stock:
          left <= 0 ? shopWords.soldOut : left <= 3 ? shopWords.few(left) : shopWords.left(left),
        line: shopWords.line(basket[i], shelf[i].price),
        sum: usd(basket[i] * shelf[i].price),
        more: change(i, 1),
        less: change(i, -1),
      };
    },
    order: () => {
      if (!count) return;
      setSold((now) => now.map((n, i) => n + basket[i]));
      setPanel("ordered");
    },
    leave: () => setPanel("left"),
    comeBack: () => setPanel("basket"),
    again: () => {
      setBasket(shelf.map(() => 0));
      setPanel("basket");
    },
  };
}
