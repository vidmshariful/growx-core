import { site } from "@/content/site";

const brand = site.brand.name;
const { price } = site;

export const about = {
  hero: {
    photo: "sky-hero",
    tag: `About ${brand}`,
    title: "Software is easy to buy. Getting it to work is the hard part.",
    lead: "Owners have full days already. So we do the hard part: the setup, the training, and the checking after that.",
    button: "Book a demo",
    button2: "Read the letter",
    list: [
      { photo: "contractor", pos: "60% 30%", text: ["7:10 AM", "Up a ladder"] },
      { photo: "florist", pos: "38% 40%", text: ["11:30 AM", "Two weddings, one van"] },
      { photo: "h-groomer", pos: "50% 30%", text: ["2:45 PM", "Hands full of dog"] },
      { photo: "o-closing", pos: "60% 30%", text: ["6:02 PM", "Closing up"] },
      { photo: "f-desk", pos: "45% 40%", text: ["9:40 PM", "Answering the day"] },
    ],
    text: "Five owners, one ordinary Tuesday. Nobody here has a free afternoon to set up software.",
  },
  story: {
    title: "The same software,\nsix months later",
    lead: "Most owners do not leave because a feature is missing. They leave because nobody set it up, showed the team or fixed the first thing that broke.",
    text: "How much of it you use",
    button: "On your own",
    button2: "With us",
    items: [
      {
        kind: "ab-a",
        list: [
          {
            height: "92%",
            time: "Day 1",
            label: "You sign up",
            note: "It looks great. You tell your partner about it.",
          },
          {
            height: "58%",
            time: "Week 2",
            label: "Half set up",
            note: "The import failed. You will look at it on Sunday.",
          },
          {
            height: "30%",
            time: "Month 2",
            label: "The team goes back",
            note: "Nobody showed them how. The notebook is faster.",
          },
          {
            height: "14%",
            time: "Month 4",
            label: "One person logs in",
            note: "It is you, looking for a phone number.",
          },
          {
            height: "6%",
            time: "Month 6",
            label: "Still paying",
            note: "The bill comes on the 3rd, like always.",
          },
        ],
      },
      {
        kind: "ab-w",
        list: [
          {
            height: "18%",
            time: "Day 1",
            label: "You fill in a form",
            note: "Twenty minutes. That is your homework.",
          },
          {
            height: "64%",
            time: "Week 2",
            label: "It goes live",
            note: "We built it, you tested it, we switched it on.",
          },
          {
            height: "80%",
            time: "Month 2",
            label: "Your team uses it",
            note: "Three screens, shown to them once.",
          },
          {
            height: "90%",
            time: "Month 4",
            label: "We tuned it again",
            note: "New prices, new hours, a better answer about parking.",
          },
          {
            height: "96%",
            time: "Month 6",
            label: "It does the job",
            note: "The report says so, on one page.",
          },
        ],
      },
    ],
  },
  letter: {
    pause: "Pause the clip",
    play: "Play the clip",
    text: ["Measure first.", "Then cut."],
    title: "Why we started",
    items: [
      "I have spent years building and explaining business systems like this one, for the companies that sell them.",
      "The same thing kept happening. A busy owner bought a good system, got a login and a help page, and was left alone with it. A few months later nobody was using it. The software was fine. Nobody had done the work around it.",
      `So ${brand} comes with the work included. We set it up, we train it on your business, and we check it every month.`,
      "It is small on purpose. When you book a demo, you talk to me. When you say yes, I am the one who sets it up with you.",
    ],
    text2: "SI",
    label: "Shariful Islam",
    note: `Founder, ${brand}`,
  },
  rules: {
    tag: "How we work",
    title: "Four rules we keep",
    title2: "Sell the job, not the software",
    text: "You should not have to learn a tool to get the work done. So we count jobs, not features.",
    list: [
      { tone: "mint", icon: "phone-call", label: "212", note: "calls answered" },
      { tone: "sky", icon: "calendar-check", label: "48", note: "visits booked" },
      { tone: "butter", icon: "star", label: "19", note: "reviews in" },
    ],
    title3: "Say so when you do not know",
    text2:
      "It is good, not magic. When it is unsure it says so, takes a message and finds a person.",
    text3: "Does my plan cover a crown?",
    text4:
      "I am not sure, and I do not want to guess. I am asking Dr. Marsh, and she will text you back.",
    title4: "Show every number",
    text5:
      "You see your calls, your texts and your bill while the month is still running. No surprises on the 1st.",
    items: [
      { text: ["Calls", "58% used"], icon: "phone", width: "58%" },
      { text: ["Texts", "41% used"], icon: "chat-text", width: "41%" },
    ],
    title5: "What is yours stays yours",
    text6:
      "Your contacts belong to you. Download them on any day, and take them with you if you go.",
    text7: ["All contacts", "1,284 people, one spreadsheet", "Download"],
  },
  never: {
    tag: "Not here",
    title: "Six things\nyou will not get",
    list: [
      { label: "A robot that says it is a person", note: "It says what it is, in the first line." },
      { label: "A setup price that grows", note: "You agree one price before we start." },
      { label: "A help page instead of help", note: "You write to us, and a person reads it." },
      { label: "Cold calls in your name", note: "It answers people. It never calls strangers." },
      { label: "Your customer list, sold", note: "Not to anyone, for any price." },
      { label: "A promise that it runs itself", note: "It needs checking. That is our job." },
    ],
  },
  facts: {
    list: [
      {
        tone: "mint",
        icon: "storefront",
        note: "Company",
        label: brand,
        text: `A ${site.brand.legalName} company`,
      },
      {
        tone: "sky",
        icon: "users-three",
        note: "We work with",
        label: "Small businesses",
        text: "Anywhere in the United States",
      },
      {
        tone: "butter",
        icon: "video-camera",
        note: "Where",
        label: "Online",
        text: "We meet on video and work in your account",
      },
    ],
    note: "Say hello",
    label: `${site.contact.email}`,
    text: ["Or ", "send us a message"],
  },
  demo: {
    title: "Meet us\nfor half an hour",
    lead: "We will ask about your week, show you the team at work, and tell you if it is a fit.",
  },
  phone: {
    title: "Your demo",
    note: "Tuesday, 10:30 AM, 30 min",
    list: ["Your week, five minutes", "A real call", "A text that books", "Your plan and price"],
    text: "Added to your calendar",
  },
};
