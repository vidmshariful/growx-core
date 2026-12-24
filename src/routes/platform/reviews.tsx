import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { ReviewsPage } from "@/views/reviews";

export const Route = createFileRoute("/platform/reviews")({
  beforeLoad: () => requirePage("reviews"),
  head: () => head("reviews"),
  component: ReviewsPage,
});
