import { site } from "@/content/site";

export const booking = {
  /** The visitor's own zone is picked for them. If it is not here, the first one is. */
  zones: [
    { zone: "America/New_York", label: "Eastern time" },
    { zone: "America/Chicago", label: "Central time" },
    { zone: "America/Denver", label: "Mountain time" },
    { zone: "America/Phoenix", label: "Arizona time" },
    { zone: "America/Los_Angeles", label: "Pacific time" },
    { zone: "America/Anchorage", label: "Alaska time" },
    { zone: "Pacific/Honolulu", label: "Hawaii time" },
  ],
  loading: "Loading open times",
  pickDay: "Pick a day",
  pickTime: "Pick a time",
  none: (month: string) => `Nothing open in ${month}.`,
  full: "Try the month after.",
  failed: "The calendar did not load.",
  retry: "Try again",
  gone: "That time is no longer open. Please pick another.",
  notBooked: "That did not go through, so nothing is booked yet. Please try again.",
  at: (day: string, time: string) => `${day} at ${time}`,
  book: "Book my demo",
  booking: "Booking your time",
  jobs: ["calls", "messages", "follow-up", "reviews", "marketing", "admin"],
  noName: "all set",
  start: "We will start with ",
  manyJobs: "jobs",
  noJobs: "Think of one job you would hand over",
  rest: "The rest of the time is yours.",
  startThere: "We will start there.",
  /** What you see next to the booking in your own calendar. */
  notes: (jobs: string[], texts: boolean) =>
    [
      `Wants to hand over first: ${jobs.join(", ") || "not said"}`,
      `Agreed to a text reminder on the website: ${texts ? "yes" : "no"}`,
    ].join("\n"),
  file: {
    name: "demo.ics",
    title: `${site.brand.name} demo`,
    text: `${site.booking.minutes} minutes on video. The link to join is in your email.`,
  },
};
