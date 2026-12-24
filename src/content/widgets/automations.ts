/** The rule builder: when, wait, then, and what goes out for each pair. */
export const ruleWords = {
  out: "What goes out ",
  waits: ["right away", "after one hour", "the next morning", "after three days"],
  actions: [
    { kind: "text", name: "send them a text" },
    { kind: "email", name: "send them an email" },
    { kind: "me", name: "tell me about it" },
    { kind: "task", name: "make a task" },
  ],
  events: [
    {
      name: "someone fills in my form",
      who: "Dana",
      stop: "Stops by itself when they answer.",
      messages: [
        "Hi Dana, thanks for asking about a water heater. Is it leaking right now, or can it wait until tomorrow?",
        "Thanks for getting in touch. Here is what happens next, and three times you can pick from.",
        "New form from Dana Whitlock: water heater, wants it this week. (737) 555-0142",
        "Call Dana Whitlock about a water heater",
      ],
    },
    {
      name: "a visit is missed",
      who: "Samuel",
      stop: "Stops by itself when they book again.",
      messages: [
        "We missed you today, Samuel. Life happens. Would Friday at 10:00 suit you better?",
        "Sorry we missed each other. Here are the next open times. Pick one and it is yours.",
        "Samuel Davis did not come to his 2:30. The time is open again.",
        "Check on Samuel Davis, second missed visit",
      ],
    },
    {
      name: "a quote gets no answer",
      who: "Joanne",
      stop: "Stops by itself when they answer or sign.",
      messages: [
        "Hi Joanne, did the quote for your kitchen make sense? Happy to change anything.",
        "A photo of a kitchen like yours, finished in June, and the quote again in case it got lost.",
        "Joanne Pell opened the quote twice and has not answered.",
        "Call Joanne Pell about the kitchen quote",
      ],
    },
    {
      name: "an invoice is three days late",
      who: "Theo",
      stop: "Stops by itself when it is paid.",
      messages: [
        "Hi Theo, a small reminder about invoice 0410 for $480. You can pay from this text.",
        "Your invoice is attached again, with a button to pay by card. If something is wrong, just reply.",
        "Invoice 0410 for Theo Marsh is three days late. $480.",
        "Call Theo Marsh about invoice 0410",
      ],
    },
  ],
};
