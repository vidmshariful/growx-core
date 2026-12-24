import { createElement, type CSSProperties, type FormEvent } from "react";

export const cx = (...names: (string | false | null | undefined)[]) =>
  names.filter(Boolean).join(" ") || undefined;

/** Styles that carry CSS variables. */
export const css = (style: Record<string, string | number | undefined>) => style as CSSProperties;

export const times = <T>(count: number, make: (index: number) => T) =>
  Array.from({ length: count }, (_, i) => make(i));

/** Class for a panel that can be hidden. It stays on the page, and fades in when it is shown. */
export const shown = (on: boolean) => (on ? "on0" : "off0");

export const usd = (value: number) => "$" + Math.round(value).toLocaleString("en-US");

export const stop = (event: FormEvent) => event.preventDefault();

export const noop = () => {};

/** A line break in a title is written as \n in the content files. */
export const lines = (text: string) =>
  text.split("\n").flatMap((line, i) => (i ? [createElement("br", { key: i }), line] : [line]));

/** The same title on one line, for labels that are read out. */
export const oneLine = (text: string) => text.replace(/\n/g, " ");

export const isEmail = (text: string) => /\S+@\S+\.\S+/.test(text);
