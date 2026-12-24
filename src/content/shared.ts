/** Words that are the same on every page that uses a section. */
import { site } from "@/content/site";

const brand = site.brand.name;

export const callReceptionist = {
  tag: "Try it now",
  text: "Call our demo line and ask what your customers ask. It answers as Brightfern Dental, our demo dental office.",
  button: `${site.contact.phone}`,
  label: "Try asking",
  list: [
    '"Are you open on Saturday?"',
    '"How much is a cleaning?"',
    '"Can I move my visit to Friday?"',
  ],
};

export const demoCta = {
  photo: "sky-cta",
  placeholder: "Work email",
  button: "Book a demo",
  list: ["30 minutes", "Built around your business", "No card needed"],
};

export const roleJobs = { tag: "What it does", caption: `Inside the ${brand} app` };

export const roleTrades = { aria: "Show earlier examples", aria2: "Show more examples" };

export const ownerClip = { pause: "Pause the clip", play: "Play the clip", label: "5 stars" };

export const rolePlan = {
  tag: "Setup and control",
  note: "Brightfern Dental",
  status: "Approved by Dr. Marsh",
  term: "Greeting",
  term3: "Passes to you",
  term4: "Never",
  detail3: "Gives medical advice, or quotes a price you have not approved.",
};

export const roleTeam = {
  photo: "sky-cta",
  text2: "plus one-time setup",
  button: "See the plans ",
  title2: "Better with the rest of the team",
};

export const faq = { tag: "Questions" };

export const rolePlanTeam = { tag: "Setup and control" };

export const ownerReviews = { tag: "Reviews", label: "5 stars", label2: "5 stars" };

export const legalHero = {
  photo: "sky-soft",
  aria: "Legal pages",
  text: "Last updated December 24, 2026",
};

export const legalAsk = {
  title: "Is something here not clear?",
  text: "Ask us. A person will explain it in plain words.",
  button: "Write to us",
};

export const partJobs = { tag: "Inside the app" };

export const ownerStory = { label: "5 stars" };

export const nearbyParts = {
  lead: "Every part reads the same customer list. Change something here and the others already know.",
};
