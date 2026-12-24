type Slot = { crew: number; from: number };
type Booked = {
  crew: number;
  from: number;
  to: number;
  tone: string;
  label: string;
  note: string;
};
type Waiting = {
  tone: string;
  label: string;
  who: string;
  street: string;
  hours: number;
  time: string;
  wish: string;
  slots: Slot[];
};

/** The day board. Times are hours of the day, so 14.5 is 2:30 PM. */
export const day = {
  opens: 8,
  closes: 17,
  title: "Thursday, November 12",
  waitingTitle: "Waiting for a time",
  crew: [
    { photo: "face-nico", name: "Nico", note: "Van 1" },
    { photo: "face-7", name: "Rae", note: "Van 2" },
    { photo: "face-6", name: "Andre", note: "Van 3" },
  ],
  booked: [
    { crew: 0, from: 8, to: 10, tone: "mint", label: "Boiler service", note: "Oak Street" },
    { crew: 0, from: 13, to: 14.5, tone: "sky", label: "Shower valve", note: "Lake Road" },
    { crew: 1, from: 8.5, to: 9.5, tone: "sky", label: "Toilet repair", note: "Cedar Avenue" },
    { crew: 1, from: 10, to: 12, tone: "peach", label: "Pipe repair", note: "Birch Lane" },
    { crew: 1, from: 15, to: 16.5, tone: "mint", label: "Disposal swap", note: "Mill Street" },
    { crew: 2, from: 8, to: 9, tone: "peach", label: "Drain clean", note: "Pine Court" },
    { crew: 2, from: 11.5, to: 14, tone: "butter", label: "New bath, day 2", note: "Hill Road" },
  ] as Booked[],
  waiting: [
    {
      tone: "peach",
      label: "Water heater leaks",
      who: "Joanne Pell",
      street: "Elm Street",
      hours: 2,
      time: "2 hours",
      wish: "Today, please",
      slots: [
        { crew: 0, from: 10.5 },
        { crew: 1, from: 12.5 },
        { crew: 2, from: 9.25 },
      ],
    },
    {
      tone: "sky",
      label: "Kitchen faucet drips",
      who: "Omar Hill",
      street: "Mill Street",
      hours: 1,
      time: "1 hour",
      wish: "Any time today",
      slots: [
        { crew: 0, from: 14.75 },
        { crew: 1, from: 13 },
        { crew: 2, from: 15.75 },
      ],
    },
    {
      tone: "mint",
      label: "Slow drain",
      who: "Grace Adams",
      street: "Pine Court",
      hours: 1,
      time: "1 hour",
      wish: "After 2 PM",
      slots: [
        { crew: 0, from: 15.5 },
        { crew: 1, from: 13.75 },
        { crew: 2, from: 14.5 },
      ],
    },
  ] as Waiting[],
  again: "Start over",
};

/** What the board says while you fill it. */
export const dayWords = {
  jobs: (n: number) => (n === 0 ? "All set" : n === 1 ? "1 job" : `${n} jobs`),
  total: (n: number, vans: number) => `${n} jobs, ${vans} vans`,
  pick: (who: string) => `Pick a time on the board for ${who}.`,
  given: (crew: string, time: string, who: string) =>
    `${crew} has it at ${time}. ${who} gets a text with the time.`,
  full: "Everyone knows where to be.",
  give: (crew: string, time: string) => `Give it to ${crew} at ${time}`,
  take: (job: string, crew: string, time: string) =>
    `${job}, ${crew} at ${time}. Take it off the board`,
};

/** The same five stops, in the order they were booked and in the best order. x and y are places on the map. */
export const drive = {
  stops: [
    { x: "48.32%", y: "36.13%", label: "Oak Street", note: "Boiler service" },
    { x: "84.08%", y: "57.09%", label: "Cedar Avenue", note: "Toilet repair" },
    { x: "59.28%", y: "13.95%", label: "Birch Lane", note: "Pipe repair" },
    { x: "94.15%", y: "34.79%", label: "Mill Street", note: "Disposal swap" },
    { x: "73.11%", y: "79.27%", label: "Elm Street", note: "Water heater" },
  ],
  shop: { x: "39.03%", y: "81.52%" },
  ways: [
    {
      button: "As booked",
      order: [0, 1, 2, 3, 4],
      time: "1 hr 50 min",
      text: "of driving, and two streets twice",
    },
    {
      button: "Best order",
      order: [0, 2, 3, 1, 4],
      time: "1 hr 20 min",
      text: "of driving, 30 minutes less",
    },
  ],
};

export const crewWords = {
  left: (steps: number) => (steps === 1 ? "1 step to go" : `${steps} steps to go`),
  finish: "Finish and send invoice",
};
