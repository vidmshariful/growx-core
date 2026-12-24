import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { MessengerPage } from "@/views/messenger";

export const Route = createFileRoute("/team/messenger")({
  beforeLoad: () => requirePage("messenger"),
  head: () => head("messenger"),
  component: MessengerPage,
});
