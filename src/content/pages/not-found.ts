import { site } from "@/content/site";

const { brand, price } = site;

export const notFound = {
  seo: `Page not found | ${brand.name}`,
  hero: {
    photo: "sky-day4",
    text: "Page not found",
    title: "Nobody lives at\nthis address",
    lead: "The page you asked for is gone or never was. Somebody is still up, though. Ask, and it will take you to the right door.",
    button: "Go to the home page",
    label: "The Messenger",
    note: "Awake, as usual",
    text2: "Hi. You found a page that is not here. It may have moved, or the link has a typo.",
    text3: "What were you looking for?",
    items: [
      {
        text: "Plans and prices",
        text2: `Three plans, from ${price.starter} a month. Each one starts with a one-time setup.`,
        to: "pricing",
        tone: "butter",
        icon: "currency-dollar",
        label: "See the plans",
      },
      {
        text: "What the team does",
        text2: "Six roles: calls, messages, follow-up, reviews, marketing and the office work.",
        to: "team",
        tone: "mint",
        icon: "users-three",
        label: "Meet the team",
      },
      {
        text: "How setup works",
        text2:
          "We build it, train it on your business and test it with you. It takes about two weeks.",
        to: "howItWorks",
        tone: "peach",
        icon: "wrench",
        label: "See the two weeks",
      },
      {
        text: "I have a question",
        text2: "Send it to us and a person will read it.",
        to: "contact",
        tone: "sky",
        icon: "envelope-simple",
        label: "Write to us",
      },
      {
        text: "Show me a demo",
        text2: "Half an hour on video, about your business.",
        to: "demo",
        tone: "butter",
        icon: "video-camera",
        label: "Pick a time",
      },
    ],
    buttons: [
      "Plans and prices",
      "What the team does",
      "How setup works",
      "I have a question",
      "Show me a demo",
    ],
  },
  doors: {
    title: "Doors that do open",
    list: [
      {
        to: "receptionist",
        photo: "o-reception",
        pos: "50% 35%",
        title: "The Receptionist",
        note: "Answers your phone",
      },
      {
        to: "messenger",
        photo: "m-barista",
        pos: "50% 30%",
        title: "The Messenger",
        note: "Replies to texts and chats",
      },
      {
        to: "platform",
        photo: "owner-laptop",
        pos: "60% 30%",
        title: "The platform",
        note: "One login for all of it",
      },
      {
        to: "about",
        photo: "handshake",
        pos: "40% 30%",
        title: "About us",
        note: "Who sets it up for you",
      },
    ],
  },
};
