import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { MarketerPage } from "@/views/marketer";

export const Route = createFileRoute("/team/marketer")({
  beforeLoad: () => requirePage("marketer"),
  head: () => head("marketer"),
  component: MarketerPage,
});
