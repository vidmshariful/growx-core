import { site } from "@/content/site";

type MenuLink = {
  to: string;
  hash?: string;
  tone: string;
  icon: string;
  label: string;
  note: string;
};
type Menu = {
  label: string;
  wide?: boolean;
  /** One link over the whole width, above the others. */
  first?: MenuLink & { example: string };
  links: MenuLink[];
  /** One quiet line under the others. */
  last?: { to: string; hash?: string; icon: string; text: string; label: string };
  side: { to: string; photo: string; pos: string; text: string };
};

export const menus: Menu[] = [
  {
    label: "Your team",
    links: [
      {
        to: "receptionist",
        tone: "mint",
        icon: "phone-call",
        label: "The Receptionist",
        note: "Answers calls and books jobs",
      },
      {
        to: "messenger",
        tone: "sky",
        icon: "chat-circle-dots",
        label: "The Messenger",
        note: "Replies to texts and web chat",
      },
      {
        to: "followUpRep",
        tone: "peach",
        icon: "arrows-clockwise",
        label: "The Follow-Up Rep",
        note: "Chases quotes and old leads",
      },
      {
        to: "reviewManager",
        tone: "butter",
        icon: "star",
        label: "The Review Manager",
        note: "Asks for reviews and replies",
      },
      {
        to: "marketer",
        tone: "sky",
        icon: "megaphone-simple",
        label: "The Marketer",
        note: "Plans and posts your content",
      },
      {
        to: "officeManager",
        tone: "mint",
        icon: "clipboard-text",
        label: "The Office Manager",
        note: "Runs admin and reports back",
      },
    ],
    side: {
      to: "team",
      photo: "salon",
      pos: "38% 50%",
      text: "See a normal day with the team on it",
    },
  },
  {
    label: "Platform",
    wide: true,
    first: {
      to: "askAi",
      tone: "mint",
      icon: "sparkle",
      label: "Ask AI",
      note: "Ask about your business, or tell it what to do",
      example: "Who still owes me money?",
    },
    links: [
      {
        to: "inbox",
        tone: "mint",
        icon: "tray",
        label: "One inbox",
        note: "Calls, texts, email and social",
      },
      {
        to: "calendar",
        tone: "sky",
        icon: "calendar-check",
        label: "Calendar and booking",
        note: "Customers pick the time",
      },
      {
        to: "jobs",
        tone: "butter",
        icon: "van",
        label: "Jobs and crews",
        note: "Who goes where, and when",
      },
      {
        to: "pipeline",
        tone: "peach",
        icon: "kanban",
        label: "Pipeline and quotes",
        note: "Every job, and what is next",
      },
      {
        to: "websites",
        tone: "butter",
        icon: "browser",
        label: "Websites and forms",
        note: "Pages that take bookings",
      },
      {
        to: "campaigns",
        tone: "sky",
        icon: "envelope-open",
        label: "Email and text campaigns",
        note: "One idea, the right people",
      },
      {
        to: "automations",
        tone: "peach",
        icon: "lightning",
        label: "Automations",
        note: "Steps that run by themselves",
      },
      {
        to: "reviews",
        tone: "butter",
        icon: "star",
        label: "Reviews and reputation",
        note: "Your rating, in one place",
      },
      {
        to: "payments",
        tone: "mint",
        icon: "receipt",
        label: "Invoices and payments",
        note: "Paid from a text",
      },
      {
        to: "reports",
        tone: "sky",
        icon: "chart-line-up",
        label: "Reports",
        note: "What worked, what did not",
      },
      {
        to: "integrations",
        tone: "peach",
        icon: "plugs-connected",
        label: "Integrations",
        note: "Keep the tools you use",
      },
      {
        to: "moreFeatures",
        tone: "butter",
        icon: "squares-four",
        label: "More features",
        note: "Courses, client portal, more",
      },
    ],
    last: {
      to: "home",
      hash: "compare",
      icon: "sliders-horizontal",
      text: "Still deciding?",
      label: `Compare ${site.brand.name} with apps and with hiring`,
    },
    side: {
      to: "platform",
      photo: "handshake",
      pos: "62% 50%",
      text: "See the whole platform on one page",
    },
  },
];

export const topLinks = [
  { to: "howItWorks", label: "How it works" },
  { to: "pricing", label: "Pricing" },
  { to: "home", hash: "guides", label: "Guides" },
];

export const header = {
  skip: "Skip to the content",
  home: `${site.brand.name} home`,
  nav: "Main",
  menu: "Menu",
  login: "Log in",
  button: "Book a demo",
};

/** The footer keeps to links the menu does not have, so nothing is on the page twice. */
export const footer = {
  label: "Footer",
  photo: "sky-night",
  /** Stars that move, drawn over the photo. Turn them off for a photo without a night sky. */
  stars: true,
  columns: [
    {
      title: "Company",
      links: [
        { to: "about", label: "About" },
        { to: "home", hash: "reviews", label: "Customer stories" },
        { to: "contact", label: "Contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { to: "privacy", label: "Privacy" },
        { to: "terms", label: "Terms" },
        { to: "messagingPolicy", label: "Messaging policy" },
      ],
    },
  ] as { title: string; links: { to: string; hash?: string; label: string }[] }[],
  call: { to: "home", hash: "call", icon: "phone-call", label: "Call the Receptionist" },
  social: [
    { name: "Facebook", icon: "facebook-logo-f", href: site.urls.facebook },
    { name: "Instagram", icon: "instagram-logo-f", href: site.urls.instagram },
    { name: "LinkedIn", icon: "linkedin-logo-f", href: site.urls.linkedin },
    { name: "YouTube", icon: "youtube-logo-f", href: site.urls.youtube },
  ],
  app: {
    title: "Get the mobile app",
    stores: [
      { icon: "apple-f", note: "Download on the", label: "App Store", href: site.urls.appStore },
      { icon: "gplay-f", note: "Get it on", label: "Google Play", href: site.urls.googlePlay },
    ],
    /** The small picture of the app beside the buttons. Screen readers skip it. */
    screen: {
      title: "Today",
      rows: [
        { tone: "mint", icon: "phone-incoming", label: "Call answered", note: "9:04 am" },
        { tone: "sky", icon: "calendar-check", label: "Job booked", note: "Today, 2:30" },
        { tone: "butter", icon: "star-f", label: "New review", note: "5 stars" },
        { tone: "peach", icon: "receipt", label: "Invoice paid", note: "$240" },
      ],
    },
  },
  /** For people who like the website itself and want one of their own. */
  maker: {
    title: "Like this website?",
    text: "We can build one for your brand.",
    links: [
      {
        icon: "envelope-simple",
        name: "Email",
        label: site.maker.email,
        href: site.maker.emailHref,
      },
      {
        icon: "whatsapp-logo",
        name: "WhatsApp",
        label: site.maker.whatsapp,
        href: site.maker.whatsappHref,
      },
    ],
  },
  motion: { pause: "Pause motion", play: "Play motion" },
  notes: [
    `© ${site.brand.name}. A ${site.brand.legalName} company.`,
    "Reviews, businesses and numbers on this site are samples.",
    "Made for small businesses in the United States",
  ],
};
