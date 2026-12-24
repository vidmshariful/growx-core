import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { JobsPage } from "@/views/jobs";

export const Route = createFileRoute("/platform/jobs")({
  beforeLoad: () => requirePage("jobs"),
  head: () => head("jobs"),
  component: JobsPage,
});
