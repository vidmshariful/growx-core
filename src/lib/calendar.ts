import { site } from "@/content/site";

/** The demo calendar. Which calendar it is comes from src/content/site.ts. It needs no key. */
const api = "https://backend.leadconnectorhq.com";
const { account, calendar } = site.booking;

/** Open times between two moments, at most 31 days apart, earliest first. */
export async function openTimes(from: number, to: number): Promise<string[]> {
  const range = new URLSearchParams({
    startDate: String(Math.max(from, Date.now())),
    endDate: String(to),
    timezone: "UTC",
  });
  const ask = () => fetch(`${api}/calendars/${calendar}/free-slots?${range}`);
  let answer = await ask();
  if (answer.status === 429) {
    // Too many questions at once. A short wait is enough.
    await new Promise((resolve) => setTimeout(resolve, 2500));
    answer = await ask();
  }
  if (!answer.ok) throw new Error(`Open times: ${answer.status}`);
  const days = Object.values((await answer.json()) as Record<string, { slots?: string[] }>);
  return days.flatMap((day) => day?.slots ?? []).sort();
}

export type Booking = {
  /** One of the times openTimes() gave. */
  slot: string;
  zone: string;
  name: string;
  email: string;
  phone: string;
  business: string;
  notes: string;
};

/** Books the time. Throws if the calendar did not take it. */
export async function book({ slot, zone, name, email, phone, business, notes }: Booking) {
  const [firstName, ...rest] = name.trim().split(/\s+/);
  const answer = await fetch(`${api}/vibe-ai/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      locationId: account,
      calendarId: calendar,
      firstName,
      lastName: rest.join(" "),
      email: email.trim(),
      phone: withCountry(phone),
      companyName: business.trim() || undefined,
      notes,
      selectedSlot: slot,
      selectedTimezone: zone,
      timezone: zone,
      sessionId: crypto.randomUUID(),
    }),
  });
  const { appointmentId } = answer.ok ? await answer.json() : {};
  if (!appointmentId) throw new Error(`Booking: ${answer.status}`);
}

/** "(737) 555-0142" is "+17375550142". */
function withCountry(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  return digits && `+${digits}`;
}
