/**
 * Sends the Contact page message form to the CRM.
 *
 * One entry point:
 *   - sendForm({ topic, name, email, message }) -> true when the CRM accepted it
 *
 * Nothing else in the app is wired to this yet — call it from the form's
 * submit handler when you are ready.
 */

const TRACKING_ENDPOINT = "https://backend.leadconnectorhq.com/external-tracking/events";

const TRACKING_ID = "tk_6e5ca07866f34783a4864c5b540271f2";
const LOCATION_ID = "u0mggJlIpOGwOQpJLRcM";
const PROJECT_ID = "1798067422823387561";

/** Stable slug for workflow filters. Do not change after publish. */
const FORM_ID = "contact-form";
const FORM_NAME = "Contact Form";

/** Registered CRM custom field ids. */
const TOPIC_FIELD_ID = "FTxAQq9v5q8wkd0Fy0rh";

export type ContactFormInput = {
  /** Which topic button the visitor picked, e.g. "Sales". */
  topic: string;
  /** Full name as typed. */
  name: string;
  email: string;
  message: string;
};

// trackingPayload.formData/formLabels are only for standard CRM field keys.
// Non-standard/custom fields must go through customFields/fileFields/imageDataFields
// using the id returned by register_custom_field. Labels stay human-readable.
type StandardTrackingFieldKey = string;
type RegisteredCustomFieldId = string;
type TrackingCustomField = { value?: unknown; label: string };

const postTrackingEvent = (
  trackingPayload: Record<string, unknown> & {
    formData: Record<StandardTrackingFieldKey, unknown>;
    formLabels: Record<StandardTrackingFieldKey, string>;
  },
  options: { customFields?: Record<RegisteredCustomFieldId, TrackingCustomField> } = {},
): Promise<Response> => {
  const { customFields = {} } = options;
  const eventPayload = {
    ...trackingPayload,
    formData: { ...trackingPayload.formData },
    formLabels: { ...trackingPayload.formLabels },
  };
  const body = new FormData();

  for (const [key, field] of Object.entries(customFields)) {
    if (field.value === undefined) continue;
    eventPayload.formData[key] = field.value;
    eventPayload.formLabels[key] = field.label;
  }

  for (const key of Object.keys(eventPayload.formData)) {
    eventPayload.formLabels[key] ||= key;
  }

  body.append("event", JSON.stringify(eventPayload));

  return fetch(TRACKING_ENDPOINT, {
    method: "POST",
    headers: {
      version: "2021-07-28",
    },
    body,
  });
};

// Reuse the published site's analytics session (set by /__vibe/analytics.js) so the
// submission joins the visit's page views; fall back to a fresh id when it is absent
// or unreadable (document.cookie throws in a sandboxed iframe).
const getTrackingSessionId = () => {
  try {
    const sid = document.cookie.match(/(?:^|;\s*)__vibe_sid=([0-9a-f-]{36})(?:;|$)/)?.[1];
    if (sid) return sid;
  } catch {}
  return crypto.randomUUID();
};

function splitName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0] ?? "", lastName: "" };
  return { firstName: parts[0] ?? "", lastName: parts.slice(1).join(" ") };
}

/**
 * Submits the message form. Resolves true when the CRM accepted the submission,
 * false when it did not (network failure, rejected request).
 */
export async function sendForm(input: ContactFormInput): Promise<boolean> {
  const { firstName, lastName } = splitName(input.name);
  const email = input.email.trim();
  const topic = input.topic.trim();
  const message = input.message.trim();

  const trackingPayload = {
    type: "external_form_submission",
    timestamp: Date.now(),
    // Do not change after publish — stable slug for workflow Form filter (use formName for display renames)
    formId: FORM_ID,
    formData: {
      first_name: firstName,
      last_name: lastName,
      email,
      calendar_notes: message,
    },
    formLabels: {
      first_name: "First name",
      last_name: "Last name",
      email: "Email",
      calendar_notes: "Message",
    },
    url: typeof window === "undefined" ? "" : window.location.href,
    title: typeof document === "undefined" ? "" : document.title,
    path: typeof window === "undefined" ? "" : window.location.pathname,
    userAgent: typeof navigator === "undefined" ? "" : navigator.userAgent,
    trackingId: TRACKING_ID,
    locationId: LOCATION_ID,
    projectId: PROJECT_ID,
    sessionId: getTrackingSessionId(),
    properties: {
      deviceType:
        typeof navigator !== "undefined" && /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      source: "ai_studio",
      projectId: PROJECT_ID,
      formName: FORM_NAME,
    },
  };

  try {
    const response = await postTrackingEvent(trackingPayload, {
      customFields: {
        [TOPIC_FIELD_ID]: { value: topic, label: "Topic" },
      },
    });
    return response.ok;
  } catch {
    return false;
  }
}
