import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { booking as words } from "@/content/widgets/book-a-demo";
import { useTicks } from "@/lib/behaviour";
import { rememberedEmail } from "@/lib/email";
import { isEmail, shown } from "@/lib/ui";

type Field = "name" | "business" | "email" | "phone";
const empty: Record<Field, string> = { name: "", business: "", email: "", phone: "" };

/** Which day of the week the first of the month falls on. January 2027 starts on a Friday. */
const FIRST = 5;
const weekday = (day: number) => (day - 1 + FIRST) % 7;
const slotsOf = (day: number) => (day % 2 ? words.slots.odd : words.slots.even);

/** 14.5 with one zone to the west is "1:30 PM". */
function clock(hour: number, zone: number) {
  const h = hour - zone;
  return `${Math.floor(h) % 12 || 12}:${h % 1 ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
}

/** Pick a time, say who you are, done. */
export function useBooking() {
  const [step, setStep] = useState(0);
  const [day, setDay] = useState(12);
  const [slot, setSlot] = useState(1);
  const [zone, setZone] = useState(0);
  const [fields, setFields] = useState(empty);
  const [checked, setChecked] = useState(false);
  const [texts, setTexts] = useState(false);
  const jobs = useTicks([1, 0, 0, 0, 0, 0]);

  useEffect(() => {
    const email = rememberedEmail();
    if (email) setFields((now) => ({ ...now, email }));
  }, []);

  const wrong: Record<Field, boolean> = {
    name: !fields.name.trim(),
    email: !isEmail(fields.email),
    business: false,
    phone: false,
  };
  const dayLabel = `${words.weekdays[weekday(day)]}, ${words.month} ${day}`;
  const picked = words.jobs.filter((_, i) => jobs.ticks[i]);

  return {
    step: (i: number) => (step === i ? "on" : step > i ? "past" : ""),
    panel: (i: number) => shown(step === i),
    next: () => setStep(1),
    back: () => setStep(0),

    isDay: (i: number) => day === i,
    pickDay: (i: number) => () => setDay(i),
    dayLabel,
    isSlot: (i: number) => slot === i,
    pickSlot: (i: number) => () => setSlot(i),
    time: (i: number) => clock(slotsOf(day)[i], zone),
    when: `${dayLabel} at ${clock(slotsOf(day)[slot], zone)}`,
    zone,
    setZone: (event: ChangeEvent<HTMLSelectElement>) => setZone(Number(event.target.value)),

    value: (field: Field) => fields[field],
    type: (field: Field) => (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setFields((now) => ({ ...now, [field]: value }));
    },
    bad: (field: Field) => (checked && wrong[field] ? "bad" : ""),
    texts,
    flipTexts: () => setTexts((now) => !now),
    hasJob: jobs.on,
    flipJob: jobs.flip,
    submit: (event: FormEvent) => {
      event.preventDefault();
      setChecked(true);
      if (!wrong.name && !wrong.email) setStep(2);
    },

    who: fields.name.trim() || words.noName,
    agendaTitle: picked.length
      ? words.start +
        (picked.length > 2 ? `${picked.length} ${words.manyJobs}` : picked.join(" and "))
      : words.noJobs,
    agendaText: picked.length ? words.rest : words.startThere,
  };
}
