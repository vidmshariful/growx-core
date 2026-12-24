import { site } from "@/content/site";

const brand = site.brand.name;

export const contact = {
  hero: {
    photo: "sky-hero",
    tag: "Contact",
    title: "Write to us",
    lead: "Your message lands in the same inbox we set up for you. A person reads every one.",
    legend: "What is it about?",
    buttons: [
      { tone: "mint", icon: "storefront", label: "Before I buy" },
      { tone: "sky", icon: "wrench", label: "I need help" },
      { tone: "butter", icon: "credit-card", label: "My bill" },
      { tone: "peach", icon: "chat-circle-dots", label: "Other" },
    ],
    text: "Your name",
    placeholder: "Dana Whitlock",
    mark: "Please add your name.",
    text2: "Email",
    placeholder2: "dana@yourbusiness.com",
    mark2: "Please add your email.",
    text3: "Your message",
    mark3: "Please write a line or two.",
    note: "We only use this to answer you. See ",
    link: "Privacy",
    button: "Send message",
    title2: "We have it, ",
    text4:
      "A person will read it and answer at the email you gave us. A copy is on its way to you.",
    button2: "Write another",
    text5: "Where it goes",
    text6: "Our inbox",
    time: "Now",
    list: [
      {
        tone: "sky",
        text: "SM",
        label: "Sanjay Mehra",
        note: "Thank you, that fixed it",
        time: "11:20",
      },
      {
        tone: "butter",
        text: "HP",
        label: "Hannah Pell",
        note: "Can we add a second number?",
        time: "10:41",
      },
    ],
  },
  ways: {
    title: "Rather not write?",
    lead: "Pick up the phone, or see us on video. Both start with a conversation.",
    photo: "m-texting",
    title2: "Call the Receptionist",
    text: `It answers questions about ${brand}, takes a message for us, or books your demo. It is the one you would be hiring.`,
    link: `${site.contact.phone}`,
    title3: "Book a demo",
    text2: "Thirty minutes on video, about your business.",
    list: [
      { label: "Tue, Jan 12", text: "10:30 AM" },
      { label: "Wed, Jan 13", text: "9:00 AM" },
      { label: "Thu, Jan 14", text: "2:30 PM" },
    ],
    button: "See all times",
    title4: "Send an email",
    text3: "Straight from your own inbox, with files if you need them.",
    link2: `${site.contact.email}`,
  },
  answers: {
    tag: "Quick answers",
    title: "Asked most often",
    buttons: ["Buying", "Using it", "Billing"],
    items: [
      {
        cards: [
          {
            title: "Which plan fits me?",
            text: "If the phone is the problem, start with Starter. If follow-up and reviews slip too, look at Growth.",
            to: "pricing",
            link: "Compare the plans",
          },
          {
            title: "How long does the setup take?",
            text: "About two weeks from yes to live. You do one form, one call and one test.",
            to: "howItWorks",
            link: "See the two weeks",
          },
          {
            title: "Will it work with my calendar?",
            text: "Google and Outlook calendars both connect during setup.",
            to: "platform",
            link: "See what connects",
          },
        ],
      },
      {
        cards: [
          {
            title: "It gave a wrong answer",
            text: "Send us the time of the call or chat. We read it, change the answer and test it again.",
            to: "howItWorks",
            link: "How we check it",
          },
          {
            title: "We changed our prices or hours",
            text: "Tell us once. Every role reads from the same facts, so it changes everywhere.",
            to: "team",
            link: "See how it is trained",
          },
          {
            title: "I want to take over a chat",
            text: "Open the chat and type. The Messenger stops as soon as you start.",
            to: "messenger",
            link: "See the Messenger",
          },
        ],
      },
      {
        cards: [
          {
            title: "Why did I use more this month?",
            text: "Open your allowance to see calls and texts by day. Ask us if a day looks wrong.",
            to: "pricing",
            link: "How the allowance works",
          },
          {
            title: "I want to change plans",
            text: "You can move up or down. If you move up, we set up the new roles for you.",
            to: "pricing",
            link: "See the plans",
          },
          {
            title: "I want to stop",
            text: "Tell us in writing. You keep your contacts, and we help you take them with you.",
            to: "terms",
            link: "Read the terms",
          },
        ],
      },
    ],
  },
  texts: {
    title: "Getting texts\nfrom us?",
    text: "Reply with one word. It works from any phone, at any hour, and you do not have to say why.",
    button: "Read the messaging policy",
    list: [
      { label: "STOP", text: "Ends the texts, straight away" },
      { label: "START", text: "Turns them back on" },
      { label: "HELP", text: "Tells you who we are" },
    ],
  },
  demo: {
    title: "Or ask us\nface to face",
    lead: "Half an hour on video. Bring the question you just typed and we will show you the answer.",
  },
  phone: {
    title: "Your demo",
    note: "Tuesday, 10:30 AM, 30 min",
    list: ["Your question first", "A real call", "A text that books", "Your plan and price"],
    text: "Added to your calendar",
  },
};
