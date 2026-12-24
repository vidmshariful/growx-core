import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { ContactPage } from "@/views/contact";

export const Route = createFileRoute("/contact")({
  beforeLoad: () => requirePage("contact"),
  head: () => head("contact"),
  component: ContactPage,
});
