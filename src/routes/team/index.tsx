import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { YourTeamPage } from "@/views/your-team";

export const Route = createFileRoute("/team/")({
  beforeLoad: () => requirePage("team"),
  head: () => head("team"),
  component: YourTeamPage,
});
