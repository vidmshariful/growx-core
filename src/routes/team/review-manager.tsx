import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { ReviewManagerPage } from "@/views/review-manager";

export const Route = createFileRoute("/team/review-manager")({
  beforeLoad: () => requirePage("reviewManager"),
  head: () => head("reviewManager"),
  component: ReviewManagerPage,
});
