import { caught, helloInspector } from "@/content/copying";
import { site } from "@/content/site";
import css from "@/styles/copied.css?raw";
import tokens from "@/styles/tokens.css?raw";

/**
 * What happens when somebody copies the site. Runs on the server only.
 *
 * It cannot stop everyone: whatever a visitor can see, a tool can see too. It catches the tools that say
 * who they are, browsers that are being steered by a program, and copies of our own code on another address.
 */

/** Always let in: search engines, AI search, assistants reading a page for someone, link previews, speed tests. */
const WELCOME =
  "google|bing|duckduck|yandex|baidu|slurp|applebot|openai|oai-|chatgpt|gptbot|claude|anthropic|perplexity|facebookexternalhit|meta-external|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp|pinterest|lighthouse|pagespeed";

/** Tools for downloading, scraping or rebuilding websites, by the name they give themselves. */
const COPIERS = new RegExp(
  [
    // Website downloaders
    "httrack|wget|webcopy|sitesucker|teleport|webzip|webreaper|offline explorer|saveweb2zip|website-scraper|monolith",
    // Scraping services and AI builders
    "firecrawl|crawl4ai|scrapy|apify|scrapingbee|scraperapi|zyte|browserless|colly|v0bot|vercel-screenshot",
    // Browsers run by a program
    "headlesschrome|phantomjs|puppeteer|playwright|selenium",
    // Scripts
    "^curl/|python-requests|python-urllib|python-httpx|aiohttp|node-fetch|^node$|^undici|^axios/|^got |libwww-perl",
  ].join("|"),
  "i",
);

export function isCopier(agent: string | null) {
  return site.maker.on && !!agent && COPIERS.test(agent) && !new RegExp(WELCOME, "i").test(agent);
}

/** The colors the message uses, taken from tokens.css, so it follows the brand. */
function colors() {
  const found = new Map<string, string>();
  const find = (text: string) => {
    for (const [, name] of text.matchAll(/var\((--[\w-]+)/g)) {
      const value = tokens.match(new RegExp(`\\s${name}:\\s*([^;]+);`))?.[1];
      if (!value || found.has(name)) continue;
      found.set(name, value.replace(/\s+/g, " "));
      find(value);
    }
  };
  find(css);
  return `.caught{${[...found].map(([name, value]) => `${name}:${value}`).join(";")}}`;
}

const style = colors() + css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ");

const way = ({ label, value, href }: typeof caught.email) =>
  `<a href="${href}"><small>${label}</small>${value}</a>`;

const message = `<div class="caught-keys" aria-hidden="true">${caught.keys.map((key) => `<kbd>${key}</kbd>`).join("")}</div>
<h1 id="caught">${caught.title}</h1>
${caught.text.map((line) => `<p>${line}</p>`).join("\n")}
<div class="caught-ways">${way(caught.email)}${way(caught.whatsapp)}</div>
<small class="caught-owner">${caught.owner}</small>`;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${caught.title.replace("\n", " ")}</title>
<style>@font-face{font-family:"Inter";src:url(/fonts/inter.woff2) format("woff2");font-weight:100 900}${style}</style>
</head>
<body>
<main class="caught">
${message}
</main>
</body>
</html>`;

/** The page a copying tool gets instead of the website. */
export function caughtPage() {
  return new Response(page, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      // Never kept, so a visitor can never be handed the page meant for a tool.
      "cache-control": "private, no-store",
      vary: "user-agent",
      "x-robots-tag": "noindex",
    },
  });
}

/**
 * Goes into every page, with the address it was sent from. On any other address it is a copy.
 * `homes` are always fine, as are services that show a page for someone, such as translators and archives.
 */
export function watch(sentFrom: string, homes: string[]) {
  if (!site.maker.on) return "";
  const data = {
    homes: [sentFrom, ...homes],
    welcome: WELCOME,
    hello: helloInspector,
    html: `<style>${style}</style>${message}<form method="dialog"><button>${caught.close}</button></form>`,
  };
  return `(${show})(${JSON.stringify(data).replace(/</g, "\\u003c")})`;
}

/** Sent as text and run in the browser, so it can use nothing from outside itself. */
const show = `function (c) {
  console.log(c.hello);
  var here = location.hostname, root = document.documentElement;
  var copy = c.homes.indexOf(here) < 0 && !/(^|\\.)(translate\\.goog|googleusercontent\\.com|archive\\.org|archive\\.ph|bing\\.com)$/.test(here);
  if ((!copy && !navigator.webdriver) || new RegExp(c.welcome, "i").test(navigator.userAgent)) return;
  var box = document.createElement("dialog"), done = false;
  box.className = "caught";
  box.setAttribute("aria-labelledby", "caught");
  box.innerHTML = c.html;
  box.addEventListener("close", function () { done = true; look.disconnect(); box.remove(); });
  function open() { if (!done && !box.isConnected) { root.appendChild(box); box.showModal(); } }
  var look = new MutationObserver(open);
  look.observe(root, { childList: true });
  open();
}`;
