import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head, organization } from "@/lib/seo";
import { HomePage } from "@/views/home";

export const Route = createFileRoute("/")({
  beforeLoad: () => requirePage("home"),
  head: () => head("home"),
  // At the end of the page, not in <head>: AI Studio adds tags to <head>, and React trips over that.
  scripts: () => [{ type: "application/ld+json", children: organization }],
  component: HomePage,
});
