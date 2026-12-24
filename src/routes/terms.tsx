import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { TermsPage } from "@/views/terms";

export const Route = createFileRoute("/terms")({
  beforeLoad: () => requirePage("terms"),
  head: () => head("terms"),
  component: TermsPage,
});
