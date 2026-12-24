import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { InboxPage } from "@/views/inbox";

export const Route = createFileRoute("/platform/inbox")({
  beforeLoad: () => requirePage("inbox"),
  head: () => head("inbox"),
  component: InboxPage,
});
