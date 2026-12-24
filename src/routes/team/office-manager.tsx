import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { OfficeManagerPage } from "@/views/office-manager";

export const Route = createFileRoute("/team/office-manager")({
  beforeLoad: () => requirePage("officeManager"),
  head: () => head("officeManager"),
  component: OfficeManagerPage,
});
