import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";
import type { ReactNode } from "react";
import { ErrorPage } from "@/components/ErrorPage";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { header } from "@/content/nav";
import { site } from "@/content/site";
import { useLandingFocus } from "@/lib/behaviour";
import { watch } from "@/lib/copying";
import { useMotion } from "@/lib/motion";
import { siteMeta } from "@/lib/seo";
import { NotFoundPage } from "@/views/not-found";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/motion.css";
import "@/styles/footer.css";

export const Route = createRootRoute({
  head: () => ({
    meta: siteMeta,
    links: [
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/inter.woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  shellComponent: Shell,
  component: Page,
  notFoundComponent: NotFoundPage,
  errorComponent: BrokenPage,
});

/** Lets a copy of this website on another address say so. Written by the server, so it costs the browser nothing. */
const copyWatch = createIsomorphicFn()
  .server(() =>
    watch(getRequestHost({ xForwardedHost: true }).split(":")[0], [
      site.brand.domain,
      `www.${site.brand.domain}`,
    ]),
  )
  .client(() => "");

function Shell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: copyWatch() }} />
        <Scripts />
      </body>
    </html>
  );
}

function Frame({ children }: { children: ReactNode }) {
  useMotion();
  useLandingFocus();
  return (
    <>
      <a className="skip" href="#content">
        {header.skip}
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}

function Page() {
  return (
    <Frame>
      {/* Every page renders here. */}
      <Outlet />
    </Frame>
  );
}

function BrokenPage(props: ErrorComponentProps) {
  return (
    <Frame>
      <ErrorPage {...props} />
    </Frame>
  );
}
