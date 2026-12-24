import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head, organization } from "@/lib/seo";
import { HomePage } from "@/views/home";

export const Route = createFileRoute("/")({
  beforeLoad: () => requirePage("home"),
  head: () => ({
    ...head("home"),
    scripts: [{ type: "application/ld+json", children: organization }],
  }),
  component: HomePage,
});
