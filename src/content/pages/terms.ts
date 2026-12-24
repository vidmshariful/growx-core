import { site } from "@/content/site";

const brand = site.brand.name;

export const terms = {
  hero: {
    items: [
      { to: "privacy", icon: "lock-key", link: "Privacy" },
      { to: "terms", ariacurrent: "page", icon: "file-text", link: "Terms" },
      { to: "messagingPolicy", icon: "chat-text", link: "Messaging policy" },
    ],
    title: "The agreement\nbetween us",
    lead: "What you get, what you pay, what we each promise, and how either of us can end it. The short version is on the left all the way down.",
    text2: "7 minutes to read",
    list: [
      {
        tone: "butter",
        icon: "currency-dollar",
        label: "One price for the setup",
        text: "In writing, before you sign up.",
      },
      {
        tone: "sky",
        icon: "phone",
        label: "You see your usage",
        text: "Calls and texts beyond your allowance are billed.",
      },
      {
        tone: "mint",
        icon: "address-book",
        label: "You own your data",
        text: "Take it with you when you leave.",
      },
      {
        tone: "peach",
        icon: "sign-in",
        label: "You can leave",
        text: "Tell us in writing. No forms to hunt for.",
      },
    ],
  },
  text: {
    aria: "On this page",
    text: "On this page",
    list: [
      { href: "#s1", link: "What this is" },
      { href: "#s2", link: "What you get" },
      { href: "#s3", link: "What you pay" },
      { href: "#s4", link: "Changing or ending your plan" },
      { href: "#s5", link: "What we need from you" },
      { href: "#s6", link: "Calling and texting your customers" },
      { href: "#s7", link: "About the AI" },
      { href: "#s8", link: "What you may not do" },
      { href: "#s9", link: "Your data and our software" },
      { href: "#s10", link: "Other companies" },
      { href: "#s11", link: "If something breaks" },
      { href: "#s12", link: "Limits on what we owe each other" },
      { href: "#s13", link: "Law and disagreements" },
      { href: "#s14", link: "Changes to these terms" },
    ],
    text2: ["In plain words", "The full text"],
    title: "1. What this is",
    text3: `By signing up, you and ${site.brand.legalName} agree to what is written here.`,
    text4: [
      `${brand} is a service of ${site.brand.legalName} ("we", "us"). Our address is `,
      "[Street address, city, state, ZIP]",
      ". You can reach us at ",
      `${site.contact.email}`,
    ],
    text5: `These terms apply when you sign up for ${brand}, along with the written plan we send you after the demo. If the two disagree, the written plan comes first. If you sign up for a business, you confirm that you are allowed to do so.`,
    title2: "2. What you get",
    text6: "The roles and tools in your plan, set up by us, and checked every month.",
    text7: [
      `We give you access to the ${brand} service in the plan you choose. We set it up using the information you give us, test it with you, and keep it running. The `,
      "pricing page",
      " lists what is in each plan.",
    ],
    text8:
      "We may improve or change parts of the service. If we remove something you rely on, we tell you first.",
    title3: "3. What you pay",
    text9: "The plan every month, the setup once, and any calls and texts beyond your allowance.",
    label: "Your plan",
    text10: " is billed in advance, each month or each year.",
    label2: "The setup fee",
    text11:
      " is paid once. The exact amount is in your written plan. It is due before we start and is not refundable once we have started the work, ",
    mark: "[unless we fail to deliver it]",
    label3: "Calls, texts and email",
    text12: " beyond your monthly allowance are billed at the rates in your written plan.",
    label4: "Add-ons",
    text13: ", such as online listings and WhatsApp, are billed only if you ask for them.",
    text14: [
      "Prices do not include tax. If a payment fails, we tell you and try again. If it is still unpaid after ",
      "[14]",
      " days, we may pause the service until it is settled.",
    ],
    title4: "4. Changing or ending your plan",
    text15: "Move up or down when you need to. To stop, tell us in writing.",
    text16: [
      "Your plan renews on its own at the end of each month or year. You can change it or end it by writing to ",
      `${site.contact.email}`,
      " or replying to any of our emails.",
    ],
    text17: "To end it, tell us at least ",
    mark2: "[30]",
    text18: " days before the next renewal.",
    text19: "You can use the service until the end of the period you have paid for.",
    text20:
      "We may end the agreement if you break these terms and do not put it right after we tell you.",
    title5: "5. What we need from you",
    text21: "True information, a safe password, and a quick look at what we write for you.",
    list2: [
      "Give us correct prices, hours and answers, and tell us when they change.",
      "Check and approve the greeting, the answers and the messages before they go live.",
      "Keep your login to yourself, and tell us if someone else has used it.",
      "Keep an eye on the service. It needs a person now and then.",
    ],
    title6: "6. Calling and texting your customers",
    text22: "Only contact people who agreed to it. The law is strict, and so are we.",
    text23:
      "You decide who is contacted through your account, so you are responsible for following the laws that apply, including the Telephone Consumer Protection Act, the CAN-SPAM Act and the laws of each state. In practice:",
    list3: [
      "Get clear consent before you send marketing texts, and keep a record of it.",
      "Stop when someone says stop.",
      "Tell callers if a call is recorded, where the law asks for it.",
      "Do not buy contact lists, and do not use the service for cold calls.",
    ],
    text24: ["Our ", "messaging policy", " is part of this agreement."],
    title7: "7. About the AI",
    text25: "It is good, but it can be wrong. Do not let it give medical, legal or money advice.",
    text26:
      "The roles use artificial intelligence. They can misunderstand someone or give an answer that is not right. You agree to review how they work, and not to rely on them for emergencies or for professional advice.",
    text27:
      "The roles say what they are when a customer asks. You agree not to tell people that they are speaking to a human.",
    title8: "8. What you may not do",
    text28: "No spam, no scams, nothing illegal. Do not try to break it or resell it.",
    list4: [
      "Do not use the service to break the law, mislead people or harass anyone.",
      "Do not send content that phone carriers forbid.",
      "Do not try to get around limits, test the security without asking, or copy the software.",
      "Do not resell the service without our written agreement.",
    ],
    title9: "9. Your data and our software",
    text29: "Your contacts, messages and photos are yours. The software is ours.",
    text30: [
      `You keep all rights in the information you put into ${brand}. You allow us to use it only to provide the service to you. You can download it at any time while your account is open, and for `,
      "[90]",
      " days after it ends.",
    ],
    text31: `We and our suppliers keep all rights in the software, the design and the ${brand} name. If you send us an idea, we may use it.`,
    items: [
      {
        id: "s10",
        title: "10. Other companies",
        text: "Phone carriers, calendars and payment companies have their own rules. We do not control them.",
        items: [
          "The service works with other companies, for example phone carriers, Google and payment processors. Their terms apply to their part. Carriers can delay, limit or refuse messages, and registration for business texting has to be approved by them.",
        ],
      },
      {
        id: "s11",
        title: "11. If something breaks",
        text: "We work to keep it running and to fix faults. We cannot promise that it never stops.",
        items: [
          "We provide the service with reasonable care. Apart from what is written in these terms, it is provided as it is, and we make no other warranty, including that it will never be interrupted or that it will bring a certain number of customers.",
        ],
      },
      {
        id: "s12",
        title: "12. Limits on what we owe each other",
        text: "If we cause you a loss, there is a ceiling on what we pay.",
        items: [
          "Neither of us is responsible to the other for lost profits or for losses that could not have been foreseen. Our total responsibility for all claims in any 12 months is limited to what you paid us in that time. These limits do not apply where the law does not allow them.",
          "If someone makes a claim against us because of how you used the service, or because you contacted people without the right to do so, you agree to cover the cost.",
        ],
      },
    ],
    title10: "13. Law and disagreements",
    text32: "Talk to us first. If we cannot solve it, the law of one state applies.",
    text33: [
      "Please write to us before you take any other step, and give us 30 days to put it right. These terms follow the laws of the State of ",
      "[state]",
      ", and the courts there decide any dispute.",
    ],
    title11: "14. Changes to these terms",
    text34: "We tell you before anything important changes.",
    text35:
      "We may update these terms. If a change affects what you pay or what you get, we email you at least 30 days before it starts. If you do not agree, you can end your plan before that date.",
  },
};
