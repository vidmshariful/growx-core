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
  links: MenuLink[];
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
    links: [
      {
        to: "inbox",
        tone: "mint",
        icon: "tray",
        label: "One inbox",
        note: "Calls, texts, chat and email",
      },
      {
        to: "calendar",
        tone: "sky",
        icon: "calendar-check",
        label: "Calendar and booking",
        note: "Customers pick the time",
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
      {
        to: "home",
        hash: "compare",
        tone: "sky",
        icon: "sliders-horizontal",
        label: "Compare",
        note: "Against apps and hiring",
      },
    ],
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

export const footer = {
  columns: [
    {
      title: "Your team",
      links: [
        { to: "receptionist", label: "Receptionist" },
        { to: "messenger", label: "Messenger" },
        { to: "followUpRep", label: "Follow-Up Rep" },
        { to: "reviewManager", label: "Review Manager" },
        { to: "marketer", label: "Marketer" },
        { to: "officeManager", label: "Office Manager" },
      ],
    },
    {
      title: "Platform",
      wide: true,
      links: [
        { to: "inbox", label: "Inbox" },
        { to: "calendar", label: "Calendar" },
        { to: "pipeline", label: "Pipeline" },
        { to: "websites", label: "Websites" },
        { to: "campaigns", label: "Campaigns" },
        { to: "automations", label: "Automations" },
        { to: "reviews", label: "Reviews" },
        { to: "payments", label: "Payments" },
        { to: "reports", label: "Reports" },
        { to: "integrations", label: "Integrations" },
        { to: "moreFeatures", label: "More features" },
      ],
    },
    {
      title: "Product",
      links: [
        { to: "howItWorks", label: "How it works" },
        { to: "home", hash: "call", label: "Call the Receptionist" },
        { to: "platform", label: "The platform" },
        { to: "home", hash: "compare", label: "Compare" },
        { to: "pricing", label: "Pricing" },
      ],
    },
    {
      title: "Company",
      links: [
        { to: "about", label: "About" },
        { to: "home", hash: "reviews", label: "Customer stories" },
        { to: "home", hash: "guides", label: "Guides" },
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
  ] as { title: string; wide?: boolean; links: { to: string; hash?: string; label: string }[] }[],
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
  },
  /** For people who like the website itself and want one of their own. */
  maker: {
    title: "Like this website?",
    text: "An AI tool can rebuild it. For the best result, ask the people who made it to build yours.",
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
