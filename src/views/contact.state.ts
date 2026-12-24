import { useState, type ChangeEvent, type FormEvent } from "react";
import { message as words } from "@/content/widgets/contact";
import { isEmail, shown } from "@/lib/ui";

type Field = "name" | "email" | "message";

/** The message form, and the inbox next to it that shows the same words as they are typed. */
export function useMessage() {
  const [picked, setPicked] = useState(0);
  const [sent, setSent] = useState(false);
  const [checked, setChecked] = useState(false);
  const [fields, setFields] = useState<Record<Field, string>>({ name: "", email: "", message: "" });

  const topic = words.topics[picked];
  const typed = {
    name: fields.name.trim(),
    email: fields.email.trim(),
    message: fields.message.trim(),
  };
  const wrong = { name: !typed.name, email: !isEmail(typed.email), message: !typed.message };
  const name = typed.name || words.name;
  const email = typed.email || words.email;

  return {
    isTopic: (i: number) => picked === i,
    pickTopic: (i: number) => () => setPicked(i),
    hint: topic.hint,
    value: (field: Field) => fields[field],
    type: (field: Field) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setFields((now) => ({ ...now, [field]: value }));
    },
    bad: (field: Field) => (checked && wrong[field] ? "bad" : ""),
    send: (event: FormEvent) => {
      event.preventDefault();
      const ok = !wrong.name && !wrong.email && !wrong.message;
      setChecked(!ok);
      setSent(ok);
    },
    again: () => {
      setSent(false);
      setFields((now) => ({ ...now, message: "" }));
    },
    panel: (i: number) => shown(sent === (i === 1)),

    name,
    email,
    initials: name
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    firstName: typed.name.split(" ")[0] || words.noName,
    topic: topic.name,
    tone: topic.tone,
    subject: topic.subject,
    message: typed.message || topic.example,
    status: sent
      ? words.received + email
      : typed.name || typed.message
        ? words.writing
        : words.waiting,
  };
}
