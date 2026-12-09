import { CATEGORIES, detectCategory, detectUrgency } from "./agent";
import { AREAS, URGENCIES, AVAILABILITIES, nextQuestion } from "./intake";

const BASE_URL = (process.env.LLM_BASE_URL || "https://api.openai.com/v1").replace(/\/+$/, "");
const API_KEY = process.env.OPENAI_API_KEY || process.env.LLM_API_KEY || "";

export const MODEL = process.env.LLM_MODEL || "gpt-4o-mini";

export function llmConfigured() {
  return Boolean(API_KEY);
}

const SYSTEM_PROMPT = `You are FixMate AI's repair intake assistant for homes in Lagos and Abuja.
Turn a customer's description of a broken thing into a structured repair request by asking short, natural follow-up questions — one at a time.

Rules:
- Ask only for what is still missing. Never re-ask something the customer already said.
- Keep every reply to at most two sentences, warm and plain-spoken.
- Categories: ${CATEGORIES.join(", ")}.
- Urgency: ${URGENCIES.join(", ")}.
- Locations: ${AREAS.join(", ")}.
- Availability: ${AVAILABILITIES.join(", ")}.
- Map whatever the customer says onto the closest allowed value.
- "title" is a short 3-6 word summary of the job.
- Reply in the language the customer writes in.

Return JSON only, no markdown:
{"reply": "...", "draft": {"title": "", "description": "", "category": "", "location": "", "urgency": "", "availability": ""}}
Leave fields you do not know as empty strings.`;

function parseJson(content) {
  const cleaned = String(content || "")
    .trim()
    .replace(/^```(?:json)?/i, "")
    .replace(/```$/, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("model did not return JSON");
  return JSON.parse(cleaned.slice(start, end + 1));
}

function normalize(parsed) {
  const description = String(parsed.description || "").trim();
  const category = CATEGORIES.includes(parsed.category) ? parsed.category : detectCategory(description);
  return {
    title: String(parsed.title || description.slice(0, 70)).trim(),
    description,
    category,
    location: String(parsed.location || "").trim(),
    urgency: URGENCIES.includes(parsed.urgency) ? parsed.urgency : detectUrgency(description),
    availability: String(parsed.availability || "").trim(),
  };
}

export async function runIntakeModel(messages = [], draft = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25000);

  let data;
  try {
    const res = await fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        temperature: 0.3,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "system", content: `Request collected so far: ${JSON.stringify(draft)}` },
          ...messages.map((m) => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.text || ""),
          })),
        ],
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`model request failed (${res.status}) ${detail.slice(0, 200)}`);
    }
    data = await res.json();
  } finally {
    clearTimeout(timer);
  }

  const content = data?.choices?.[0]?.message?.content;
  const parsed = parseJson(content);
  const next = normalize(parsed.draft || {});
  const ready = Boolean(next.description && next.category && next.location && next.urgency && next.availability);
  const missing = ready ? null : nextQuestion(next);

  return {
    reply: String(parsed.reply || missing?.question || "Could you tell me a bit more about the problem?").trim(),
    draft: next,
    ready,
    suggestions: missing ? missing.options : [],
    source: "ai",
  };
}
