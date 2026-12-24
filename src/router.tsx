import { createRouter } from "@tanstack/react-router";
import { ErrorPage } from "@/components/ErrorPage";
import { wantsStill } from "@/lib/behaviour";
import { routeTree } from "./routeTree.gen";

/** A new visit, not a reload and not a way back to a page that was left halfway down. */
const isNewVisit = () => {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return entry?.type === "navigate";
};

let first = typeof window !== "undefined";
/**
 * A page on a new visit already starts at the top. When the code starts, the router would put it there once more,
 * and pull back a visitor who has begun to scroll. So the first time, it only does that when there is a place to go to.
 */
const placePage = ({ location }: { location: { hash: string } }) => {
  const skip = first && !location.hash && isNewVisit();
  first = false;
  return !skip;
};

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: placePage,
    // A new page starts at the top at once. Only links to a place on the same page glide.
    scrollRestorationBehavior: "instant",
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ErrorPage,
    // A soft fade from page to page. Not for links to a place on the same page.
    defaultViewTransition: {
      types: ({ pathChanged }) => (pathChanged && !wantsStill() ? ["page"] : false),
    },
  });
