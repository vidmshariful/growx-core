import { createFileRoute } from "@tanstack/react-router";
import { requirePage } from "@/lib/modules";
import { head } from "@/lib/seo";
import { PlatformPage } from "@/views/platform";

export const Route = createFileRoute("/platform/")({
  beforeLoad: () => requirePage("platform"),
  head: () => head("platform"),
  component: PlatformPage,
});
