import { createFileRoute, redirect } from "@tanstack/react-router";
import { routes } from "@/content/routes";

/** Short address for ads and cards. Tracking tags in the address are kept. */
export const Route = createFileRoute("/demo")({
  beforeLoad: ({ location }) => {
    throw redirect({ href: routes.demo + location.searchStr, statusCode: 301 });
  },
});
