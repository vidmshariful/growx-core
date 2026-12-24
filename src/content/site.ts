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
  /** The calendar behind "Book a demo". Both ids are in the calendar's own settings. */
  booking: {
    account: "u0mggJlIpOGwOQpJLRcM",
    calendar: "FEkJEjQjDgJg5IVRTIuO",
    minutes: 30,
    /** How far ahead that calendar takes bookings, in days. */
    daysAhead: 60,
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
    inbox: true,
    calendar: true,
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
