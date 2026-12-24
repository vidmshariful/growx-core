import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { IntegrationsPage } from "@/views/integrations";

export const Route = createFileRoute("/platform/integrations")({
  beforeLoad: () => requirePage("integrations"),
  head: () => head("integrations"),
  component: IntegrationsPage,
});
