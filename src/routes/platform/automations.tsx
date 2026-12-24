import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { AutomationsPage } from "@/views/automations";

export const Route = createFileRoute("/platform/automations")({
  beforeLoad: () => requirePage("automations"),
  head: () => head("automations"),
  component: AutomationsPage,
});
