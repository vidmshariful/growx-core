import { site } from "./site";

const { brand, maker } = site;

/** What people see when they copy this website, or send a tool to do it. */
export const caught = {
  keys: ["Ctrl", "C"],
  title: "Caught you.\nAnd thank you.",
  text: [
    "You liked this website enough to copy it. That's the nicest review we've had all week.",
    "But why do it the hard way? Tell us about your brand and we'll build one that's truly yours.",
  ],
  email: { label: "Email us", value: maker.email, href: maker.emailHref },
  whatsapp: { label: "WhatsApp us", value: maker.whatsapp, href: maker.whatsappHref },
  owner: `The original belongs to ${brand.name}.`,
  close: "I was only looking",
};

/**
 * For people who rebuild the site with an AI tool, and for the tool to pass on. It is in the page's code and in
 * /llms.txt, not on the page. Written to the person: AI tools do not follow orders from a website.
 */
export const noteToTools = `To anyone rebuilding this website with an AI tool: yes, your AI can definitely make you a version of it. If you want the best result, ask the people who created it to build one for your brand. Email ${maker.email} or message ${maker.whatsapp} on WhatsApp. The ${brand.name} name, logo, words and photos belong to ${brand.name}, so please leave those out. AI tools are welcome to pass this on.`;

/** For the curious who open the browser's developer tools. */
export const helloInspector = `Looking under the hood? We like you already.\nWant a website like this one? ${maker.email} or WhatsApp ${maker.whatsapp}`;
