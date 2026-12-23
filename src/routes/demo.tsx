import { createFileRoute, redirect } from "@tanstack/react-router";

// Short address for ads and cards. The real page is /book-a-demo.
export const Route = createFileRoute("/demo")({
  beforeLoad: () => {
    throw redirect({ to: "/book-a-demo", statusCode: 301 });
  },
});
