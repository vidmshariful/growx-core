import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { ReportsPage } from "@/views/reports";

export const Route = createFileRoute("/platform/reports")({
  beforeLoad: () => requirePage("reports"),
  head: () => head("reports"),
  component: ReportsPage,
});
