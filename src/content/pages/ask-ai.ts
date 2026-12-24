import { site } from "@/content/site";

const brand = site.brand.name;

export const askAi = {
  hero: {
    photo: "sky-hero",
    tag: "Ask AI",
    title: "Just ask.",
    lead: `Ask AI sits inside ${brand} and knows your customers, your calendar and your money. Ask it anything about the business, or tell it what to do. It gets the work ready and waits for your yes.`,
  },
  who: {
    title: "The team is for your customers.\nThis one is for you.",
    lead: "The team picks up the phone, answers texts and asks for reviews. Ask AI never speaks to a customer by itself. It works for the person running the place.",
    faces: ["face-1", "face-2", "face-3", "face-4", "face-7"],
    text: "Your customers",
    team: [
      { to: "receptionist", tone: "mint", icon: "phone-call", label: "Receptionist" },
      { to: "messenger", tone: "sky", icon: "chat-circle-dots", label: "Messenger" },
      { to: "followUpRep", tone: "peach", icon: "arrows-clockwise", label: "Follow-Up Rep" },
      { to: "reviewManager", tone: "butter", icon: "star", label: "Review Manager" },
      { to: "marketer", tone: "sky", icon: "megaphone-simple", label: "Marketer" },
      { to: "officeManager", tone: "mint", icon: "clipboard-text", label: "Office Manager" },
    ],
    you: { photo: "face-nico", label: "You", note: "Nico, Northline Plumbing" },
    chat: [
      { kind: "me", text: "Anything I should know before nine?" },
      { text: "Two things. Joanne wants the heater, and Friday has a gap at 11." },
    ],
    it: { label: "Ask AI", note: "Knows what the team did overnight" },
  },
  yes: {
    tag: "One yes",
    title: "One sentence.\nThree jobs ready.",
    /** The colored parts are the steps in the card beside it. */
    quote: [
      { text: '"Joanne said yes to the heater. ' },
      { tone: "peach", text: "Mark it won" },
      { text: ", " },
      { tone: "mint", text: "send her the deposit" },
      { text: " and " },
      { tone: "sky", text: "book Thursday at nine" },
      { text: '."' },
    ] as { tone?: string; text: string }[],
    lead: "Say it the way you would say it to a person. You see every step before anything happens. Take out what you do not want.",
    steps: [
      {
        tone: "peach",
        icon: "kanban",
        label: "Mark the job won",
        note: "Water heater, Joanne Pell",
        mark: "$1,850",
      },
      {
        tone: "mint",
        icon: "receipt",
        label: "Send the deposit invoice",
        note: "By text, due today",
        mark: "$925",
      },
      {
        tone: "sky",
        icon: "calendar-check",
        label: "Book Thursday at 9:00",
        note: "Two hours, Nico",
        mark: "9:00 AM",
      },
    ],
    note: "Nothing has been sent yet",
    button: "Try it again",
  },
  rules: {
    tag: "You stay in charge",
    title: "Nothing goes out\nwithout your yes",
    lead: "It can look things up all day. The moment something would change, cost money or reach a customer, it stops and shows you first.",
    cards: [
      {
        kind: "mint1",
        tone: "mint",
        icon: "eye",
        title: "It just answers",
        text: "Looking changes nothing.",
        mark: "check-b",
        list: ["Numbers, names and dates", "What was said last time", "Drafts for you to read"],
      },
      {
        kind: "butter1",
        tone: "butter",
        icon: "hand-palm",
        title: "It asks you first",
        text: "You see it, then you say yes.",
        mark: "hand-palm",
        list: ["Texts, emails and posts", "Bookings and changes", "Invoices and quotes"],
      },
      {
        kind: "sky1",
        tone: "sky",
        icon: "wrench",
        title: "It leaves to us",
        text: "We build these with you.",
        mark: "wrench",
        list: ["Automations", "Your phone menu", "What the team says to customers"],
      },
    ],
    title2: "You choose who can ask what",
    text: "Each person on your team gets their own switch. Money is look only until you say otherwise.",
    people: [
      { photo: "face-nico", label: "Nico", note: "Owner", status: "Everything" },
      { photo: "face-9", label: "Mina", note: "Front desk", kind: "s", status: "Look and do" },
      { photo: "face-sam", label: "Sam", note: "New this month", kind: "w", status: "Look only" },
    ],
  },
  voice: {
    photo: "o-plumber",
    alt: "A plumber working under a sink",
    title: "Hands full?\nSay it out loud.",
    text: "Open the app, press the microphone and talk. Ask AI is on your phone too, so the office is wherever you are.",
    label: "Listening",
    quote: '"Text Nora I am ten minutes late, and remind me to call the supplier at four."',
    list: [
      {
        tone: "sky",
        icon: "paper-plane-tilt",
        label: "Text to Nora Green",
        note: "Running ten minutes late. See you soon.",
        status: "Send?",
      },
      {
        tone: "butter",
        icon: "bell-ringing",
        label: "Reminder for you",
        note: "Call the supplier, 4:00 PM",
        status: "Set it?",
      },
    ],
  },
  ask: {
    tag: "Things owners ask",
    title: "Ask it like you would\nask a good assistant",
    sets: [
      {
        icon: "coffee",
        label: "Monday morning",
        list: [
          { question: "What is on today?", text: "Five jobs. The first is at 8:30 on Oak Street." },
          {
            question: "Who should I call back first?",
            text: "Joanne Pell. She asked about a new heater on Saturday.",
          },
          {
            question: "Did we miss anything this weekend?",
            text: "Two calls on Sunday. Both got a text back.",
          },
          {
            question: "Move Theo to Wednesday",
            text: "Wednesday at 10 is open. Want me to text him?",
          },
          {
            question: "How many calls came in last week?",
            text: "152. Monday was the busiest day.",
          },
          {
            question: "Which quotes are still waiting?",
            text: "Four, worth $6,900. The oldest is from last Tuesday.",
          },
        ],
      },
      {
        icon: "van",
        label: "Between jobs",
        list: [
          {
            question: "What did Marcus have done last time?",
            text: "A new disposal in May. He paid $320.",
          },
          {
            question: "Where do I park at 14 Oak Street?",
            text: "Behind the house, from your note in March.",
          },
          { question: "Add a note: Henry has a big dog", text: "Added to Henry Rivera." },
          { question: "Find me an hour on Friday", text: "Friday has 11:00 and 3:30." },
          {
            question: "Ask Lena for a $300 deposit",
            text: "The invoice is ready. Send it?",
          },
          {
            question: "Did the Hill job get paid?",
            text: "Yes, $480 by card yesterday at 5:12.",
          },
        ],
      },
      {
        icon: "calendar-dots",
        label: "End of the month",
        list: [
          { question: "Which work paid best?", text: "Water heaters. Nine jobs, $15,200." },
          {
            question: "Which ad should I stop?",
            text: "The summer ad. It had 41 clicks and no calls.",
          },
          {
            question: "Who are my best customers?",
            text: "Joanne Pell is first, with $18,400 this year.",
          },
          { question: "How is our rating?", text: "4.9 from 212 reviews. 27 of them are new." },
          {
            question: "Who said no, and why?",
            text: "Three quotes. Two said the price, one moved away.",
          },
          {
            question: "Write a thank you post for November",
            text: "The draft is ready. Want to read it?",
          },
        ],
      },
    ],
  },
  small: {
    tag: "Good to know",
    title: "It gets better\nthe more you use it",
    quote: '"Every Monday at seven, tell me who to call back first."',
    dates: ["Dec 7", "Dec 14", "Dec 21", "Dec 28"],
    title2: "Ask once, get it every week",
    text2: "Tell it when. The answer is waiting for you, without asking again.",
    list: ["Sign texts as Nico", "No visits after 3 on Fridays", "Prices always include the visit"],
    title3: "It remembers your way",
    text3: "Tell it once how you like things. See what it remembers, and delete anything.",
    typed: ["What does ", "@Joa", " owe?"],
    photo: "face-3",
    label: "Joanne Pell",
    note: "Customer",
    found: [
      { tone: "mint", icon: "receipt", label: "Joanne, deposit", note: "Invoice, $925" },
      { tone: "peach", icon: "kanban", label: "Joanne, heater", note: "Job, $1,850" },
    ],
    title4: "Point with @",
    text4: "Type @ and pick the customer, the job or the invoice you mean.",
  },
  clip: {
    tone: "sec",
    photo: "v-cafe",
    quote:
      '"I used to open five screens to find one number. Now I ask while the kettle boils, and the answer is there before the coffee."',
    photo2: "face-theo",
    label2: "Theo Brandt",
    note: "Harbor Lane Cafe",
  },
  near: {
    title: "Where the answers come from",
    lead: `Ask AI reads the same customer list as everything else in ${brand}. There is nothing to upload or connect first.`,
    list: [
      {
        to: "reports",
        tone: "sky",
        icon: "chart-line-up",
        label: "Reports",
        note: "Money, calls and where they came from",
        link: "See it ",
      },
      {
        to: "inbox",
        tone: "mint",
        icon: "tray",
        label: "One inbox",
        note: "Every call, text and email",
        link: "See it ",
      },
      {
        to: "payments",
        tone: "mint",
        icon: "receipt",
        label: "Invoices and payments",
        note: "Who paid and who did not",
        link: "See it ",
      },
      {
        to: "officeManager",
        kind: "cx-run",
        tone: "mint",
        icon: "clipboard-text",
        label: "Want it done without asking?",
        note: "The Office Manager runs the same routine every day and sends you a report.",
        link: "Meet the Office Manager ",
      },
    ],
  },
  faq: {
    title: "Questions about\nasking questions",
    photo: "face-nico",
    pos: "50% 30%",
    label: "Curious what it knows?",
    text: "On the demo we will ask it the things you would ask, live, on a business like yours.",
    to: "demo",
    button: "Book a demo ",
    questions: [
      {
        open: true,
        icon: "hand-palm",
        question: "Will it do things without asking me?",
        text: "No. It looks things up on its own, but it shows you every change, message and booking first, and waits for your yes.",
      },
      {
        icon: "warning-circle",
        question: "Can it get something wrong?",
        text: "Yes, like anyone. That is why it tells you where an answer came from, and why you see the work before it goes out.",
      },
      {
        icon: "chats-circle",
        question: "Does it talk to my customers?",
        text: "No. That is what the Receptionist and the Messenger are for. Ask AI only talks to you and the people you allow.",
      },
      {
        icon: "clipboard-text",
        question: "How is it different from the Office Manager?",
        text: "The Office Manager runs the same routine every day without being asked. Ask AI is for everything you think of in between.",
      },
      {
        icon: "device-mobile",
        question: "Does it work on my phone?",
        text: `Yes. It is in the ${brand} app. You can type or talk.`,
      },
      {
        icon: "users-three",
        question: "Can my whole team use it?",
        text: "Only the people you choose. You decide who can look, who can do things, and who can see the money.",
      },
      {
        icon: "receipt",
        question: "Does it cost extra?",
        text: "It is part of every plan. The bigger the plan, the more you can ask.",
      },
    ],
  },
  demo: {
    title: "Ask it something\non the demo",
    lead: "Bring the question you ask yourself every Monday. We will ask it live and show you what comes back.",
  },
  phone: {
    title: "Ask AI",
    note: "Monday, 7:02 AM",
    chat: [
      { kind: "me", text: "What should I do first today?" },
      { text: "Call Joanne back. She wants the heater and has your quote open." },
      { kind: "me", text: "Text her I will call at nine" },
      { text: "Ready to send. Shall I?" },
    ],
  },
};
