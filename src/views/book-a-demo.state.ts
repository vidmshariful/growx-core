import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { site } from "@/content/site";
import { booking as words } from "@/content/widgets/book-a-demo";
import { useTicks } from "@/lib/behaviour";
import { book, openTimes } from "@/lib/calendar";
import {
  calendarFile,
  dayIn,
  dayName,
  monthDays,
  monthFrom,
  monthName,
  monthRange,
  timeIn,
  zoneHere,
} from "@/lib/dates";
import { rememberedEmail } from "@/lib/email";
import { isEmail, shown } from "@/lib/ui";

type Field = "name" | "business" | "email" | "phone";
const empty: Record<Field, string> = { name: "", business: "", email: "", phone: "" };
const zones = words.zones.map((item) => item.zone);

/** The open times of the month on show, in the visitor's own time zone. */
function useOpenTimes() {
  /** Empty until the page runs in a browser: the server does not know the visitor's day or zone. */
  const [month, setMonth] = useState("");
  const [zone, setZone] = useState(zones[0]);
  const [loaded, setLoaded] = useState<Record<string, string[] | "failed">>({});
  const [ends, setEnds] = useState({ first: "", last: "" });

  const load = async (which: string) => {
    let times: string[] | "failed";
    try {
      times = await openTimes(...monthRange(which));
    } catch {
      times = "failed";
    }
    setLoaded((now) => ({ ...now, [which]: times }));
    return times;
  };

  useEffect(() => {
    const here = zoneHere(zones);
    const monthOf = (days: number) => dayIn(Date.now() + days * 86_400_000, here).slice(0, 7);
    const [first, last] = [monthOf(0), monthOf(site.booking.daysAhead)];
    setZone(here);
    setEnds({ first, last });
    setMonth(first);
    void load(first).then((times) => {
      if (times.length || first === last) return;
      const next = monthFrom(first, 1);
      setMonth((now) => (now === first ? next : now));
      void load(next);
    });
  }, []);

  const times = loaded[month];
  const days = useMemo(() => {
    const byDay: Record<string, string[]> = {};
    if (Array.isArray(times)) for (const at of times) (byDay[dayIn(at, zone)] ??= []).push(at);
    return byDay;
  }, [times, zone]);

  return {
    month,
    zone,
    setZone,
    days,
    state: !times ? "loading" : times === "failed" ? "failed" : times.length ? "open" : "none",
    hasEarlier: month > ends.first,
    hasLater: month < ends.last,
    turn: (step: number) => {
      const next = monthFrom(month, step);
      setMonth(next);
      if (!Array.isArray(loaded[next])) void load(next);
    },
    reload: () => {
      setLoaded(({ [month]: _, ...others }) => others);
      return load(month);
    },
  };
}

/** Pick a time, say who you are, done. */
export function useBooking() {
  const open = useOpenTimes();
  const [step, setStep] = useState(0);
  const [pickedDay, setPickedDay] = useState("");
  const [slot, setSlot] = useState("");
  const [fields, setFields] = useState(empty);
  const [checked, setChecked] = useState(false);
  const [texts, setTexts] = useState(false);
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState("");
  const jobs = useTicks([1, 0, 0, 0, 0, 0]);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const email = rememberedEmail();
    if (email) setFields((now) => ({ ...now, email }));
  }, []);

  /** The button that was pressed is gone, so whoever uses a keyboard or a screen reader starts at the new step. */
  const moved = useRef(false);
  const go = (to: number) => {
    moved.current = true;
    setStep(to);
  };
  useEffect(() => {
    if (moved.current) card.current?.querySelector<HTMLElement>(`[data-step="${step}"]`)?.focus();
  }, [step]);

  const digits = fields.phone.replace(/\D/g, "").length;
  const wrong: Record<Field, boolean> = {
    name: !fields.name.trim(),
    email: !isEmail(fields.email),
    business: false,
    phone: digits ? digits < 10 : texts,
  };

  const { days, zone, state } = open;
  const day = days[pickedDay] ? pickedDay : (Object.keys(days)[0] ?? "");
  const when = slot && words.at(dayName(dayIn(slot, zone)), timeIn(slot, zone));
  const picked = words.jobs.filter((_, i) => jobs.ticks[i]);
  const { blanks, days: all } = open.month ? monthDays(open.month) : { blanks: 0, days: [] };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (sending) return;
    setChecked(true);
    setProblem("");
    if (Object.values(wrong).some(Boolean)) return;
    setSending(true);
    try {
      await book({ ...fields, slot, zone, notes: words.notes(picked, texts) });
      go(2);
    } catch {
      const left = await open.reload();
      if (Array.isArray(left) && !left.includes(slot)) {
        setSlot("");
        setProblem(words.gone);
        go(0);
      } else setProblem(words.notBooked);
    }
    setSending(false);
  };

  return {
    card,
    step: (i: number) => (step === i ? "on" : step > i ? "past" : ""),
    panel: (i: number) => shown(step === i),
    next: () => {
      setProblem("");
      go(1);
    },
    back: () => go(0),
    problem,

    state,
    month: open.month ? monthName(open.month) : words.loading,
    noTimes: open.month && words.none(monthName(open.month).split(" ")[0]),
    earlier: open.hasEarlier ? () => turn(-1) : undefined,
    later: open.hasLater ? () => turn(1) : undefined,
    retry: () => void open.reload(),

    blanks,
    days: all.map((id) => ({
      id,
      number: Number(id.slice(8)),
      name: dayName(id),
      open: id in days,
      on: id === day,
      pick: () => {
        setPickedDay(id);
        setSlot("");
        setProblem("");
      },
    })),
    dayLabel: day ? dayName(day) : words.pickDay,
    slots: (days[day] ?? []).map((at) => ({
      at,
      time: timeIn(at, zone),
      on: at === slot,
      pick: () => {
        setSlot(at);
        setProblem("");
      },
    })),
    when,
    zone,
    setZone: (event: ChangeEvent<HTMLSelectElement>) => open.setZone(event.target.value),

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
    sending,
    submit,

    who: fields.name.trim() || words.noName,
    agendaTitle: picked.length
      ? words.start +
        (picked.length > 2 ? `${picked.length} ${words.manyJobs}` : picked.join(" and "))
      : words.noJobs,
    agendaText: picked.length ? words.rest : words.startThere,
    save: () => {
      const link = document.createElement("a");
      const { name, ...event } = words.file;
      link.href = URL.createObjectURL(
        calendarFile({ start: slot, minutes: site.booking.minutes, ...event }),
      );
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    },
  };

  function turn(by: number) {
    setSlot("");
    setProblem("");
    open.turn(by);
  }
}
