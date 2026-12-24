import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { caughtPage, isCopier } from "./lib/copying";
import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Tools that copy websites get a friendly message instead of the page. Files such as
// robots.txt, and the calls the site makes itself, are left alone.
const copyingMiddleware = createMiddleware().server(({ next, request, pathname, handlerType }) => {
  const page = handlerType === "router" && !/\.\w+$/.test(pathname);
  return page && isCopier(request.headers.get("user-agent")) ? caughtPage() : next();
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, csrfMiddleware, copyingMiddleware],
}));
