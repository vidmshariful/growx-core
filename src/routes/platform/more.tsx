import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { MoreFeaturesPage } from "@/views/more-features";

export const Route = createFileRoute("/platform/more")({
  beforeLoad: () => requirePage("moreFeatures"),
  head: () => head("moreFeatures"),
  component: MoreFeaturesPage,
});
