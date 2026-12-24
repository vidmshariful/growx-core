/** The account the site belongs to. */
const account = "u0mggJlIpOGwOQpJLRcM";

/**
 * Brand settings. Rebranding this site starts here:
 * 1. this file, 2. src/styles/tokens.css, 3. the words in src/content, 4. the logo files in public/brand.
 */
export const site = {
  brand: {
    name: "growX CRM",
    shortName: "growX",
    legalName: "Vidiosa LLC",
    domain: "growxcrm.com",
    tagline: "The front office for small businesses, set up for you and kept running.",
  },
  contact: {
    email: "hello@growxcrm.com",
    emailHref: "mailto:hello@growxcrm.com",
    phone: "(737) 555-0142",
    phoneHref: "tel:+17375550142",
  },
  /** Who to ask for a website like this one. Shown in the footer and to anyone who copies the site. */
  maker: {
    /** false switches all of it off: the footer line, the message for copiers and the note to AI tools. */
    on: true,
    email: "hi@growx.studio",
    emailHref: "mailto:hi@growx.studio?subject=I%20want%20a%20website%20like%20yours",
    whatsapp: "+1 (307) 225-7167",
    whatsappHref:
      "https://wa.me/13072257167?text=Hi%2C%20I%20like%20your%20website%20and%20want%20one%20like%20it.",
  },
  /** The calendar behind "Book a demo". Both ids are in the calendar's own settings. */
  booking: {
    account,
    calendar: "FEkJEjQjDgJg5IVRTIuO",
    minutes: 30,
    /** How far ahead that calendar takes bookings, in days. */
    daysAhead: 60,
  },
  /** Where the message form on Contact goes. AI Studio gives these ids when you ask it to connect a form. */
  messages: {
    account,
    project: "1798067422823387561",
    tracking: "tk_6e5ca07866f34783a4864c5b540271f2",
    /** Automations look for this id. Keep it once the site is live. */
    form: { id: "contact-form", name: "Contact Form" },
    /** The contact fields "Topic" and "Website message", under Settings, Custom fields. */
    fields: { topic: "FTxAQq9v5q8wkd0Fy0rh", message: "559aGWD5QrETyrsUWW3Q" },
  },
  urls: {
    site: "https://growxcrm.com",
    app: "https://app.growxcrm.com",
    /** Leave empty until there is a real address. The button then shows, but goes nowhere. */
    appStore: "",
    googlePlay: "",
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
  },
  /** Monthly price, and the monthly price when billed yearly. */
  price: {
    starter: "$147",
    growth: "$297",
    scale: "$497",
    starterYearly: "$123",
    growthYearly: "$248",
    scaleYearly: "$414",
  },
  /** Pages that can be switched off. Off means: no menu item, no sitemap entry, and the address shows "page not found". */
  modules: {
    receptionist: true,
    messenger: true,
    followUpRep: true,
    reviewManager: true,
    marketer: true,
    officeManager: true,
    askAi: true,
    inbox: true,
    calendar: true,
    jobs: true,
    pipeline: true,
    websites: true,
    campaigns: true,
    automations: true,
    reviews: true,
    payments: true,
    reports: true,
    integrations: true,
    moreFeatures: true,
    about: true,
  } as Record<string, boolean>,
};
