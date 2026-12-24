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

/** The Ask AI box. `shows` is what comes back: a chart, a list, a day or a text message. */
export const askBox = {
  play: "Play the questions",
  pause: "Pause the questions",
  /** The one that is there when the page opens. */
  start: 1,
  items: [
    {
      question: "How did November go?",
      icon: "chart-line-up",
      from: "From your payments and reports",
      answer: "Your best month this year.",
      more: "$46,200 came in, up 14% on October. 64 of the people were new.",
      button: "Send me this every month",
      done: "On its way every first of the month",
      shows: "chart",
    },
    {
      question: "Who still owes me money?",
      icon: "receipt",
      from: "From three open invoices",
      answer: "Three people. $2,310 in all.",
      more: "The oldest one is 12 days late. I have a friendly reminder ready for each of them.",
      button: "Yes, text all three",
      done: "Three reminders sent",
      shows: "list",
    },
    {
      question: "Get Joanne in on Thursday",
      icon: "calendar-check",
      from: "From your calendar and her notes",
      answer: "9:00 or 2:30. I\u00a0would take 9:00.",
      more: "Her notes say mornings are best, and Nico is already on her side of town.",
      button: "Yes, book 9:00",
      done: "Booked. Joanne got a text",
      shows: "day",
    },
    {
      question: "Win back old customers",
      icon: "users-three",
      from: "From your customer list",
      answer: "214 people have not been back.",
      more: "Here is a short text for them. Read it, change it, or let it go out on Tuesday at 9.",
      button: "Yes, send it on Tuesday",
      done: "Set for Tuesday at 9:00 AM",
      shows: "text",
    },
  ],
  chart: {
    aria: "Money in by month, June to November. November is the highest at $46,200.",
    bars: [
      { height: "61%", label: "Jun" },
      { height: "69%", label: "Jul" },
      { height: "71%", label: "Aug" },
      { height: "81%", label: "Sep" },
      { height: "88%", label: "Oct" },
      { height: "100%", label: "Nov", mark: "$46,200" },
    ],
  },
  list: [
    { photo: "face-4", label: "Marcus Reed", note: "12 days late", mark: "$640" },
    { photo: "face-7", label: "Nora Green", note: "8 days late", mark: "$1,180" },
    { photo: "face-1", label: "Theo Marsh", note: "3 days late", mark: "$490" },
  ],
  day: {
    title: "Thursday",
    note: "Nico",
    times: [
      { time: "8:00", text: "Hill, tap repair" },
      { time: "9:00", text: "Open", kind: "op pk" },
      { time: "10:30", text: "Oak Street, boiler" },
      { time: "2:30", text: "Open", kind: "op" },
      { time: "3:30", text: "Pell garage, drain" },
    ],
  },
  text: {
    label: "Text message",
    note: "214 people",
    text: "Hi Nora, it is Nico at Northline Plumbing. It has been a year since we checked your heater. Want a visit before it gets cold? Reply STOP to opt out.",
  },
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
