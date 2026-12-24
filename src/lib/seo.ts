import { noteToTools } from "@/content/copying";
import { routes, type PageId } from "@/content/routes";
import { seo } from "@/content/seo";
import { site } from "@/content/site";

const { brand, urls, contact } = site;

/** Title, description, canonical address and share picture of one page. */
export function head(id: PageId) {
  const { title, description } = seo[id];
  const url = urls.site + routes[id];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** The same on every page. */
export const siteMeta = [
  { charSet: "utf-8" },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
  { name: "theme-color", content: "#ffffff" },
  ...(site.maker.on ? [{ name: "note-to-ai-tools", content: noteToTools }] : []),
  { property: "og:type", content: "website" },
  { property: "og:site_name", content: brand.name },
  { property: "og:image", content: `${urls.site}/brand/share.jpg` },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { property: "og:image:alt", content: `${brand.name}. ${brand.tagline}` },
  { name: "twitter:card", content: "summary_large_image" },
];

/** Tells search engines who runs the site. Goes on the home page. */
export const organization = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${urls.site}/#organization`,
      name: brand.name,
      url: urls.site,
      logo: `${urls.site}/favicon.png`,
      description: brand.tagline,
      parentOrganization: { "@type": "Organization", name: brand.legalName },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: contact.email,
        areaServed: "US",
        availableLanguage: "English",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${urls.site}/#website`,
      name: brand.name,
      url: urls.site,
      publisher: { "@id": `${urls.site}/#organization` },
      inLanguage: "en-US",
    },
  ],
});
