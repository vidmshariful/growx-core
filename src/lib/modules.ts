import { notFound } from "@tanstack/react-router";
import { routes, type PageId } from "@/content/routes";
import { site } from "@/content/site";

/** The one place that decides whether a page exists. */
export const isOn = (id: string) => id in routes && site.modules[id] !== false;

export const pagePath = (id: string) => routes[id as PageId] ?? routes.home;

/** For a route's beforeLoad: a page that is switched off answers "page not found". */
export function requirePage(id: PageId) {
  if (!isOn(id)) throw notFound();
}
