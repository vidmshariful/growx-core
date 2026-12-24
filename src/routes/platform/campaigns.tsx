import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { CampaignsPage } from "@/views/campaigns";

export const Route = createFileRoute("/platform/campaigns")({
  beforeLoad: () => requirePage("campaigns"),
  head: () => head("campaigns"),
  component: CampaignsPage,
});
