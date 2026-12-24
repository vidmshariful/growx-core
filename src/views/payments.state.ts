import { slider, useCalc } from "@/lib/behaviour";
import { usd } from "@/lib/ui";
import { openInvoices } from "@/content/widgets/payments";

/** 64 invoices, in the order they get paid. */
const order = [
  17, 62, 43, 24, 5, 50, 31, 12, 57, 38, 19, 0, 45, 26, 7, 52, 33, 14, 59, 40, 21, 2, 47, 28, 9, 54,
  35, 16, 61, 42, 23, 4, 49, 30, 11, 56, 37, 18, 63, 44, 25, 6, 51, 32, 13, 58, 39, 20, 1, 46, 27,
  8, 53, 34, 15, 60, 41, 22, 3, 48, 29, 10, 55, 36,
];
const paid = [40, 52, 60, 63];

export const paidCount = (day: number) => paid[day];
export const paidLine = (day: number) => openInvoices[day];
export const paidDot = (day: number, invoice: number) =>
  order.indexOf(invoice) < paid[day] ? "p" : "";

const sliders = [slider(5, 200, 1, 42), slider(5, 150, 1, 29)];

export const usePlanMoney = () =>
  useCalc(sliders, ([members, price]) => ({
    shown: [String(members), usd(price)],
    big: usd(members * price),
    line: usd(members * price * 12) + " a year.",
  }));
