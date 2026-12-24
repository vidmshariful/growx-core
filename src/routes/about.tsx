import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { AboutPage } from "@/views/about";

export const Route = createFileRoute("/about")({
  beforeLoad: () => requirePage("about"),
  head: () => head("about"),
  component: AboutPage,
});
