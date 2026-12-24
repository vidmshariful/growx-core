import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { MessagingPolicyPage } from "@/views/messaging-policy";

export const Route = createFileRoute("/messaging-policy")({
  beforeLoad: () => requirePage("messagingPolicy"),
  head: () => head("messagingPolicy"),
  component: MessagingPolicyPage,
});
