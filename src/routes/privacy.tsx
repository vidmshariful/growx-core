import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { PrivacyPage } from "@/views/privacy";

export const Route = createFileRoute("/privacy")({
  beforeLoad: () => requirePage("privacy"),
  head: () => head("privacy"),
  component: PrivacyPage,
});
