import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { ReceptionistPage } from "@/views/receptionist";

export const Route = createFileRoute("/team/receptionist")({
  beforeLoad: () => requirePage("receptionist"),
  head: () => head("receptionist"),
  component: ReceptionistPage,
});
