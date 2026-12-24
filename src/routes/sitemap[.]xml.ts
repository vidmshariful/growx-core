import { createFileRoute } from "@tanstack/react-router";
import { routes } from "@/content/routes";
import { site } from "@/content/site";
import { isOn } from "@/lib/modules";

/** Lists every page that is switched on. */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const pages = Object.entries(routes)
          .filter(([id]) => isOn(id))
          .map(([, path]) => `  <url><loc>${site.urls.site}${path}</loc></url>`);
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...pages,
          "</urlset>",
        ].join("\n");
        return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
      },
    },
  },
});
