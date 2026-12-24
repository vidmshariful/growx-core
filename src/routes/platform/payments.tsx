import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { PaymentsPage } from "@/views/payments";

export const Route = createFileRoute("/platform/payments")({
  beforeLoad: () => requirePage("payments"),
  head: () => head("payments"),
  component: PaymentsPage,
});
