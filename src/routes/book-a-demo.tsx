import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { BookADemoPage } from "@/views/book-a-demo";

export const Route = createFileRoute("/book-a-demo")({
  beforeLoad: () => requirePage("demo"),
  head: () => head("demo"),
  component: BookADemoPage,
});
