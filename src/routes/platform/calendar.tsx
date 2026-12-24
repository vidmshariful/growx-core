import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { CalendarPage } from "@/views/calendar";

export const Route = createFileRoute("/platform/calendar")({
  beforeLoad: () => requirePage("calendar"),
  head: () => head("calendar"),
  component: CalendarPage,
});
