/** A day is written "2027-01-12" and a month "2027-01", so they sort and compare as text. */

/** The day a moment falls on, in a time zone. */
export const dayIn = (at: string | number, zone: string) =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: zone }).format(new Date(at));

/** "10:30 AM" */
export const timeIn = (at: string, zone: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(
    new Date(at),
  );

const say = (day: string, how: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...how }).format(new Date(day));

/** "Tuesday, January 12" */
export const dayName = (day: string) =>
  say(day, { weekday: "long", month: "long", day: "numeric" });

/** "January 2027" */
export const monthName = (month: string) => say(`${month}-01`, { month: "long", year: "numeric" });

const split = (month: string) => month.split("-").map(Number);

/** The month before or after. */
export function monthFrom(month: string, step: number) {
  const [y, m] = split(month);
  return new Date(Date.UTC(y, m - 1 + step, 1)).toISOString().slice(0, 7);
}

/** Every day of the month, and how many empty places come before the first one in a week that starts on Sunday. */
export function monthDays(month: string) {
  const [y, m] = split(month);
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return {
    blanks: new Date(Date.UTC(y, m - 1, 1)).getUTCDay(),
    days: Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  };
}

/**
 * The first and last moment of a month. It turns at 8:00 UTC, which is night everywhere in the US,
 * so no working day is cut in two.
 */
export function monthRange(month: string): [number, number] {
  const [y, m] = split(month);
  return [Date.UTC(y, m - 1, 1, 8), Date.UTC(y, m, 1, 8)];
}

/** The zone in the list that keeps the same time as this browser, summer and winter, or the first one. */
export function zoneHere(zones: string[]) {
  const year = new Date().getFullYear();
  const clocks = (zone?: string) =>
    [0, 6]
      .map((month) =>
        new Date(Date.UTC(year, month, 15)).toLocaleString("en-US", zone ? { timeZone: zone } : {}),
      )
      .join();
  const mine = clocks();
  return zones.find((zone) => clocks(zone) === mine) ?? zones[0];
}

/** A file any calendar app can open. */
export function calendarFile(event: {
  start: string;
  minutes: number;
  title: string;
  text: string;
}) {
  const stamp = (at: number) => new Date(at).toISOString().replace(/[-:]|\.\d+/g, "");
  const start = Date.parse(event.start);
  const rows = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${event.title}//EN`,
    "BEGIN:VEVENT",
    `UID:${start}-${event.title.replace(/\W+/g, "-")}`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(start + event.minutes * 60_000)}`,
    `SUMMARY:${event.title}`,
    `DESCRIPTION:${event.text.replace(/([,;\\])/g, "\\$1")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Blob([rows.join("\r\n") + "\r\n"], { type: "text/calendar" });
}
