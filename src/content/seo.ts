import type { PageId } from "@/content/routes";
import { site } from "@/content/site";

const brand = site.brand.name;

/** What search engines and shared links show. Title up to 60 letters with the brand, description 120 to 160. */
export const seo: Record<PageId, { title: string; description: string }> = {
  home: {
    title: `${brand} | The front office for small businesses`,
    description:
      "We answer your calls, reply to your messages, follow up with your leads and ask for your reviews. Set up for you, and kept running every month.",
  },
  team: {
    title: `Your team of six roles | ${brand}`,
    description:
      "Meet the six roles that run your front office, from the first call to the monthly report. They share one customer list, so nothing gets asked twice.",
  },
  receptionist: {
    title: `The Receptionist: calls answered | ${brand}`,
    description:
      "The Receptionist answers when you cannot. It talks to the caller, gets their details and books the job into your calendar, day or night.",
  },
  messenger: {
    title: `The Messenger: texts and web chat | ${brand}`,
    description:
      "The Messenger replies to texts, web chat, email, Instagram and Facebook in words you approved. It answers, books the visit and passes on anything tricky.",
  },
  followUpRep: {
    title: `The Follow-Up Rep: quotes and leads | ${brand}`,
    description:
      "The Follow-Up Rep checks in on every quote and every quiet lead by text and email. When someone answers, it replies and books the next step.",
  },
  reviewManager: {
    title: `The Review Manager: more reviews | ${brand}`,
    description:
      "The Review Manager asks each customer for a review at the right moment and answers the ones that come in. You say yes first when a reply needs care.",
  },
  marketer: {
    title: `The Marketer: posts and emails | ${brand}`,
    description:
      "The Marketer plans your posts and emails, writes them and sends them out on time. You look them over first. Nothing goes out without your yes.",
  },
  officeManager: {
    title: `The Office Manager: admin done | ${brand}`,
    description:
      "Reminders, new contacts, invoices and paperwork keep moving in the background. On the first of the month you get a report of the work that got done.",
  },
  platform: {
    title: `One login for your whole business | ${brand}`,
    description:
      "Calls, messages, bookings, quotes, invoices and marketing in one place. One customer list sits behind all of it, and your six roles work from it.",
  },
  askAi: {
    title: `Ask AI: ask about your own business | ${brand}`,
    description:
      "Ask about your customers, your calendar and your money in plain words, or say what you need done. Ask AI gets it ready and waits for your yes.",
  },
  inbox: {
    title: `One inbox for calls, texts and email | ${brand}`,
    description:
      "Calls, texts, emails, web chats and messages from Instagram, Facebook and TikTok land in one list, with the customer's whole history beside them.",
  },
  calendar: {
    title: `Online calendar and booking | ${brand}`,
    description:
      "Share one link. Customers see the times you are really free, choose one, and get a text to confirm it. Reminders go out by themselves.",
  },
  jobs: {
    title: `Jobs and crews: every van on one board | ${brand}`,
    description:
      "For businesses that go to the customer. Plan the day, give each job to the right person, and send the invoice from the driveway.",
  },
  pipeline: {
    title: `Pipeline and quotes | ${brand}`,
    description:
      "One board for your leads, quotes and jobs. Move a card when something happens, and see at a glance which customer is waiting on you.",
  },
  websites: {
    title: `Websites, pages and forms | ${brand}`,
    description:
      "Pages, forms, chat and an online shop that feed straight into your inbox and calendar. We can build your website, or work with the one you already have.",
  },
  campaigns: {
    title: `Email and text campaigns | ${brand}`,
    description:
      "Write one good offer, then send it as an email, a text and a post. Run your ads from the same place, and see which one brought the jobs.",
  },
  automations: {
    title: `Automations for follow-up | ${brand}`,
    description:
      "When something happens, the next step runs by itself: the welcome text, the reminder, the nudge and the note to you. Set it once and see it work.",
  },
  reviews: {
    title: `Reviews and reputation | ${brand}`,
    description:
      "Ask every customer for a review at the right moment, answer each one from a single place, and thank the people who send you their friends.",
  },
  payments: {
    title: `Invoices and payments | ${brand}`,
    description:
      "Send an invoice your customer can pay from the text it came in. Reminders go out on time, so you do not have to ask for your own money.",
  },
  reports: {
    title: `Reports in plain words | ${brand}`,
    description:
      "Calls, bookings, reviews and money in one place and in plain words. See which marketing brought customers in, and decide what to do next.",
  },
  integrations: {
    title: `Apps that connect | ${brand}`,
    description:
      "Keep the tools you use today. Type a name and see if it connects: calendars, payments, websites, social media and more. We switch them on for you.",
  },
  moreFeatures: {
    title: `More features in the toolbox | ${brand}`,
    description:
      "Courses, a client portal, quizzes, surveys, memberships and more. Twenty-one more things that come with the platform, ready when you need them.",
  },
  howItWorks: {
    title: `How setup works, step by step | ${brand}`,
    description:
      "You give us one form, one call and one test. We build it, train it and keep it running. See what happens each week, and what we need from you.",
  },
  pricing: {
    title: `Pricing: three plans, one setup | ${brand}`,
    description: `Three plans from ${site.price.starter} a month, plus a one-time setup we agree with you before you start. Compare what is in each plan and find the one that fits.`,
  },
  demo: {
    title: `Book a demo | ${brand}`,
    description:
      "Half an hour on video. We put the team to work on a business like yours, answer a real call in front of you, and tell you which plan fits.",
  },
  about: {
    title: `About us | ${brand}`,
    description:
      "Software is easy to buy. Getting it to work is the hard part, so that is the part we do: the setup, the training and the checking after that.",
  },
  contact: {
    title: `Contact us | ${brand}`,
    description:
      "Write to us, call the Receptionist or book a demo. Your message lands in the same inbox we set up for our customers, and a person reads every one.",
  },
  privacy: {
    title: `Privacy policy | ${brand}`,
    description:
      "What we collect, why we need it, who helps us with it, and how to get your information back or have it deleted. Written in plain English.",
  },
  terms: {
    title: `Terms of service | ${brand}`,
    description:
      "What you get, what you pay, what we each promise, and how either of us can end the agreement. A short version sits next to every section.",
  },
  messagingPolicy: {
    title: `Messaging policy | ${brand}`,
    description: `The rules for texts that ${brand} sends to you and for texts you send to your own customers, including how to stop them at any time.`,
  },
};
