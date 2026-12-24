import { site } from "@/content/site";

export const message = {
  topics: [
    {
      name: "Before I buy",
      tone: "mint",
      subject: "Question about plans",
      example: "I run a small clinic with two people at the desk. Which plan would you start with?",
      hint: "Tell us what kind of business you run and how calls reach you now.",
    },
    {
      name: "I need help",
      tone: "sky",
      subject: "Help with my account",
      example: "The Receptionist is giving out our old Saturday hours. Can you change them?",
      hint: "Tell us what happened and when. A customer name or a time helps us find it.",
    },
    {
      name: "My bill",
      tone: "butter",
      subject: "Question about my bill",
      example: "My December bill is higher than November. Can you show me why?",
      hint: "Tell us the month, and we will go through it line by line.",
    },
    {
      name: "Other",
      tone: "peach",
      subject: "Hello",
      example: "We run a local business group and would like you to speak at our breakfast.",
      hint: "Press, partners, an idea, a complaint. It all comes here.",
    },
  ],
  name: "Dana Whitlock",
  email: "dana@yourbusiness.com",
  noName: "thank you",
  send: "Send message",
  sending: "Sending",
  failed: `That did not go through. Please try again, or write to ${site.contact.email}.`,
  received: "Received. We will answer at ",
  writing: "Being written now",
  waiting: "An example. Start typing to see yours",
};
