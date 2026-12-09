import { detectCategory, detectUrgency } from "./agent";

export const AREAS = ["Lekki", "Ikeja", "Yaba", "Surulere", "Victoria Island", "Gbagada"];
export const URGENCIES = ["Emergency", "This week", "Flexible"];
export const AVAILABILITIES = ["Today", "Tomorrow morning", "Tomorrow afternoon", "This weekend"];

function pickOption(text, options) {
  const t = String(text || "").toLowerCase();
  return options.find((option) => t.includes(option.toLowerCase())) || "";
}

export function nextQuestion(draft) {
  if (!draft.location) return { field: "location", question: "Where is the property?", options: AREAS };
  if (!draft.urgency) return { field: "urgency", question: "How urgent is it?", options: URGENCIES };
  if (!draft.availability) return { field: "availability", question: "When can someone be available?", options: AVAILABILITIES };
  return null;
}

/**
 * Rule-based intake used when no model API key is configured (or the model call fails),
 * so the assistant still turns a description into a structured request.
 */
export function fallbackIntake(messages = [], draft = {}) {
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const text = lastUser ? String(lastUser.text || "") : "";

  const next = {
    title: draft.title || "",
    description: draft.description || "",
    category: draft.category || "",
    location: draft.location || "",
    urgency: draft.urgency || "",
    availability: draft.availability || "",
  };

  if (!next.description && text) next.description = text;
  if (!next.category && next.description) next.category = detectCategory(next.description);
  if (!next.urgency && text) next.urgency = detectUrgency(text);
  if (!next.location && text) next.location = pickOption(text, AREAS);
  if (!next.availability && text) next.availability = pickOption(text, AVAILABILITIES);
  if (!next.title && next.description) next.title = next.description.slice(0, 70);

  const missing = nextQuestion(next);
  if (missing) {
    const intro = next.category ? `Got it — sounds like ${next.category}. ` : "";
    return {
      reply: `${intro}${missing.question}`,
      draft: next,
      ready: false,
      suggestions: missing.options,
      source: "rules",
    };
  }

  return {
    reply: "Thanks — I have everything I need. Review the request below.",
    draft: next,
    ready: true,
    suggestions: [],
    source: "rules",
  };
}
