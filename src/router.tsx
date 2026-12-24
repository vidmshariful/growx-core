import { createRouter } from "@tanstack/react-router";
import { ErrorPage } from "@/components/ErrorPage";
import { wantsStill } from "@/lib/behaviour";
import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: ErrorPage,
    // A soft fade from page to page. Not for links to a place on the same page.
    defaultViewTransition: {
      types: ({ pathChanged }) => (pathChanged && !wantsStill() ? ["page"] : false),
    },
  });
