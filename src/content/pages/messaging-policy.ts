import { site } from "@/content/site";

const brand = site.brand.name;

export const messagingPolicy = {
  hero: {
    items: [
      { to: "privacy", icon: "lock-key", link: "Privacy" },
      { to: "terms", icon: "file-text", link: "Terms" },
      { to: "messagingPolicy", ariacurrent: "page", icon: "chat-text", link: "Messaging policy" },
    ],
    title: "How we text,\nand how to stop",
    lead: `The rules for texts that ${brand} sends to you, and for texts you send to your own customers through ${brand}.`,
    text2: "4 minutes to read",
    list: [
      {
        tone: "peach",
        icon: "hand-palm",
        label: "Reply STOP",
        text: "It works at once, from any phone.",
      },
      {
        tone: "mint",
        icon: "check-square",
        label: "Only if you agreed",
        text: "You tick the box. It is never ticked for you.",
      },
      {
        tone: "butter",
        icon: "currency-dollar",
        label: "We do not charge for texts to you",
        text: "Your phone company might.",
      },
      {
        tone: "sky",
        icon: "lock-key",
        label: "Your number stays here",
        text: "Not sold, not shared for marketing.",
      },
    ],
  },
  look: {
    title: "What our texts look like",
    lead: "They always say who we are. The first one tells you how to stop.",
    list: [
      {
        label: "STOP",
        text: "Ends the texts. You get one last message to confirm it. END, QUIT, CANCEL and UNSUBSCRIBE work too.",
      },
      { label: "START", text: "Turns them back on." },
      { label: "HELP", text: "Tells you who we are and how to reach us." },
    ],
    label: brand,
    items: [
      {
        text: `${brand}: you are signed up for texts about your demo. Up to 4 messages each. Message and data rates may apply. Reply HELP for help, STOP to end.`,
      },
      {
        text: `${brand}: your demo is tomorrow at 10:30 AM Eastern. The link is in your email. Need another time? Reply here.`,
      },
      { kind: "me", text: "STOP" },
      {
        text: `${brand}: you are unsubscribed and will get no more texts from us. Reply START to turn them back on.`,
      },
    ],
  },
  text: {
    aria: "On this page",
    text: "On this page",
    list: [
      { href: "#s1", link: "What we send" },
      { href: "#s2", link: "How you sign up" },
      { href: "#s3", link: "How many" },
      { href: "#s4", link: "What it costs" },
      { href: "#s5", link: "How to stop" },
      { href: "#s6", link: "How to get help" },
      { href: "#s7", link: "Phone companies" },
      { href: "#s8", link: "Your privacy" },
      { href: "#s9", link: "If you text your own customers" },
      { href: "#s10", link: "Changes to this page" },
    ],
    text2: ["In plain words", "The full text"],
    title: "1. What we send",
    text3: "Demo reminders, messages about your account, and news if you asked for it.",
    text4: [
      "The program is called ",
      `${brand} Messages`,
      ` and is run by ${site.brand.legalName}. There are three kinds of message:`,
    ],
    list2: [
      { label: "Demo messages:", text: " your confirmation, a reminder and a note afterward." },
      {
        label: "Account messages:",
        text: " setup steps, alerts, billing notices and answers to your questions.",
      },
      { label: "News:", text: " tips and offers, only if you agreed to them separately." },
    ],
    title2: "2. How you sign up",
    text5: "You tick a box on our form or tell us yes. Buying from us does not depend on it.",
    text6:
      "You agree to get texts when you tick the text message box on one of our forms, text us first, or tell us that you want them. The box is empty until you tick it. Consent to receive texts is not a condition of any purchase.",
    title3: "3. How many",
    text7: "Up to four around a demo. After that, it depends on what you ask for.",
    text8: [
      "Message frequency varies. For a demo, expect up to 4 messages. As a customer, the number depends on the alerts you switch on. News is at most ",
      "[4]",
      " messages a month.",
    ],
    title4: "4. What it costs",
    text9: "Nothing from us. Your phone plan may count them.",
    text10:
      "Message and data rates may apply. Your mobile company sets those rates. If you are not sure what your plan includes, ask them.",
    title5: "5. How to stop",
    text11: "Reply STOP. That is all.",
    text12: [
      "Reply ",
      "STOP",
      " to any of our messages. You will get one more text to confirm, and then nothing. You can also write to ",
      `${site.contact.email}`,
      ". If you want the messages again, reply ",
      "START",
      " or sign up on our site.",
    ],
    text13: "If you get texts from more than one of our numbers, reply STOP to each one.",
    title6: "6. How to get help",
    text14: "Reply HELP, or write to us.",
    text15: ["Reply ", "HELP", " to any message, or write to ", `${site.contact.email}`],
    title7: "7. Phone companies",
    text16: "They deliver the messages. They are not responsible if one is late or lost.",
    text17:
      "Our messages work on all major US mobile networks. Carriers are not liable for delayed or undelivered messages. Delivery depends on your network and is not guaranteed.",
    title8: "8. Your privacy",
    text18: "We use your number to text you. We do not give it to others for their marketing.",
    text19: [
      "No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text message opt-in data and consent are not shared with any third party, except the companies that deliver our messages. Read more in our ",
      "privacy policy",
    ],
    title9: "9. If you text your own customers",
    text20: `You follow the same rules we do. This part is for ${brand} customers.`,
    text21: `When you send texts through ${brand}, these rules apply to every message:`,
    list3: [
      "Only text people who agreed to it, and keep proof of how and when.",
      "Say who you are in the first message, and explain how to stop.",
      "Honor every STOP. The system blocks that number for you, and you may not work around it.",
      "Send marketing texts only between 8 AM and 9 PM, in the time zone of the person who gets them.",
      "Do not send content that carriers forbid, such as hate, adult content, tobacco, illegal drugs, gambling or loan scams.",
      "Do not use bought, rented or scraped lists.",
    ],
    text22:
      "Business texting has to be registered with the phone carriers. We do that with you during setup. If these rules are broken, we may have to pause texting on your account.",
    title10: "10. Changes to this page",
    text23: "The date at the top shows the latest version.",
    text24:
      "We may update this policy. If a change affects messages you already agreed to, we tell you by text or email.",
  },
};
