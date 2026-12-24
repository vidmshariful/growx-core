import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { PricingPage } from "@/views/pricing";

export const Route = createFileRoute("/pricing")({
  beforeLoad: () => requirePage("pricing"),
  head: () => head("pricing"),
  component: PricingPage,
});
