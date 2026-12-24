import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { WebsitesPage } from "@/views/websites";

export const Route = createFileRoute("/platform/websites")({
  beforeLoad: () => requirePage("websites"),
  head: () => head("websites"),
  component: WebsitesPage,
});
