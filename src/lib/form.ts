import { site } from "@/content/site";

/** The message form. It lands in the account's contacts and form submissions. It needs no key. */
const api = "https://backend.leadconnectorhq.com/external-tracking/events";
const { account, project, tracking, form, fields } = site.messages;

export type Message = { topic: string; name: string; email: string; message: string };

/** Sends the message. Throws if it was not taken. */
export async function sendMessage({ topic, name, email, message }: Message) {
  const [firstName, ...rest] = name.trim().split(/\s+/);
  const event = {
    type: "external_form_submission",
    timestamp: Date.now(),
    formId: form.id,
    formData: {
      first_name: firstName,
      last_name: rest.join(" "),
      email: email.trim(),
      [fields.topic]: topic,
      [fields.message]: message.trim(),
    },
    formLabels: {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
      [fields.topic]: "Topic",
      [fields.message]: "Message",
    },
    url: location.href,
    title: document.title,
    path: location.pathname,
    userAgent: navigator.userAgent,
    trackingId: tracking,
    locationId: account,
    projectId: project,
    sessionId: visit() ?? crypto.randomUUID(),
    properties: {
      deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
      source: "ai_studio",
      projectId: project,
      formName: form.name,
    },
  };
  const body = new FormData();
  body.append("event", JSON.stringify(event));
  const answer = await fetch(api, { method: "POST", headers: { version: "2021-07-28" }, body });
  if (!answer.ok) throw new Error(`Message: ${answer.status}`);
}

/** The visit AI Studio's own page counter gave this browser, so a message and its page views belong together. */
const visit = () => document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
