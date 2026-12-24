import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { FollowUpRepPage } from "@/views/follow-up-rep";

export const Route = createFileRoute("/team/follow-up-rep")({
  beforeLoad: () => requirePage("followUpRep"),
  head: () => head("followUpRep"),
  component: FollowUpRepPage,
});
