/**
 * Calendar helpers for the "growX CRM demo" calendar.
 *
 * Two entry points:
 *   - getFreeSlots(from, to, timeZone) -> open slot times (ISO strings)
 *   - bookSlot({ slot, timeZone, firstName, email, phone, businessName, notes })
 *
 * Nothing else in the app is wired to these yet — call them from the
 * Book a demo page when you are ready.
 */

const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

const LOCATION_ID = "u0mggJlIpOGwOQpJLRcM";
const CALENDAR_ID = "FEkJEjQjDgJg5IVRTIuO";

const FALLBACK_TIME_ZONE = "UTC";
const MAX_RANGE_MS = 31 * 24 * 60 * 60 * 1000;

/** Raw free-slots response: { "2026-03-02": { slots: ["2026-03-02T15:30:00-07:00"] } } */
export type FreeSlotsResponse = Record<string, { slots?: string[] } | undefined>;

export type BookingInput = {
  /** Slot time returned by getFreeSlots (ISO string). */
  slot: string;
  /** IANA time zone, e.g. "America/New_York". Defaults to the visitor's zone. */
  timeZone?: string;
  firstName: string;
  email: string;
  phone: string;
  businessName?: string;
  notes?: string;
};

export type BookingResult = {
  appointmentId?: string;
  contactId?: string;
  [key: string]: unknown;
};

function browserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || FALLBACK_TIME_ZONE;
  } catch {
    return FALLBACK_TIME_ZONE;
  }
}

function toEpochMs(value: Date | string | number): number {
  if (value instanceof Date) return value.getTime();
  if (typeof value === "number") return value;
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) throw new Error(`Invalid date: ${value}`);
  return parsed;
}

/** Keep requests inside "today or later" and at most 31 days wide. */
function clampRange(fromMs: number, toMs: number): { startDate: number; endDate: number } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = Math.max(fromMs, today.getTime());
  const endDate = Math.min(Math.max(toMs, startDate), startDate + MAX_RANGE_MS);

  return { startDate, endDate };
}

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0] ?? "", lastName: "" };
  return {
    firstName: parts[0] ?? "",
    lastName: parts.slice(1).join(" "),
  };
}

function createSessionId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `session-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }
}

/**
 * Open times between `from` and `to`, as ISO strings sorted chronologically.
 * The range is clamped to today-or-later and to a 31 day maximum.
 */
export async function getFreeSlots(
  from: Date | string | number,
  to: Date | string | number,
  timeZone: string = browserTimeZone(),
): Promise<string[]> {
  const { startDate, endDate } = clampRange(toEpochMs(from), toEpochMs(to));

  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: timeZone,
  });

  const response = await fetch(
    `${BOOKING_API_URL}/calendars/${CALENDAR_ID}/free-slots?${params.toString()}`,
  );

  if (!response.ok) {
    throw new Error(`Failed to load availability (${response.status})`);
  }

  const data = (await response.json()) as FreeSlotsResponse;
  const slots = Object.values(data).flatMap((day) => day?.slots ?? []);

  return [...new Set(slots)].sort();
}

/** Book the chosen slot on the growX CRM demo calendar. */
export async function bookSlot(input: BookingInput): Promise<BookingResult> {
  const timeZone = input.timeZone ?? browserTimeZone();
  const { firstName, lastName } = splitName(input.firstName);

  const payload: Record<string, unknown> = {
    locationId: LOCATION_ID,
    calendarId: CALENDAR_ID,
    firstName,
    lastName,
    email: input.email,
    phone: input.phone,
    selectedSlot: input.slot,
    selectedTimezone: timeZone,
    timezone: timeZone,
    sessionId: createSessionId(),
  };

  if (input.businessName) payload["companyName"] = input.businessName;
  if (input.notes) payload["notes"] = input.notes;

  const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Booking failed (${response.status})`);
  }

  return (await response.json()) as BookingResult;
}
