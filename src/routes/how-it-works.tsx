import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { HowItWorksPage } from "@/views/how-it-works";

export const Route = createFileRoute("/how-it-works")({
  beforeLoad: () => requirePage("howItWorks"),
  head: () => head("howItWorks"),
  component: HowItWorksPage,
});
