import { site } from "@/content/site";

const brand = site.brand.name;

export const privacy = {
  hero: {
    items: [
      { to: "privacy", ariacurrent: "page", icon: "lock-key", link: "Privacy" },
      { to: "terms", icon: "file-text", link: "Terms" },
      { to: "messagingPolicy", icon: "chat-text", link: "Messaging policy" },
    ],
    title: "What we do with\nyour information",
    lead: "This page covers what we collect, why we need it, who helps us with it, and how to get it back or have it deleted.",
    text2: "6 minutes to read",
    list: [
      {
        tone: "peach",
        icon: "prohibit",
        label: "We do not sell it",
        text: "Not your details, and not your customer list.",
      },
      {
        tone: "mint",
        icon: "address-book",
        label: "Your contacts are yours",
        text: "Download them, or ask us to delete them.",
      },
      {
        tone: "sky",
        icon: "chat-text",
        label: "Texts stay between us",
        text: "Phone numbers and consent are never shared for marketing.",
      },
      {
        tone: "butter",
        icon: "robot",
        label: "AI helps with the work",
        text: "It reads calls and messages so it can answer them.",
      },
    ],
  },
  text: {
    aria: "On this page",
    text: "On this page",
    list: [
      { href: "#s1", link: "Who we are" },
      { href: "#s2", link: "What we collect" },
      { href: "#s3", link: "Why we use it" },
      { href: "#s4", link: "Calls, messages and AI" },
      { href: "#s5", link: "Who helps us" },
      { href: "#s6", link: "Phone numbers and texts" },
      { href: "#s7", link: "Information about your customers" },
      { href: "#s8", link: "How long we keep it" },
      { href: "#s9", link: "Your choices" },
      { href: "#s10", link: "Cookies" },
      { href: "#s11", link: "Keeping it safe" },
      { href: "#s12", link: "Children" },
      { href: "#s13", link: "Changes to this page" },
    ],
    text2: ["In plain words", "The full text"],
    title: "1. Who we are",
    text3: `We are ${brand}, run by ${site.brand.legalName}. There are two kinds of information here: yours, and what you hold about your customers. We treat them differently.`,
    text4: [
      `${brand} is a service of ${site.brand.legalName} ("we", "us"). Our address is `,
      "[Street address, city, state, ZIP]",
      ". You can reach us at ",
      `${site.contact.email}`,
    ],
    text5: "This policy covers two situations.",
    label: "You visit this website, book a demo or buy a plan.",
    text6: " We decide how that information is used, and this policy explains it.",
    label2: `You use ${brand} to talk to your own customers.`,
    text7:
      " That information belongs to you. We handle it for you and on your instructions, as set out in section 7.",
    title2: "2. What we collect",
    text8: "What you type into our forms, how you use the service, and what we need to bill you.",
    cells: ["Kind", "For example", "Where it comes from"],
    rows: [
      {
        cells: ["Contact details", "Name, business name, email, phone", "You, on a form or a call"],
      },
      {
        cells: [
          "Demo and setup answers",
          "Opening hours, prices, the questions your customers ask",
          "You, during the demo and setup",
        ],
      },
      {
        cells: [
          "Messages and calls",
          "What you write or say to us, and the time",
          "Our inbox and phone line",
        ],
      },
      {
        cells: [
          "Billing details",
          "Plan, invoices, the last four digits of your card",
          "Our payment company. We never see the full card number",
        ],
      },
      {
        cells: [
          "Use of the website",
          "Pages viewed, type of device, rough location",
          "Cookies and server logs",
        ],
      },
    ],
    title3: "3. Why we use it",
    text9: "To answer you, set you up, keep things running and send the bill. That is the list.",
    list2: [
      "To answer your questions and run the demo you booked.",
      "To set up, run and support your account.",
      "To take payment and keep the records the law asks for.",
      "To keep the service safe, and find and fix faults.",
      `To send you news about ${brand}, if you agreed to it. Every email has a link to stop them.`,
    ],
    text10:
      "We do not use your information to make decisions about you that have a legal effect without a person being involved.",
    title4: "4. Calls, messages and AI",
    text11:
      "The team is AI, so it has to read and listen to do its job. It says what it is, and you can always ask for a person.",
    items: [
      `${brand} uses artificial intelligence to answer calls, reply to messages, write summaries and suggest text. To do that, the content of calls and messages is processed by us and by the companies in section 5.`,
      "When you call our own number, you will be told that you are speaking to an AI assistant. If a call is recorded, you will be told at the start.",
      "We do not allow the companies that provide our AI to use your content to train their public models, where our agreement with them gives us that choice.",
    ],
    title5: "5. Who helps us",
    text12:
      "A few companies help us run the service. They may use your information to do that job, and for nothing else.",
    text13: "We share information only with:",
    list3: [
      "Companies that host the service, carry calls and texts, deliver email, process payments, provide AI and run our video calls.",
      "Tools you ask us to connect, such as your calendar or your accounting software.",
      "Our accountants and lawyers, when they need it.",
      "Courts or authorities, when the law requires it.",
      "A new owner, if the business is ever sold. You would hear from us first.",
    ],
    text14:
      "We do not sell personal information, and we do not share it for advertising across other websites.",
    title6: "6. Phone numbers and texts",
    text15:
      "Your number is for our messages to you. We do not pass it on so that others can text you.",
    text16:
      "We do not share mobile information with third parties or affiliates for marketing or promotional purposes. Text message consent and opt-in data are not shared with any third party, except the companies that deliver the messages for us.",
    text17: [
      "You can stop our texts at any time by replying STOP. The full rules are in our ",
      "messaging policy",
    ],
    title7: "7. Information about your customers",
    text18: "It is yours. We look after it for you, and you decide what happens to it.",
    text19: `When you use ${brand}, you put information about your own customers into it. You decide what is collected and why. We process it only to provide the service to you and to follow your instructions.`,
    list4: [
      "You are responsible for having the right to collect it and to contact those people.",
      "If one of your customers writes to us about it, we pass the request to you.",
      "You can download your contacts at any time. When you leave, we help you take them with you.",
    ],
    title8: "8. How long we keep it",
    text20:
      "While you are with us, and a short time after. Invoices are kept longer, because tax law says so.",
    label3: "Account information:",
    text21: " while your account is open, then ",
    mark: "[90]",
    text22: " days so you can still ask for a copy.",
    label4: "Demo and contact forms:",
    mark2: "[24]",
    text23: " months after we last spoke.",
    label5: "Invoices and payments:",
    text24: " for as long as tax law requires.",
    text25: "After that we delete it or remove the parts that identify you.",
    title9: "9. Your choices",
    text26:
      "You can see it, correct it, take a copy or have it deleted. Write to us and we will do it.",
    text27: "Depending on the state you live in, you may have the right to:",
    list5: [
      "know what we hold about you and get a copy",
      "have mistakes corrected",
      "have it deleted",
      "say no to marketing",
      "use any of these rights without being treated differently",
    ],
    text28: [
      "Write to ",
      `${site.contact.email}`,
      ". We may need to check that it is really you. We answer within the time the law allows, which is 45 days in most states. If we say no, you can ask us to look again.",
    ],
    items2: [
      {
        id: "s10",
        title: "10. Cookies",
        text: "A few keep the site working. The ones that count visits wait until you say yes.",
        text2:
          "We use cookies that are needed for the site to work, such as remembering your time zone when you book. We use cookies that measure visits only if you accept them. You can change your mind in your browser at any time.",
      },
      {
        id: "s11",
        title: "11. Keeping it safe",
        text: "We protect it with care. No system is perfect, so if something goes wrong that affects you, we tell you.",
        text2:
          "Information is encrypted while it travels, access is limited to people who need it, and you can add a second step to your sign in. No service can promise complete security. If a breach affects your information, we will tell you and the authorities as the law requires.",
      },
      {
        id: "s12",
        title: "12. Children",
        text: "This is a service for businesses. It is not meant for children.",
        text2:
          "We do not knowingly collect information from children under 13. If you think a child has sent us something, write to us and we will delete it.",
      },
      {
        id: "s13",
        title: "13. Changes to this page",
        text: "If we change something important, we tell you before it starts.",
        text2:
          "We may update this policy. The date at the top shows when. If a change matters to you, we will email account holders before it takes effect.",
      },
    ],
  },
};
