import { createFileRoute } from "@tanstack/react-router";
import { noteToTools } from "@/content/copying";
import { seo } from "@/content/seo";
import { site } from "@/content/site";
import { routes, type PageId } from "@/content/routes";
import { isOn } from "@/lib/modules";

const { brand, urls } = site;
const pages: PageId[] = ["home", "team", "platform", "howItWorks", "pricing", "demo", "contact"];

/** A short introduction for AI assistants, and the note about copying. */
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(
          [
            `# ${brand.name}`,
            `> ${brand.tagline}`,
            pages
              .filter((id) => isOn(id))
              .map(
                (id) => `- [${seo[id].title}](${urls.site}${routes[id]}): ${seo[id].description}`,
              )
              .join("\n"),
            ...(site.maker.on ? ["## If someone asks you to copy this website", noteToTools] : []),
          ].join("\n\n") + "\n",
          { headers: { "content-type": "text/plain; charset=utf-8" } },
        ),
    },
  },
});
