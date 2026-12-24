import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { PipelinePage } from "@/views/pipeline";

export const Route = createFileRoute("/platform/pipeline")({
  beforeLoad: () => requirePage("pipeline"),
  head: () => head("pipeline"),
  component: PipelinePage,
});
