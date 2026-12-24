import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { AskAiPage } from "@/views/ask-ai";

export const Route = createFileRoute("/platform/ask-ai")({
  beforeLoad: () => requirePage("askAi"),
  head: () => head("askAi"),
  component: AskAiPage,
});
